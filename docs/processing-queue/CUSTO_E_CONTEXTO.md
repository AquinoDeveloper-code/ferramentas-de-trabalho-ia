# Custo e contexto na análise de vídeos

O pedido é reduzir consumo mantendo evidências e revisão. Não há medição de cobrança/tokens faturados nesta ferramenta; tamanho de arquivos não equivale a custo de inferência. Trocar modelo, retirar quadros ou dispensar revisão pode alterar qualidade e não foi adotado como atalho automático.

## Fluxo compacto

1. Scripts executam coleta autorizada, FFprobe/FFmpeg, Whisper, hashes, estados da fila e preparação de arquivos. Esses cálculos não precisam ser raciocínio de um modelo, embora chamadas de agente que os coordenam ainda consumam uso.
2. Cada item recebe um pacote privado com metadados selecionados, todos os segmentos ASR com timestamps, referências/hashes das imagens e um handoff curto. HTML/DOM bruto, URLs assinadas de CDN e o histórico completo da conversa não entram nesse pacote.
3. O analista recebe sessão nova sem herdar esta conversa extensa, com o mesmo modelo padrão. Lê o pacote inteiro, examina prancha/detalhes necessários e consulta trechos documentais que sustentem os achados. Os originais continuam acessíveis; não se reduz a cobertura escondendo evidências.
4. Outro agente revisa o resultado com contexto compacto. Hash, existência, duração, streams e integridade são checagens por código. Identificações, ambiguidades e interpretações continuam exigindo revisão semântica, com acesso às evidências.
5. Contextos são renovados em lotes pequenos para evitar acumular dezenas de relatórios. O coordenador recebe estado/paths/ressalvas; publicação e atualização de contexto ficam em scripts e lotes de resultados já aprovados.

A redução depende do volume de histórico/documentos que antes eram reenviados. Imagens vistas pelo modelo e sua resposta continuam tendo custo. Uma sessão nova não restaura franquia esgotada nem contorna limite do provedor; em quota ativa, preserve o trabalho e retome após disponibilidade ou em infraestrutura própria autorizada.

## Ferramenta implementada

[Gerador de pacotes](../../tools/ollama-video-lab/evidence_packet.py), somente biblioteca padrão:

```sh
python3 tools/ollama-video-lab/evidence_packet.py \
  --evidence /caminho/privado/83 --id 83 \
  --source https://www.instagram.com/reel/Dg58x3IhlRh/
```

Requer metadados FFprobe e aceita transcrição existente; não baixa nem transcreve por si. Gera `overview.json`, blocos ASR e `HANDOFF.md` em subpasta privada `packets/<hash>/`. Zero chamadas de modelo ou rede. Os blocos preservam todos os caracteres e timestamps, dividindo textos longos sem truncamento, com limite em bytes. Referências incluem mídias em subpastas e formatos adicionais; não são anexadas automaticamente como imagens ao prompt.

O cache depende do conteúdo, parâmetros, origem declarada e pasta. Reuso exige inventário exato recomposto das fontes e hashes íntegros; mudança de mídia/transcrição invalida o pacote. Links simbólicos são recusados, e diretórios incompletos/adulterados não são aceitos como cache válido. A associação da URL à mídia é fornecida pelo operador e precisa de revisão; o pacote não autentica uma publicação nem aprova uma análise.

Pacotes, transcrição e mídia são privados, fora do repo. Somente relatórios próprios sanitizados, código e auditoria devem ser publicados. A revisão antes de done e recibos por destino continuam obrigatórios.

## Medição inicial e limites

Na retomada83, o pacote tinha aproximadamente6,6KB,24segmentos ASR completos e9referências de assets; havia cerca de984KB de arquivos textuais brutos disponíveis. Isso demonstra seleção/reuso de entrada, não economia de créditos medida. O mesmo item foi concluído e auditado com contexto novo; uma observação não constitui benchmark de equivalência de qualidade.

A inferência totalmente local com Ollama evita uso do Codex naquela etapa, mas exige hardware, modelos e runtime instalados/testados. O código do [Ollama Video Lab](../../tools/ollama-video-lab/README.md) existe; instalação/execução no Mac ainda não têm recibo. Nesta sessão Cloud, FFmpeg/Whisper locais e pacotes compactos já são utilizáveis; não se declara Ollama funcionando no Mac.

## Continuidade dos pendentes

O analista anterior atingiu limite de uso no83 após coletar mídia/ASR. A lease foi recuperada pelaCLI e o relatório terminou com evidências existentes, em sessão compacta;83foi aprovado e concluído. Novos links118–123foram registrados. O pedido “Continue” mantém o fechamento manual da lista atual até123, sem agendamento futuro.


Na retomada seguinte, o usuário autorizou os28itens103–130com baixo custo e muita qualidade. A mídia/ASR103foi reaproveitada sem download ou transcrição repetidos; revisão independente conferiu6segmentos,10quadros,3detalhes e hashes antes de done. Os novos124–130estão incluídos somente nesta rodada manual finita. Não há medição de créditos economizados nem recibo de execução Ollama no Mac.
