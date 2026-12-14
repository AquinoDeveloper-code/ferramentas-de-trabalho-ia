-- Apply with the Supabase SQL migration administrator, never from a browser.
-- Assumes the standard Supabase anon, authenticated and service_role roles.
BEGIN;

CREATE TABLE public.context_bridge_contexts (
  device_id text NOT NULL CHECK (device_id ~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$'),
  snapshot_id uuid NOT NULL,
  observed_at timestamptz NOT NULL,
  received_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  manifest_sha256 text NOT NULL CHECK (manifest_sha256 ~ '^[0-9a-f]{64}$'),
  snapshot jsonb NOT NULL CHECK (jsonb_typeof(snapshot) = 'object'),
  PRIMARY KEY (device_id, snapshot_id)
);
CREATE INDEX context_bridge_contexts_latest ON public.context_bridge_contexts
  (device_id, observed_at DESC, received_at DESC);

CREATE TABLE public.context_bridge_requests (
  device_id text NOT NULL CHECK (device_id ~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$'),
  id uuid NOT NULL,
  kind text NOT NULL CHECK (kind IN ('facts', 'ask')),
  session text NOT NULL CHECK (session ~ '^[A-Za-z0-9_-]{1,64}$'),
  question text NOT NULL CHECK (char_length(question) <= 8000),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'leased', 'answered')),
  created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  lease_token text,
  lease_until timestamptz,
  attempts integer NOT NULL DEFAULT 0,
  answer jsonb CHECK (answer IS NULL OR jsonb_typeof(answer) = 'object'),
  observed_at timestamptz,
  answered_at timestamptz,
  PRIMARY KEY (device_id, id),
  CHECK ((status = 'pending' AND lease_token IS NULL AND lease_until IS NULL AND answer IS NULL AND answered_at IS NULL)
    OR (status = 'leased' AND lease_token IS NOT NULL AND lease_until IS NOT NULL AND answer IS NULL AND answered_at IS NULL)
    OR (status = 'answered' AND lease_token IS NOT NULL AND lease_until IS NOT NULL AND answer IS NOT NULL AND observed_at IS NOT NULL AND answered_at IS NOT NULL))
);
CREATE UNIQUE INDEX context_bridge_one_active_request ON public.context_bridge_requests(device_id)
  WHERE status = 'leased';
CREATE INDEX context_bridge_pending ON public.context_bridge_requests(device_id, created_at, id)
  WHERE status = 'pending';

CREATE TABLE public.context_bridge_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  device_id text NOT NULL,
  at timestamptz NOT NULL DEFAULT clock_timestamp(),
  action text NOT NULL,
  reference_id uuid,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object')
);

ALTER TABLE public.context_bridge_contexts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.context_bridge_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.context_bridge_events ENABLE ROW LEVEL SECURITY;
-- No client policies: anon/authenticated cannot read or mutate even selected notes.
REVOKE ALL ON public.context_bridge_contexts, public.context_bridge_requests,
  public.context_bridge_events FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON SEQUENCE public.context_bridge_events_id_seq FROM PUBLIC, anon, authenticated, service_role;

CREATE FUNCTION public.context_bridge_put_context(p_device_id text, p_snapshot jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
DECLARE old public.context_bridge_contexts%ROWTYPE; item public.context_bridge_contexts%ROWTYPE;
  sid uuid; observed timestamptz;
BEGIN
  IF p_device_id IS NULL OR p_device_id !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$'
    OR p_snapshot IS NULL OR jsonb_typeof(p_snapshot) <> 'object'
    OR jsonb_typeof(p_snapshot->'files') IS DISTINCT FROM 'array'
    OR jsonb_typeof(p_snapshot->'facts') IS DISTINCT FROM 'object'
    OR (p_snapshot->>'manifest_sha256') IS NULL
    OR (p_snapshot->>'manifest_sha256') !~ '^[0-9a-f]{64}$'
    OR octet_length(p_snapshot::text) > 524288 THEN
    RETURN jsonb_build_object('ok', false, 'error', 'invalid_payload');
  END IF;
  IF jsonb_array_length(p_snapshot->'files') > 20 THEN
    RETURN jsonb_build_object('ok', false, 'error', 'invalid_payload');
  END IF;
  BEGIN
    sid := (p_snapshot->>'snapshot_id')::uuid;
    observed := (p_snapshot->>'observed_at')::timestamptz;
  EXCEPTION WHEN invalid_text_representation OR invalid_datetime_format OR datetime_field_overflow THEN
    RETURN jsonb_build_object('ok', false, 'error', 'invalid_payload');
  END;
  IF sid IS NULL OR observed IS NULL OR observed > clock_timestamp() + interval '5 minutes' THEN
    RETURN jsonb_build_object('ok', false, 'error', 'invalid_payload');
  END IF;
  INSERT INTO public.context_bridge_contexts(device_id, snapshot_id, observed_at, manifest_sha256, snapshot)
    VALUES (p_device_id, sid, observed, p_snapshot->>'manifest_sha256', p_snapshot)
    ON CONFLICT DO NOTHING RETURNING * INTO item;
  IF NOT FOUND THEN
    SELECT * INTO old FROM public.context_bridge_contexts WHERE device_id = p_device_id AND snapshot_id = sid;
    IF old.snapshot IS DISTINCT FROM p_snapshot THEN
      RETURN jsonb_build_object('ok', false, 'error', 'idempotency_conflict');
    END IF;
    RETURN jsonb_build_object('ok', true, 'stored', true, 'replayed', true, 'snapshot_id', sid,
      'manifest_sha256', old.manifest_sha256, 'received_at', old.received_at);
  END IF;
  INSERT INTO public.context_bridge_events(device_id, action, reference_id, metadata)
    VALUES (p_device_id, 'context_received', sid, jsonb_build_object('manifest_sha256', item.manifest_sha256,
      'file_count', jsonb_array_length(p_snapshot->'files')));
  RETURN jsonb_build_object('ok', true, 'stored', true, 'replayed', false, 'snapshot_id', sid,
    'manifest_sha256', item.manifest_sha256, 'received_at', item.received_at);
END $$;

CREATE FUNCTION public.context_bridge_get_context(p_device_id text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
DECLARE item public.context_bridge_contexts%ROWTYPE;
BEGIN
  SELECT * INTO item FROM public.context_bridge_contexts WHERE device_id = p_device_id
    ORDER BY observed_at DESC, received_at DESC, snapshot_id DESC LIMIT 1;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', true, 'found', false); END IF;
  RETURN jsonb_build_object('ok', true, 'found', true, 'snapshot', item.snapshot,
    'receipt', jsonb_build_object('snapshot_id', item.snapshot_id, 'manifest_sha256', item.manifest_sha256,
      'received_at', item.received_at));
END $$;

CREATE FUNCTION public.context_bridge_enqueue(p_device_id text, p_request_id uuid,
  p_kind text, p_session text, p_question text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
DECLARE item public.context_bridge_requests%ROWTYPE; replay boolean := false;
BEGIN
  IF p_device_id IS NULL OR p_device_id !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$'
    OR p_request_id IS NULL OR p_kind IS NULL OR p_kind NOT IN ('facts', 'ask')
    OR p_session IS NULL OR p_session !~ '^[A-Za-z0-9_-]{1,64}$'
    OR p_question IS NULL OR char_length(p_question) > 8000
    OR (p_kind = 'ask' AND btrim(p_question) = '') THEN
    RETURN jsonb_build_object('ok', false, 'error', 'invalid_payload');
  END IF;
  INSERT INTO public.context_bridge_requests(device_id, id, kind, session, question)
    VALUES (p_device_id, p_request_id, p_kind, p_session, p_question)
    ON CONFLICT DO NOTHING RETURNING * INTO item;
  IF NOT FOUND THEN
    SELECT * INTO item FROM public.context_bridge_requests WHERE device_id = p_device_id AND id = p_request_id;
    IF item.kind IS DISTINCT FROM p_kind OR item.session IS DISTINCT FROM p_session OR item.question IS DISTINCT FROM p_question THEN
      RETURN jsonb_build_object('ok', false, 'error', 'idempotency_conflict');
    END IF;
    replay := true;
  ELSE
    INSERT INTO public.context_bridge_events(device_id, action, reference_id, metadata)
      VALUES (p_device_id, 'request_enqueued', p_request_id, jsonb_build_object('kind', p_kind));
  END IF;
  RETURN jsonb_build_object('ok', true, 'created', true, 'replayed', replay, 'request',
    jsonb_build_object('id', item.id, 'status', item.status, 'created_at', item.created_at));
END $$;

CREATE FUNCTION public.context_bridge_get_request(p_device_id text, p_request_id uuid)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
DECLARE item public.context_bridge_requests%ROWTYPE;
BEGIN
  SELECT * INTO item FROM public.context_bridge_requests WHERE device_id = p_device_id AND id = p_request_id;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', true, 'found', false); END IF;
  -- Deliberately excludes the capability token used by the lease holder.
  RETURN jsonb_build_object('ok', true, 'found', true, 'request', jsonb_build_object(
    'id', item.id, 'kind', item.kind, 'session', item.session, 'question', item.question,
    'status', item.status, 'created_at', item.created_at, 'answered_at', item.answered_at,
    'observed_at', item.observed_at, 'answer', item.answer));
END $$;

CREATE FUNCTION public.context_bridge_claim(p_device_id text, p_lease_seconds integer DEFAULT 600)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
DECLARE item public.context_bridge_requests%ROWTYPE; expired record;
BEGIN
  IF p_device_id IS NULL OR p_device_id !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$'
    OR p_lease_seconds IS NULL OR p_lease_seconds NOT BETWEEN 30 AND 900 THEN
    RETURN jsonb_build_object('ok', false, 'error', 'invalid_payload');
  END IF;
  -- Serialize the recover/check/claim sequence for one device. Row locks still
  -- protect CAS and SKIP LOCKED permits independent devices to make progress.
  PERFORM pg_advisory_xact_lock(hashtextextended(p_device_id, 0));
  FOR expired IN
    UPDATE public.context_bridge_requests SET status = 'pending', lease_token = NULL, lease_until = NULL
      WHERE device_id = p_device_id AND status = 'leased' AND lease_until <= clock_timestamp()
      RETURNING id
  LOOP
    INSERT INTO public.context_bridge_events(device_id, action, reference_id)
      VALUES (p_device_id, 'lease_expired', expired.id);
  END LOOP;
  IF EXISTS (SELECT 1 FROM public.context_bridge_requests WHERE device_id = p_device_id AND status = 'leased') THEN
    RETURN jsonb_build_object('ok', true, 'claimed', false, 'reason', 'active_request');
  END IF;
  SELECT * INTO item FROM public.context_bridge_requests
    WHERE device_id = p_device_id AND status = 'pending'
    ORDER BY created_at, id FOR UPDATE SKIP LOCKED LIMIT 1;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', true, 'claimed', false, 'reason', 'no_pending_request'); END IF;
  UPDATE public.context_bridge_requests SET status = 'leased',
      lease_token = replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''),
      lease_until = clock_timestamp() + make_interval(secs => p_lease_seconds), attempts = attempts + 1
    WHERE device_id = p_device_id AND id = item.id RETURNING * INTO item;
  INSERT INTO public.context_bridge_events(device_id, action, reference_id, metadata)
    VALUES (p_device_id, 'request_claimed', item.id, jsonb_build_object('attempt', item.attempts,
      'lease_until', item.lease_until));
  RETURN jsonb_build_object('ok', true, 'claimed', true, 'request', jsonb_build_object(
    'id', item.id, 'kind', item.kind, 'session', item.session, 'question', item.question,
    'lease_token', item.lease_token, 'lease_until', item.lease_until));
END $$;

CREATE FUNCTION public.context_bridge_reply(p_device_id text, p_request_id uuid,
  p_lease_token text, p_answer jsonb, p_observed_at timestamptz)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public AS $$
DECLARE item public.context_bridge_requests%ROWTYPE;
BEGIN
  IF p_device_id IS NULL OR p_device_id !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$'
    OR p_request_id IS NULL OR p_lease_token IS NULL OR p_lease_token !~ '^[A-Za-z0-9_-]{32,128}$'
    OR p_answer IS NULL OR jsonb_typeof(p_answer) <> 'object' OR octet_length(p_answer::text) > 98304
    OR p_observed_at IS NULL OR p_observed_at > clock_timestamp() + interval '5 minutes' THEN
    RETURN jsonb_build_object('ok', false, 'error', 'invalid_payload');
  END IF;
  SELECT * INTO item FROM public.context_bridge_requests WHERE device_id = p_device_id AND id = p_request_id FOR UPDATE;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'error', 'request_not_found'); END IF;
  IF item.status = 'answered' THEN
    IF item.lease_token IS NOT DISTINCT FROM p_lease_token AND item.answer IS NOT DISTINCT FROM p_answer
      AND item.observed_at IS NOT DISTINCT FROM p_observed_at THEN
      RETURN jsonb_build_object('ok', true, 'accepted', true, 'replayed', true,
        'id', item.id, 'answered_at', item.answered_at);
    END IF;
    RETURN jsonb_build_object('ok', false, 'error', 'idempotency_conflict');
  END IF;
  IF item.status <> 'leased' OR item.lease_token IS DISTINCT FROM p_lease_token OR item.lease_until <= clock_timestamp() THEN
    RETURN jsonb_build_object('ok', false, 'error', 'lease_conflict');
  END IF;
  UPDATE public.context_bridge_requests SET status = 'answered', answer = p_answer,
      observed_at = p_observed_at, answered_at = clock_timestamp()
    WHERE device_id = p_device_id AND id = p_request_id RETURNING * INTO item;
  INSERT INTO public.context_bridge_events(device_id, action, reference_id, metadata)
    VALUES (p_device_id, 'request_answered', item.id,
      jsonb_build_object('ok', CASE WHEN jsonb_typeof(p_answer->'ok') = 'boolean' THEN p_answer->'ok' ELSE 'null'::jsonb END,
        'observed_at', p_observed_at));
  RETURN jsonb_build_object('ok', true, 'accepted', true, 'replayed', false,
    'id', item.id, 'answered_at', item.answered_at);
END $$;

REVOKE ALL ON FUNCTION public.context_bridge_put_context(text,jsonb),
  public.context_bridge_get_context(text), public.context_bridge_enqueue(text,uuid,text,text,text),
  public.context_bridge_get_request(text,uuid), public.context_bridge_claim(text,integer),
  public.context_bridge_reply(text,uuid,text,jsonb,timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.context_bridge_put_context(text,jsonb),
  public.context_bridge_get_context(text), public.context_bridge_enqueue(text,uuid,text,text,text),
  public.context_bridge_get_request(text,uuid), public.context_bridge_claim(text,integer),
  public.context_bridge_reply(text,uuid,text,jsonb,timestamptz) TO service_role;

COMMIT;
