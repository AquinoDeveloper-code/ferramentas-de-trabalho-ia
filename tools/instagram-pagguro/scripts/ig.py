#!/usr/bin/env python3
"""ig.py - agenda, publicação e insights do Instagram pela API oficial da Meta.

Só biblioteca padrão (Python 3.9+). Configuração por variáveis de ambiente:

  IG_TOKEN        token de acesso do usuário do Instagram (nunca vai para o log)
  IG_USER_ID      id da conta profissional do Instagram
  MEDIA_BASE_URL  URL pública onde estão os arquivos originais
                  (ex.: https://cdn.exemplo.com/ -> + examples/dicas-2026-12/...)
  IG_API          opcional; padrão https://graph.instagram.com/v25.0
                  (use https://graph.facebook.com/v25.0 com Login do Facebook)

Comandos:
  agenda                       lista a agenda e o estado de cada peça
  publicar [--janela MIN]      publica o que venceu nos últimos MIN minutos (padrão 30)
  publicar --id d05            publica uma peça específica, mesmo atrasada
  insights [--limite N] [--csv arquivo.csv]
  ...todos aceitam --dry-run (publicar) e --agenda caminho/agenda.json
"""
import argparse, csv, json, os, sys, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

RAIZ = Path(__file__).resolve().parent.parent
API = os.environ.get("IG_API", "https://graph.instagram.com/v25.0").rstrip("/")

METRICAS = {
    "FEED": ["views", "reach", "likes", "comments", "saved", "shares",
             "total_interactions", "profile_visits", "follows"],
    "REELS": ["views", "reach", "likes", "comments", "saved", "shares",
              "total_interactions", "ig_reels_avg_watch_time"],
    "STORY": ["views", "reach", "replies", "shares", "total_interactions"],
}


class ErroApi(Exception):
    pass


def env(nome):
    v = os.environ.get(nome)
    if not v:
        sys.exit(f"Defina a variável de ambiente {nome}.")
    return v


def chamar(metodo, caminho, **params):
    params = {k: v for k, v in params.items() if v is not None}
    params["access_token"] = env("IG_TOKEN")
    url = f"{API}/{caminho.lstrip('/')}"
    dados = None
    if metodo == "GET":
        url += "?" + urllib.parse.urlencode(params)
    else:
        dados = urllib.parse.urlencode(params).encode()
    req = urllib.request.Request(url, data=dados, method=metodo)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        corpo = e.read().decode("utf-8", "replace")
        try:
            msg = json.loads(corpo)["error"]["message"]
        except Exception:
            msg = corpo[:300]
        raise ErroApi(f"{metodo} {caminho}: HTTP {e.code}: {msg}") from None


# ---------- agenda ----------

def carregar(args):
    caminho = Path(args.agenda)
    agenda = json.loads(caminho.read_text(encoding="utf-8"))
    fuso = ZoneInfo(agenda.get("fuso", "America/Sao_Paulo"))
    for it in agenda["itens"]:
        it["_quando"] = datetime.fromisoformat(it["quando"]).replace(tzinfo=fuso)
    estado_p = caminho.with_name("estado.json")
    estado = json.loads(estado_p.read_text()) if estado_p.exists() else {}
    return agenda, fuso, estado, estado_p


def cmd_agenda(args):
    agenda, fuso, estado, _ = carregar(args)
    agora = datetime.now(fuso)
    for it in agenda["itens"]:
        if it["id"] in estado:
            st = "publicado " + estado[it["id"]].get("permalink", "")
        elif it["tipo"] == "story" and not args.stories:
            st = "manual (figurinha)"
        elif it["_quando"] < agora:
            st = "ATRASADO - use publicar --id " + it["id"]
        else:
            st = "agendado"
        print(f"{it['id']}  {it['_quando']:%d/%m %a %H:%M}  {it['tipo']:<9}  {it['titulo'][:44]:<44}  {st}")


# ---------- publicação ----------

def url_midia(arquivo):
    return env("MEDIA_BASE_URL").rstrip("/") + "/" + urllib.parse.quote(arquivo)


def esperar(container):
    """Vídeo é processado de forma assíncrona: consulta 1x por minuto, até 5 min."""
    for _ in range(6):
        st = chamar("GET", container, fields="status_code").get("status_code")
        if st in ("FINISHED", "PUBLISHED"):
            return
        if st in ("ERROR", "EXPIRED"):
            raise ErroApi(f"container {container} terminou em {st}")
        time.sleep(60)
    raise ErroApi(f"container {container} não ficou pronto em 5 minutos")


def criar_container(uid, **params):
    try:
        return chamar("POST", f"{uid}/media", **params)["id"]
    except ErroApi:
        if params.get("alt_text"):  # alt_text só vale para imagem; tenta sem
            params.pop("alt_text")
            return chamar("POST", f"{uid}/media", **params)["id"]
        raise


def publicar_item(it, uid):
    arqs, legenda = it["arquivos"], it.get("legenda") or None
    video = lambda a: a.lower().endswith((".mp4", ".mov"))
    ids = []
    if it["tipo"] == "reel":
        c = criar_container(uid, media_type="REELS", video_url=url_midia(arqs[0]), caption=legenda)
        esperar(c); ids.append(c)
    elif it["tipo"] == "carrossel":
        filhos = []
        for a in arqs:
            p = dict(is_carousel_item="true")
            p.update(dict(media_type="VIDEO", video_url=url_midia(a)) if video(a) else dict(image_url=url_midia(a)))
            f = criar_container(uid, **p)
            if video(a):
                esperar(f)
            filhos.append(f)
        ids.append(criar_container(uid, media_type="CAROUSEL", children=",".join(filhos), caption=legenda))
    elif it["tipo"] == "imagem":
        ids.append(criar_container(uid, image_url=url_midia(arqs[0]), caption=legenda, alt_text=it.get("alt")))
    elif it["tipo"] == "story":  # uma tela por arquivo; a API não coloca figurinhas
        for a in arqs:
            p = dict(media_type="STORIES")
            p.update(dict(video_url=url_midia(a)) if video(a) else dict(image_url=url_midia(a)))
            c = criar_container(uid, **p)
            if video(a):
                esperar(c)
            ids.append(c)
    else:
        raise ErroApi(f"tipo desconhecido: {it['tipo']}")
    pubs = [chamar("POST", f"{uid}/media_publish", creation_id=c)["id"] for c in ids]
    link = chamar("GET", pubs[-1], fields="permalink").get("permalink", "")
    return dict(media_ids=pubs, permalink=link, em=datetime.now().isoformat(timespec="seconds"))


def cmd_publicar(args):
    agenda, fuso, estado, estado_p = carregar(args)
    agora = datetime.now(fuso)
    if args.id:
        fila = [it for it in agenda["itens"] if it["id"] in args.id]
    else:
        ini = agora - timedelta(minutes=args.janela)
        fila = [it for it in agenda["itens"] if ini <= it["_quando"] <= agora
                and (it["tipo"] != "story" or args.stories)]
    fila = [it for it in fila if it["id"] not in estado]
    if not fila:
        print("Nada a publicar agora.")
        return
    uid = None if args.dry_run else env("IG_USER_ID")
    falhou = False
    for it in fila:
        print(f"-> {it['id']} {it['tipo']} \"{it['titulo']}\" ({len(it['arquivos'])} arquivo(s))")
        if args.dry_run:
            for a in it["arquivos"]:
                print("   ", os.environ.get("MEDIA_BASE_URL", "<MEDIA_BASE_URL>").rstrip("/") + "/" + a)
            continue
        try:
            estado[it["id"]] = publicar_item(it, uid)
            estado_p.write_text(json.dumps(estado, indent=1, ensure_ascii=False))
            print("   publicado:", estado[it["id"]]["permalink"])
        except ErroApi as e:
            falhou = True
            print("   ERRO:", e, file=sys.stderr)
    sys.exit(1 if falhou else 0)


# ---------- insights ----------

def metricas_de(mid, produto):
    nomes = METRICAS.get(produto, METRICAS["FEED"])
    try:
        dados = chamar("GET", f"{mid}/insights", metric=",".join(nomes))["data"]
    except ErroApi:  # uma métrica indisponível derruba o pedido todo: pede uma a uma
        dados = []
        for n in nomes:
            try:
                dados += chamar("GET", f"{mid}/insights", metric=n)["data"]
            except ErroApi:
                pass
    return {d["name"]: (d.get("values") or [{}])[0].get("value", d.get("total_value", {}).get("value")) for d in dados}


def cmd_insights(args):
    uid = env("IG_USER_ID")
    campos = "id,shortcode,caption,media_type,media_product_type,permalink,timestamp"
    posts = chamar("GET", f"{uid}/media", fields=campos, limit=args.limite)["data"]
    colunas = ["publicado", "formato", "titulo", "views", "reach", "contas_engajadas_pct", "likes", "comments",
               "saved", "shares", "total_interactions", "profile_visits", "follows",
               "ig_reels_avg_watch_time", "replies", "permalink"]
    linhas = []
    for p in posts:
        m = metricas_de(p["id"], p.get("media_product_type", "FEED"))
        alcance, inter = m.get("reach") or 0, m.get("total_interactions") or 0
        linhas.append({**m,
                       "publicado": p["timestamp"][:16].replace("T", " "),
                       "formato": p.get("media_product_type", "") + "/" + p.get("media_type", ""),
                       "titulo": (p.get("caption") or "").split("\n")[0][:80],
                       "contas_engajadas_pct": round(100 * inter / alcance, 1) if alcance else "",
                       "permalink": p.get("permalink", "")})
    saida = open(args.csv, "w", newline="", encoding="utf-8-sig") if args.csv else sys.stdout
    w = csv.DictWriter(saida, fieldnames=colunas, extrasaction="ignore")
    w.writeheader()
    w.writerows(linhas)
    if args.csv:
        saida.close()
        print(f"{len(linhas)} posts gravados em {args.csv}")


def main():
    comum = argparse.ArgumentParser(add_help=False)
    comum.add_argument("--agenda", default=str(RAIZ / "agenda.json"))
    comum.add_argument("--stories", action="store_true", help="inclui Stories (saem sem figurinha)")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("agenda", parents=[comum]).set_defaults(f=cmd_agenda)
    p = sub.add_parser("publicar", parents=[comum])
    p.add_argument("--id", nargs="+")
    p.add_argument("--janela", type=int, default=30)
    p.add_argument("--dry-run", action="store_true")
    p.set_defaults(f=cmd_publicar)
    i = sub.add_parser("insights")
    i.add_argument("--limite", type=int, default=25)
    i.add_argument("--csv")
    i.set_defaults(f=cmd_insights)
    args = ap.parse_args()
    args.f(args)


if __name__ == "__main__":
    main()
