---
tipo: guia
numero: 44
area: motion
estado: especificacao
tags: [guia, guia/motion]
---
# 44 Reel de sistema para consultório

> Padrão dos Reels que mostram um sistema sob medida (painel, agenda, notas) para médico e secretária. Nasceu da revisão do Lucas em 13/12/2026 sobre os Reels [[L4-41 A nota do reembolso (pôster animado)]], [[L4-42 Remarca de novo (pôster animado)]] e [[L4-43 Painel do consultório (showreel)]].

- **Área:** Motion, em [[Guias]]
- **Base:** [[27 Do storyboard ao motion de interface]] (contrato de cena e causalidade do cursor) · [[34 Sistema para clínicas (Pulso)]] (só dados fictícios)
- **Regras gerais:** [[Regras de marca da Pagguro Tech]] · [[Sem números inventados]]

## As cinco regras do Lucas

1. **Texto profissional.** Frases completas, tom de consultoria, sem gíria e sem exagero. Nomeia o problema como ele acontece no consultório e a solução pelo que ela faz. Nada de "à mão" solto: diz onde e como ("a secretária cobra o contador pelo WhatsApp").
2. **Voz profissional.** Ritmo natural, sem acelerar (taxa +0%). A voz é escolhida pelo Lucas entre as amostras em `Consultoria/criativos/vozes-amostras/profissional/`.
3. **O sistema é branco com verde-marinho bem claro.** As telas do app e do painel usam fundo `#FFFFFF`, superfícies `#EAF5F2`, bordas `#CFE6E0`, destaque e botões `#2E7D73` e texto `#14171C`. O laranja e o escuro da Pagguro ficam só na moldura do vídeo: abertura, títulos fora da tela e fechamento.
4. **Dizer que é personalizável.** A narração cita que campos, etapas e regras são feitos para a rotina de cada consultório, e uma cena mostra isso (tela de configuração com campos e etapas).
5. **Mostrar o que se fala.** Cada frase narrada tem a tela correspondente, literal:
   - se fala de WhatsApp, aparece a conversa em tela de mensageiro (cabeçalho com nome, balões, horários, vistos), sem o logo do aplicativo;
   - se fala que a secretária cobra o contador, aparece ela cobrando, mensagem após mensagem;
   - se fala que o paciente recebe a nota, aparece a mensagem com o PDF chegando para ele;
   - se fala do painel, aparece o painel e o cursor fazendo a ação (clique, filtro, confirmação), com o estado mudando depois do clique.

## Como deixar o vídeo completo

- **Duração** de 28 a 35 s, com 6 a 8 cenas. Cada cena tem estado antes, ação e estado depois (guia 27).
- **Legenda na tela** em uma linha no terço inferior, acompanhando a narração, para quem assiste sem som.
- **Som:** trilha baixa por baixo da voz e efeitos curtos de clique e de mensagem chegando, alinhados ao quadro da ação.
- **Cuidados:** selo "Visualização demonstrativa · dados ilustrativos" nas telas, pacientes sem nome real, telefone mascarado, nenhum valor em reais, nenhum logo de terceiros, e o fechamento com o Diagnóstico Parcial.
- **Posicionamento:** não é para substituir o CRM nem o sistema que o consultório já usa. É a gestão de pacientes fácil, ligada ao WhatsApp e ao contador.

## Como produzir

Tudo fica em `Consultoria/criativos/_motor-consultorio/` (fora do repositório) e em `tools/motion-remotion/src/consultorio.jsx`.

1. **Falas** em `falas.txt` na pasta do Reel, uma por linha (`pausa|texto`). `voz.py` gera a narração e o `linhas.js` com o início de cada fala.
2. **Telas** em `reel.html`, com tempos ligados às falas (`data-in="L3+0.4"`). O cursor mira pelo id do elemento (`#f-pend+20,10`). Base comum em `motor.css` e `motor.js`.
3. **Som:** `fundo.py` faz a trilha suave e os efeitos de `sfx.txt` (clique, mensagem, passagem) e mistura com a voz, abaixando a trilha quando há fala.
4. **Edição no Remotion** (`consultorio.jsx`): abertura de 2,5 s em tipografia cinética, câmera que aproxima nos cliques (até 1,2×), legenda com a palavra falada em laranja, barra de progresso e capa com a frase-gancho.
5. `render.sh <pasta> <voz> <taxa>` faz tudo; `editar.sh <pasta>` refaz só a edição.

O Remotion usa o Chrome instalado (`--browser-executable`), porque o navegador embutido dele fecha sozinho neste Mac. Cada render ocupa cerca de 1 GB temporário: liberar disco antes.

## Roteiros

### Reel 1 · A nota do reembolso

| Narração | Tela |
|---|---|
| Depois da consulta particular, o paciente pede a nota fiscal para solicitar o reembolso ao plano. | Conversa no WhatsApp do consultório: o paciente pede a nota da consulta para o reembolso. |
| Só que a nota depende do contador. | Conversa da secretária com o contador: ela pede a nota. |
| E a secretária passa a cobrar pelo WhatsApp, dia após dia. | A mesma conversa rola: segunda, terça e quarta, ela cobra de novo; o contador responde "vou verificar". O paciente pergunta outra vez. |
| Com um painel personalizado para o consultório, cada atendimento mostra o status da nota. | Painel branco e verde: lista de consultas com o status da nota. O cursor filtra as pendentes. |
| As pendentes geram um lembrete para o contador. | O cursor clica em "Enviar lembrete" e a mensagem chega na conversa do contador. |
| Quando a nota é emitida, o paciente recebe o documento pelo WhatsApp, sem precisar pedir de novo. | O status muda para "Emitida" e a conversa do paciente recebe o PDF da nota. |
| Peça o Diagnóstico Parcial da Pagguro Tech. O link está na bio. | Fechamento da marca. |

### Reel 2 · Remarcação

| Narração | Tela |
|---|---|
| Remarcar uma consulta pelo WhatsApp costuma levar o dia inteiro. | Conversa de remarcação com horários das 8h às 18h. |
| O paciente pede outro horário, a secretária confere a agenda, e a resposta volta horas depois. | A secretária abre a agenda, procura e responde; o horário da mensagem mostra a demora. |
| Enquanto isso, o horário que ficou livre não é oferecido a ninguém. | A agenda do dia com o horário vago. |
| Com o pré-agendamento, o paciente escolhe entre os horários sugeridos pelo sistema. | Celular com a página de pré-agendamento em branco e verde; o paciente toca num horário. |
| O pedido chega ao painel, e a secretária confirma com um clique. | Painel com o pedido; o cursor clica em "Confirmar". |
| A confirmação vai automaticamente para o paciente no WhatsApp. | A conversa do paciente recebe a confirmação com a opção de remarcar. |
| As regras da agenda são configuradas do jeito do seu consultório. | Tela de configuração: duração da consulta, intervalo, dias de atendimento. |
| Peça o Diagnóstico Parcial da Pagguro Tech. O link está na bio. | Fechamento da marca. |

### Reel 3 · Painel do consultório

| Narração | Tela |
|---|---|
| Contrato numa pasta, valor combinado numa conversa, nota com o contador. A informação do consultório costuma ficar espalhada. | Pasta, conversa, e-mail e anotação espalhados. |
| O painel reúne tudo em uma ficha por paciente. | Os itens voam para a ficha do paciente. |
| Plano ou particular, contrato assinado, valor definido, nota emitida e a próxima consulta. | Cada campo da ficha acende na vez em que é citado. |
| Ele se conecta ao WhatsApp, para agendar e confirmar, e ao contador, para as notas fiscais. | As conexões do painel com o WhatsApp e com o contador. |
| E mostra os números da semana para o médico e a secretária. | Painel com os números da semana. |
| Os campos e as etapas são personalizados para a rotina de cada consultório, sem substituir o sistema que vocês já usam. | Tela de configuração: o cursor adiciona um campo e reordena as etapas. |
| Peça o Diagnóstico Parcial da Pagguro Tech. O link está na bio. | Fechamento da marca. |
