# Item 24 — sete prompts de Claude para Instagram

**Escopo concluído:** vídeo real, áudio, frames e legenda pública de @erikammello. Fonte: https://www.instagram.com/reel/DbmOl1zhBx4/ ; embed público https://www.instagram.com/reel/DbmOl1zhBx4/embed/ , acessados em 11/12/2026 UTC. Duração obtida: aproximadamente 7,13 segundos. Não houve login, comentário ou DM.

## Conteúdo efetivamente observado

O Reel mostra uma mulher e um texto fixo: **“Treinei o CLAUDE para criar conteúdo e em 30 dias ganhei 59 mil SEGUIDORES... esses são os 7 prompts que usei”**. A amostragem de um frame por segundo confirma que o texto se mantém ao longo da mídia. Os prompts aparecem na legenda, e não como demonstração de uso do Claude no vídeo.

O áudio é musical: o JSON público identifica “You Make My Dreams (Come True)”, de Daryl Hall & John Oates. Não há narração portuguesa apresentando os prompts. A transcrição automática em inglês captou apenas um fragmento entre 1,3 e 3,3 segundos (“What I want you”), de baixa utilidade semântica e sem validação literal por escuta. Uma tentativa em português também foi preservada para transparência; não foi usada para inventar fala sobre o método.

## Os sete prompts e como aplicá-los

A legenda fornece estes modelos, integralmente preservados em `legenda.txt`:

1. Pedir cinco ideias curtas para um nicho com base nas dez últimas tendências virais do Instagram.
2. Listar dez dores do público e convertê-las em ganchos com até dez palavras.
3. Criar roteiro de Reel de trinta segundos: gancho, história breve e CTA.
4. Transformar um resultado fornecido em cinco frases de prova social de até dez palavras.
5. Gerar cinco dicas práticas e pouco conhecidas, de até doze palavras cada, para carrossel.
6. Reaproveitar um texto como Reel de sete segundos, carrossel de cinco slides e post estático.
7. Gerar dez CTAs curtos para comentários ou salvamentos.

Para usar os modelos, é preciso substituir os campos entre colchetes por nicho, público, tema, resultado real e texto de origem. O vídeo não especifica versão do Claude, plano, integração, configuração de projeto ou execução dos prompts. A expressão “treinei” não é acompanhada de evidência de treinamento de modelo; o material expõe instruções textuais reutilizáveis.

## Avaliação

Os modelos são úteis como ponto de partida editorial: definem formato, comprimento e objetivo. O sexto é particularmente concreto porque reaproveita uma entrada fornecida. Entretanto, instruções como “viral”, “irresistível” e “impossível de não salvar” não garantem comportamento do público.

O primeiro prompt pressupõe acesso às tendências atuais, mas não informa fontes, datas ou ferramenta de pesquisa. Uma execução confiável deveria fornecer referências recentes verificáveis ou habilitar pesquisa disponível e conferir os exemplos. Dores presumidas, dicas “pouco conhecidas” e prova social também exigem revisão; resultados não devem ser fabricados pelo modelo. Estes são cuidados propostos pela análise, não ações executadas no Claude.

A autora afirma ter alcançado 59 mil seguidores em trinta dias com Instagram e IA. O Reel não apresenta histórico analítico, base inicial, comparação ou atribuição que permita confirmar o número e a causalidade. A legenda encerra oferecendo orientação a quem comentar “AUTORIDADE”; esse atendimento não foi acessado.

## Evidências e limites

O embed não expôs `video_url`; Chromium público revelou respostas CDN em intervalos. Removi apenas os parâmetros de intervalo para baixar os arquivos completos, conferi áudio/vídeo com ffprobe e reuni as faixas com ffmpeg sem recodificação. Evidências privadas: HTML/JSON, observações do navegador, mídias, `contato.jpg`, transcrições e hashes em `manifesto.json`.

**CONCLUÍDO para análise pública.** Não executei os prompts, não testei crescimento nem validei números promocionais. Não houve publicação ou alteração do estado final da fila.
