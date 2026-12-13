# Item 31 — Scarlet: edição assistida de vídeo

Fonte: https://www.instagram.com/reel/DgxbZKtBPNX/ , @radaropensource. Análise documental concluída para revisão em 11/12/2026. Foi recuperado o vídeo público completo, com 25,36 segundos, imagem e áudio. A transcrição automática em português está em `transcricao.txt` e `transcricao.json`; há pequenos erros de reconhecimento no início e no convite final, portanto ela não deve ser apresentada como transcrição humana literal. `contact.jpg` reúne frames ao longo do reel; `video.mp4` preserva a fonte privada.

## Conteúdo efetivamente observado

A narração apresenta Scarlet como editor open source para computador. Entre aproximadamente 7 e 12 segundos, afirma que uma gravação bruta pode ter pausas longas, gaguejos e erros removidos automaticamente. Em seguida fala de ajustes por texto ou voz e de comparação antes/depois para aprovação. A promessa de “economizar horas” aparece sem cronômetro, material de comparação ou metodologia. O encerramento pede comentar “CORTE” para receber um link no direct; nenhuma interação foi realizada.

Os frames mostram uma página de documentação com captura da interface e texto explicativo, seguida de cartões de recursos: remoção de pausas/erros/vícios de fala, comandos por voz ou texto e versões verticais 9:16. Também aparece o selo “roda local”. Não observei execução contínua de uma edição com arquivo identificado, desde a importação até a exportação. A página e as capturas ilustram o produto; não demonstram por si mesmas precisão ou ganho de tempo.

## Fonte técnica e diferenças relevantes

O projeto identificável é [Forward-Future/scarlet](https://github.com/Forward-Future/scarlet), com licença MIT. Foram consultados README, política de privacidade e instruções públicas do fluxo `dialogue-pass`, arquivados nesta pasta como evidência documental. O README descreve aplicativo Tauri 2, motor local Node/SQLite, FFmpeg e Chrome headless. As alterações atuam numa lista de edição, preservando os arquivos originais, com revisão por trecho e possibilidade de desfazer.

“Roda local” exige distinção: mídia, transcrições, prévias e renderização ficam no computador por padrão, mas o modelo escolhido para editar pode receber transcrição, frames, áudio, vídeo e imagens de referência conforme a tarefa. Há opções de provedores remotos e modelos locais via Ollama/LM Studio. Releases enviam telemetria anônima por padrão, desativável nas configurações. Código aberto não significa ausência de custo dos modelos nem qualidade comprovada. A documentação também declara desenvolvimento inicial ativo e download do modelo de transcrição no primeiro uso.

## Procedimento fundamentado para experimentar

1. Obter uma release oficial compatível. Antes de importar material próprio, abrir **Try a sample project**: o README descreve quatro cortes numa amostra NASA de 44 segundos, acessíveis sem login. Isso permite conhecer a revisão sem expor uma gravação pessoal.
2. Para solicitar novas edições, configurar em **Settings → Models & accounts** um modelo com suporte a ferramentas. Escolher conscientemente entre processamento local e provedor externo.
3. Criar outro projeto e importar uma gravação curta. Aguardar a preparação da transcrição e enviar `/dialogue-pass`, ou um pedido delimitado: “Remova falsos começos e pausas longas; preserve hesitações que mudam o sentido e todas as conclusões”.
4. Examinar **Needs review**, alternar antes/depois e ouvir as junções. O fluxo oficial orienta preservar sentido, ênfase e ordem da conversa; não aplica um limiar universal a toda pausa.
5. Ajustar bordas ou rejeitar cortes que engulam consoantes. Para um Reel, criar mix 9:16 ou usar `/short`, verificar enquadramento e legendas e então exportar MP4. A exportação também admite legendas e timelines para outros editores.

## Proposta própria e limites

Proponho comparar uma edição manual e uma assistida do mesmo minuto de fala, medindo tempo total, correções de cortes e palavras perdidas. Registrar o modelo e seus custos permite avaliar a promessa de produtividade. Não instalei Scarlet, configurei contas, executei workflows do projeto, importei mídia no editor ou gerei exportações. A conclusão é sobre a referência e o método documentado, não sobre desempenho verificado no computador do usuário.
