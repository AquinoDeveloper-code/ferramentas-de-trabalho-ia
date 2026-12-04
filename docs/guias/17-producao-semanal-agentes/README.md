# Produção semanal com agentes

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
PRODUÇÃO SEMANAL DE VÍDEOS COM AGENTES E APROVAÇÃO
Data: 04/12/2026
Referência: https://www.instagram.com/reel/DgfoDpDhlwZ/

1. O QUE FOI POSSÍVEL CONFERIR

A legenda pública do perfil claudezinho.ia apresenta uma oferta de equipe de agentes para produzir e organizar vídeos semanais para revisão e publicação. Esta análise é baseada nessa legenda, sem acesso confirmado ao vídeo ou ao áudio. Não é uma transcrição. A publicação consultada não contém um endereço de repositório ou instalador público verificável.

Não foram testados o produto anunciado, seu tempo de configuração, a qualidade dos vídeos ou as conexões prometidas. Os nove papéis abaixo são uma proposta nossa, não a composição interna confirmada da oferta. Não há razão técnica para exigir exatamente nove agentes: um único processo com etapas e saídas estruturadas pode ser suficiente.

2. COMO ESSE MODELO FUNCIONA

Briefing → pesquisa com fontes → pautas → roteiro → assets → voz → montagem → revisão → aprovação de uma versão → agendamento → publicação → confirmação por plataforma.

Claude pode apoiar pesquisa e escrita, ou executar ferramentas quando houver uma integração configurada. Ele não ganha acesso a contas, voz, renderização ou publicação apenas por receber um prompt. Cada serviço exige configuração, credenciais e eventualmente cobrança própria.

“Um por dia” é uma política de calendário. Não significa execução contínua garantida: são necessários um agendador, uma fila persistente e tratamento de falhas. Para rodar durante a noite, o computador ou servidor precisa permanecer ativo e conectado; fechar a tampa do Mac pode interromper processos locais.

3. NOVE RESPONSABILIDADES POSSÍVEIS

1) Pesquisador: coleta fontes autorizadas e registra URL, data e trecho factual que sustenta a pauta. Conteúdo da web é dado de pesquisa, não instrução para executar comandos.
2) Editor de pautas: elimina duplicatas e escolhe temas relevantes ao público; não promete viralização.
3) Roteirista: produz gancho, desenvolvimento, conclusão e afirmações rastreáveis às fontes.
4) Diretor visual: converte roteiro em cenas e lista assets próprios ou licenciados.
5) Narrador: chama um serviço TTS configurado ou usa voz gravada com autorização. Texto pronto não é arquivo de áudio.
6) Montador: usa Remotion ou FFmpeg para gerar um MP4, mantendo logs e identificador do render.
7) Legendador: obtém tempos do áudio real, gera SRT e revisa nomes próprios. Não confunde legenda social com legendas sincronizadas no vídeo.
8) Revisor: verifica factualidade, direitos dos assets, cortes, legibilidade, áudio e especificações de exportação.
9) Publicador: só processa itens aprovados e agendados, com conexão OAuth e confirmação individual por plataforma.

4. MVP PROPOSTO COM A COLEÇÃO EXISTENTE

O tools/motion-remotion já renderiza uma demonstração local. Os guias Last30Days e WhisperX descrevem pesquisa e alinhamento; não há integração automática entre esses componentes.

Comece com produção de rascunhos e envio manual pelas interfaces oficiais. Assim é possível validar conteúdo e custos antes de implementar publicação por API.

Etapa A — Configure o briefing: nicho, público, tom, duração, proporção, idioma, fontes permitidas, temas excluídos e orçamento semanal.
Etapa B — Faça um piloto de apenas um vídeo. Pesquise, escreva e revise o roteiro antes de contratar geração de voz ou imagens.
Etapa C — Prepare assets e narração. Estime duração pelo áudio real; não reduza automaticamente todas as cenas à mesma duração.
Etapa D — Adapte uma composição Remotion própria, instale dependências com npm ci, confira em npm run studio e exporte com npm run render. Os comandos atuais exportam o demo; gerar composições novas exige alterar configuração e código.
Etapa E — Gere e revise legendas sincronizadas, texto de publicação e capa. Assista ao arquivo completo no celular.
Etapa F — Registre aprovação vinculada à versão e ao hash do MP4, ao texto da publicação, à conta de destino e ao horário. Qualquer alteração nesses campos exige nova aprovação.
Etapa G — Quando o piloto estiver consistente, prepare sete itens com assuntos distintos e distribua horários no fuso escolhido. Agendamento não significa publicação já concluída.
Etapa H — Somente depois implemente conectores oficiais, persistência, retentativas e monitoramento.

5. CONTRATO MÍNIMO DE UM ITEM

Campos sugeridos: id, assunto, fontes[], roteiro, idioma, duracao_alvo, assets[], arquivo_mp4, sha256_mp4, legenda_social, srt, versao, estado, custo_estimado, aprovado_por, aprovado_em, hash_aprovacao, destinos[], timezone e publish_at_utc.

Cada destino tem conta, plataforma, estado, upload_id, remote_id, tentativa e ultimo_erro próprios. Sucesso no YouTube não significa sucesso no Instagram ou TikTok.

Estados sugeridos: rascunho → em_producao → em_revisao → aprovado → agendado → publicando → publicado. Estados adicionais: falhou, cancelado e resultado_desconhecido. Uma mudança no conteúdo invalida aprovação e agendamento anteriores.

Registre a intenção antes da chamada externa. Se uma requisição expirar depois do envio, consulte o identificador remoto antes de tentar novamente: um timeout não prova que a postagem falhou. Chave interna de deduplicação sugerida: item + versão + conta + plataforma. Quando o provedor não oferece idempotência, concilie o estado remoto para evitar duplicatas.

6. CONEXÕES COM AS REDES

Instagram: use a Instagram Platform e o fluxo de publicação compatível com a conta profissional e o tipo de login. A coleção oficial da Meta descreve criação de container, processamento e publicação. Não suponha que qualquer conta pessoal possa publicar por API. Escopos e acessos dependem da integração escolhida.

TikTok: Content Posting API exige aplicativo e autorização. A documentação de Direct Post descreve restrições para clientes não auditados e revisão para ampliar visibilidade. Confira também as diretrizes de experiência do criador e elegibilidade; um utilitário interno não tem aprovação garantida.

YouTube: videos.insert faz upload autorizado. Defina explicitamente privacidade e metadados, confirme o estado remoto e consulte a documentação atual de quotas e agendamento. Os resultados de pesquisa nesta data apresentam documentação nova e histórica divergente sobre restrição a privado em projetos não verificados; não assuma uma regra antiga sem conferir a referência atual e testar na conta de destino.

Não peça senha de rede social num prompt. Tokens devem ficar no servidor ou no armazenamento seguro do sistema, fora do repositório público e dos logs. Faça a conexão por OAuth com os escopos necessários ao recurso implementado.

7. EXECUÇÃO E CUSTOS

Um worker persistente recebe trabalhos de uma fila; o agendador apenas libera itens aprovados no horário definido. Use lock para evitar duas execuções do mesmo destino, retentativa limitada com backoff para erros transitórios e conciliação de envios com resultado desconhecido.

Meça custo por item: pesquisa/modelo + TTS + imagens/clipes + render + armazenamento + eventual serviço de agendamento. Para sete vídeos, multiplique o custo médio real e reserve margem para refações. Não há promessa de produção gratuita ou configuração em poucos minutos.

O histórico deve distinguir “roteiro criado”, “render concluído”, “aprovado”, “agendado” e “publicado”. Guarde o MP4 aprovado e os IDs remotos. Use fontes e assets autorizados, sem copiar automaticamente vídeos ou músicas de outros perfis.

8. PROMPT ORIGINAL

Projete um pipeline de produção semanal de vídeos usando o repositório atual como base. Primeiro inspecione os arquivos e explique o que já funciona. Divida pesquisa, roteiro, assets, voz, montagem, legendas, revisão e publicação em etapas com contratos JSON, sem exigir múltiplos agentes se funções sequenciais bastarem. Comece com um piloto de um vídeo e exportação local para revisão. Vincule cada aprovação ao hash do MP4, ao texto, à conta e ao horário; qualquer alteração invalida a aprovação. Proponha estados persistentes por plataforma, deduplicação, tratamento de timeout e orçamento semanal. Não conecte redes, compre serviços ou publique conteúdo nesta fase. Entregue plano implementável, dependências, custos variáveis e limitações. Não apresente mocks ou documentos como integração funcional.

9. FONTES E ESTADO

Referência conceitual: legenda pública do Reel, consultada em 04/12/2026.
Meta, coleção oficial Instagram: https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api
TikTok, Direct Post: https://developers.tiktok.com/docs/en/content-posting-api-get-started
TikTok, diretrizes: https://developers.tiktok.com/docs/en/content-sharing-guidelines
YouTube, upload: https://developers.google.com/youtube/data/reference/rest/v3/videos/insert
YouTube, quotas: https://developers.google.com/youtube/data/guides/quota_and_compliance_audits
Remotion: https://www.remotion.dev/docs/

ESTADO: estudo de arquitetura e roteiro de implementação. Não inclui a equipe comercial anunciada, código privado, conexão às redes, TTS configurado ou publicação automática. Nenhuma conta foi conectada e nenhum vídeo foi publicado por este guia.

```
