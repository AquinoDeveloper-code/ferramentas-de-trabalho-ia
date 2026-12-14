#!/usr/bin/env python3
"""Build/check public Orca handoff from versioned sources, never private DB."""
import argparse,json
from collections import Counter
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
TARGET=ROOT/'docs/context/orca.json'
def read(path):return json.loads((ROOT/path).read_text())
def build():
 queue=read('docs/processing-queue/estado.json')
 tools=[]
 for d in sorted((ROOT/'tools').iterdir()):
  doc=d/'README.md'
  if d.is_dir() and doc.exists():
   tools.append({'name':d.name,'readme':str(doc.relative_to(ROOT)),'title':doc.read_text().splitlines()[0].lstrip('# ')})
 jobs=[{k:j[k] for k in ['id','url','kind','requested_images','status','last_error','result_ref']} for j in queue['jobs']]
 decisions=read('docs/context/decisoes.json')
 context={
  '$schema':'./orca.schema.json','schema_version':1,'consolidated_on':'2026-12-14',
  'purpose':'Contexto público de continuidade para Orca; não comprova ingestão ou integração.',
  'language':'pt-BR','repository':'https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia',
  'reading_order':['ORCA.md','docs/context/ESTADO_ATUAL.md','docs/context/CONTEXTO.md','docs/adr/README.md','AGENTS.md'],
  'authority':{'current_state':'docs/context/ESTADO_ATUAL.md','queue_snapshot':'docs/processing-queue/estado.json','snapshot_generated_at':queue['generated_at'],'operational_database':'private_cloud_sqlite_not_versioned','historical_docs_are_not_current_status':True},
  'queue':{'total':len(jobs),'counts':dict(sorted(Counter(j['status'] for j in jobs).items())),'single_active_limit':1,'jobs':jobs},
  'schedules':[
   {'name':'Processar fila de análises','state':'paused','evidence_date':'2026-12-10','reactivate_only_on_explicit_request':True},
   {'name':'Radar open source','state':'configured_daily_collection','local_time':'06:00','timezone':'America/Sao_Paulo','last_documented_collection':'docs/processing-queue/coletas/2026-12-14.md','may_analyze_or_reserve':False},
   {'name':'macOS LaunchAgent Codex CLI','state':'code_delivered_installation_unverified','interval_seconds':600,'readme':'tools/processing-queue/macos/README.md','database_independent_from_cloud':True,'imports_snapshot_once':True,'automatic_publication':False,'reports_require_human_review':True}],
  'environments':{'cloud':'Execution and private evidence available in this collaboration','github':'Versioned public code and own documentation','mac':'User reported running Mac and Obsidian connected to repo; no remote installation/sync verified','orca':'Consumer named by user; version, location, runtime and ingestion unverified','obsidian_guide':'docs/wiki/Obsidian.md','preferred_mac_clone':'~/Documents/Lucas/Consultoria','centralization_state':'audit_destination_confirmed_by_user_sync_not_executed','audit_destination':'~/Documents/Lucas/Consultoria/auditoria','audit_policy':'auditoria/POLITICA.md','audit_manifest':'auditoria/manifest.json','mac_sync_script':'scripts/sync_auditoria_mac.py','hub_url':'https://pagguro-hub.firebaseapp.com/','hub_delivery':'not_authenticated_not_sent','https_context_bridge':{'readme':'tools/context-data-bridge/README.md','protocol':'tools/context-data-bridge/PROTOCOL.md','state':'implemented_locally_tested_not_deployed','cloudflare':'not_provisioned','supabase':'not_provisioned','mac_installation':'not_verified','codex_remote_ask_default':False},'centralization_guide':'docs/context/CENTRALIZACAO_MAC.md'},
  'authorization':{'manual_round_through_job':41,'manual_round_state':'completed','later_collection_jobs':list(range(30,36)),'later_collection_analysis_authorized_by_collector':False,'subsequent_user_manual_analysis_completed_jobs':list(range(30,42)),'channel_manual_round_completed_jobs':[44,45,46,47],'pending_after_channel_round':[42,43,48,49],'previous_manual_round':{'requested_on':'2026-12-12','requested_jobs':[42,43,48,49,50,51,52,53,54,55,56],'scope':'execute_pending_fifo_without_reactivating_schedule','state':'completed','result':'docs/processing-queue/CONCLUSAO_2026-12-12.md'},'previous_detailed_round':{'requested_jobs':[57,58,59],'scope':'detailed_analysis_and_repo_obsidian_delivery','state':'analysis_completed_obsidian_delivery_pending','result':'docs/processing-queue/CONCLUSAO_57_59.md','obsidian_note':'auditoria/estudos/itens-57-59.md','schedule_reactivation_authorized':False},'previous_round_60_68':{'requested_jobs':list(range(60,69)),'state':'completed','scope':'run_pending_serial_review_publish','result':'docs/processing-queue/CONCLUSAO_60_68.md','obsidian_note':'auditoria/estudos/itens-60-68.md','new_request_after_start_pending':[69]},'current_manual_round':{'requested_jobs':list(range(69,74)),'state':'completed','scope':'real_media_analysis_serial_review_publish','result':'docs/processing-queue/CONCLUSAO_69_73.md','obsidian_note':'auditoria/estudos/itens-69-73.md','new_request_after_start_pending':[74]},'schedule_reactivation_authorized':False,'public_repository_updates_requested':True},
  'channels':{'radaropensource':'docs/channels/radaropensource.json','coverage':'public_samples_not_entire_profile'},
  'audit':{'policy':'auditoria/POLITICA.md','journal':'auditoria/manifest.json','destinations':'auditoria/DESTINOS.md','future_received_interactions_require_markdown':True},
  'catalog':{'historical_groups':read('docs/catalogo.json'),'tools':tools,'wiki_index':'docs/wiki/Inicio.md','reports_index':'docs/processing-queue/FILA.md','downloads':'downloads/README.md'},
  'decisions':decisions['decisions'],'timeline':'docs/context/linha-do-tempo.json',
  'unresolved':[
   {'topic':'Serviço genérico de análise','state':'scope_unconfirmed_not_implemented','source':'docs/processing-queue/ATUALIZACAO_2026-12-10.md'},
   {'topic':'claude rc','state':'meaning_unconfirmed_no_setup','source':'docs/processing-queue/ATUALIZACAO_2026-12-10.md'},
   {'topic':'Mac/Cloud queue synchronization','state':'not_implemented','source':'tools/processing-queue/macos/README.md'},
   {'topic':'Product validation and integrations','state':'see_specific_roadmap','source':'ROADMAP.md'}],
  'data_policy':{'include':['own_reports','code','public_sources','sanitized_queue_snapshot','decisions'],'exclude':['credentials','sqlite','handoff_tokens','personal_photos','third_party_media','full_private_transcripts','raw_conversation']},
  'completion_semantics':'Reviewed public-source analysis is not installation, execution, financial audit or proof of efficacy.',
  'verification_tool':{'readme':'tools/verification-store/README.md','pipeline':'docs/agents/pipeline.json','data_location':'private_cloud_verification_registry','public_summary':'docs/context/verificacoes-resumo.json','automatic_semantic_review':False,'automatic_git_or_obsidian_publication':False},
  'verification':'Validate file links and JSON consistency; live Mac/Orca state requires direct evidence.'}
 for j in jobs:
  if j['status']=='done' and not j['result_ref']:raise ValueError(f"Missing public report {j['id']}")
 refs=context['reading_order']+[context['timeline'],context['catalog']['wiki_index'],context['catalog']['reports_index']]
 refs += [j['result_ref'] for j in jobs if j['result_ref']]
 refs += [t['readme'] for t in tools]+[x['path'] for x in context['catalog']['historical_groups']]
 refs += [d['path'] for d in decisions['decisions']]+[s for d in decisions['decisions'] for s in d['sources']]
 for path in refs:
  if not (ROOT/path).exists():raise ValueError('Missing source '+path)
 return context
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--check',action='store_true');a=p.parse_args()
 data=build();content=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
 if a.check:
  if not TARGET.exists() or TARGET.read_text()!=content:raise SystemExit('Contexto desatualizado: python3 scripts/orca_context.py')
  print('OK: contexto Orca, contagens, catálogo e fontes locais consistentes.')
 else:TARGET.write_text(content);print('Atualizado docs/context/orca.json')
