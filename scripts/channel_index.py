#!/usr/bin/env python3
"""Generate channel catalogue from versioned seed and queue snapshot."""
import argparse,json
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
p=argparse.ArgumentParser();p.add_argument('--check',action='store_true');args=p.parse_args()
seed=json.loads((ROOT/'docs/channels/radaropensource-seed.json').read_text());queue=json.loads((ROOT/'docs/processing-queue/estado.json').read_text());byurl={j['url']:j for j in queue['jobs']}
rows=[]
for entry in seed['entries']:
 x=dict(entry);x['url']='https://www.instagram.com/reel/'+x['shortcode']+'/'
 j=byurl.get(x['url']);x['queue_id']=j['id'] if j else None;x['queue_status']=j['status'] if j else None;x['report_ref']=j['result_ref'] if j else None
 x['coverage']='reviewed_public_video_analysis' if j and j['status']=='done' else 'metadata_catalogue_only'
 if x['report_ref'] and not (ROOT/x['report_ref']).is_file():raise ValueError('Relatório ausente')
 rows.append(x)
data={**seed,'entries':rows,'reviewed_videos':sum(x['coverage']=='reviewed_public_video_analysis' for x in rows),'catalogued_urls':len(rows),'queue_snapshot_generated_at':queue['generated_at']}
text='''# Canal @radaropensource — mapa de vídeos e estudos

[Perfil público](https://www.instagram.com/radaropensource/) · [Fila](../processing-queue/FILA.md) · [Orca](../../ORCA.md) · [JSON](radaropensource.json)

Catálogo construído a partir de incorporações públicas e estudos desta colaboração. A amostra mais recente expôs seis vídeos; duas referências já tinham análise, quatro foram registradas para a rodada solicitada. O histórico completo do canal não foi acessado: fixados, seleção e limitações do Instagram podem alterar a amostra.

'''
text+=f"**{len(rows)} URLs conhecidas; {data['reviewed_videos']} com análise pública revisada.** As demais têm somente contexto/metadados, não vídeo assistido. Datas e temas têm o limite das fontes de cada linha.\n\n"
text+='| Referência | Tema | Data indicada | Estado e estudo |\n|---|---|---|---|\n'
for x in sorted(rows,key=lambda x:x['published_at'],reverse=True):
 report='[Relatório](../../'+x['report_ref']+')' if x['report_ref'] else '[Contexto de metadados](../processing-queue/resultados/004-contexto-radaropensource.md)'
 status='Vídeo analisado' if x['coverage']=='reviewed_public_video_analysis' else 'Somente catálogo/metadados'
 if x['queue_status'] and x['queue_status']!='done':status='Na fila: '+x['queue_status']
 text+=f"| [{x['shortcode']}]({x['url']}) | {x['topic']} | {x['published_at']} | {status} · {report} |\n"
text+='''
## Cobertura e limites

Os relatórios distinguem demonstração, alegação, documentação e execução. Vídeo analisado não significa software instalado, licença/privacidade auditada ou resultado comercial validado. A origem técnica do Dollyard não foi localizada na consulta anterior e esse limite continua no relatório.

As seis referências históricas de09/12 foram identificadas por legenda, sem análise de seus vídeos; não foram promovidas automaticamente a concluídas. Não foram enviados comentários/DMs ou obtidos pacotes privados.

Este mapa e os relatórios são Markdown versionado: ficam disponíveis ao Obsidian quando seu clone sincronizar. Não foi confirmada sincronização no Mac nem ingestão pelo Orca. Não foi criado novo agendamento ou alterada a pausa do processador.
'''
outputs={'docs/channels/radaropensource.json':json.dumps(data,ensure_ascii=False,indent=2)+'\n','docs/channels/radaropensource.md':text}
for name,content in outputs.items():
 dest=ROOT/name
 if args.check:
  if not dest.exists() or dest.read_text()!=content:raise SystemExit('Índice de canal desatualizado: python3 scripts/channel_index.py')
 else:dest.write_text(content)
print('OK: índice do canal e vínculos aos relatórios.' if args.check else 'Índice do canal atualizado.')
