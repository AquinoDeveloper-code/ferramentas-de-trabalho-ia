# Item 14 — LumReels: texto para vídeo com cenas programadas

Fonte do Reel: https://www.instagram.com/reel/Dgcs-2zhXZX/ — @devjuniors7. Fonte técnica consultada: [repositório LumReels](https://github.com/lumtekvn/lumreels), README público da branch `main`, capturado nesta análise. O Reel público de 34,27 segundos foi recuperado com áudio e vídeo720×1280, transcrito automaticamente em português e amostrado visualmente durante toda a duração. Evidências privadas: observações/HTML do navegador, `video.mp4`, `contato.jpg`, transcrição e `README-fonte.md`.

## O que o conteúdo mostra

O vídeo percorre o README do projeto enquanto apresenta a proposta: escrever um texto, selecionar um estilo e gerar um vídeo vertical. Cita código aberto, mais de100 estilos, criação de cenas por IA, revisão de quadros, áudio, seleção de até12 estilos, MCP/CLI/API e exportação ao Google Drive. Não mostra uma geração completa sendo executada nem o tempo e custo de uma renderização. A transcrição confundiu o nome e a licença; os frames e a fonte identificam **LumReels** e **MIT**.

## Como funciona segundo a documentação

O estilo é uma descrição de paleta, fontes, layout e ritmo; não um arquivo de vídeo pronto. Conteúdo e orientação de estilo alimentam um modelo que escreve `scene/index.html`. O pipeline documentado gera uma prévia de16 quadros, verifica fontes e permite correções pela IA. HyperFrames, usando Chrome sem interface, renderiza1080×1920 a30fps; depois mistura música, efeitos e voz no MP4. As cenas podem usar HTML, SVG, Canvas, WebGL e Three.js e definem o quadro em função do tempo.

O README documenta duração de3segundos a10minutos, lote de até12 estilos, servidor MCP, REST e CLI. O motor pode usar API Anthropic, Claude Code autenticado ou um agente externo que entrega a cena. A versão atual também documenta provedores opcionais e modelos locais compatíveis; sua qualidade não foi comparada nesta análise.

## Passo a passo proposto para um piloto no Mac

1. Conferir Node22+, FFmpeg e Google Chrome. Seguir a instalação manual oficial: `git clone https://github.com/lumtekvn/lumreels.git`, entrar em `lumreels`, executar `npm install` e `npm start`. A interface local documentada é `http://127.0.0.1:4400`. Estes comandos são instruções; não foram executados aqui.
2. No **System check**, escolher o motor de geração e configurar a credencial própria ou o agente. Planejar cobrança do provedor ou recursos locais: licençaMIT não significa inferência gratuita. O programa verifica atualizações ao iniciar; registrar a versão usada para repetir o teste.
3. Começar com um roteiro curto, um único estilo e10–15segundos. Definir título, três mensagens e encerramento; escolher música e inicialmente gerar sem voz para avaliar composição e legibilidade em português.
4. Revisar a prévia: acentos, tamanho do texto, cortes, contraste e coerência com o roteiro. Corrigir antes de renderizar o MP4. Depois conferir sincronia, áudio e duração no arquivo final.
5. Só após aprovar esse resultado, testar uma segunda estética e avaliar o custo e tempo por vídeo. Integrar MCP/API e Drive depois de verificar o fluxo manual e as permissões necessárias.

## Limites relevantes

A interface web está documentada em vietnamita. A API/CLI/MCP aceitam conteúdo em outros idiomas, mas as vozes locais descritas são **inglês(Kokoro)** e **vietnamita(VieNeu)**, com edge-tts como alternativa: narração portuguesa não foi demonstrada nem validada. Google Drive e agendamento são capacidades documentadas, não integrações configuradas aqui. Não foram instaladas dependências, executado código do projeto, auditada segurança ou testados os100+ estilos. O README pode evoluir; esta análise verifica a documentação capturada, não garante qualidade ou determinismo do conteúdo produzido pela IA.
