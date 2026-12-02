# TEXT-TO-CAD — DA DESCRIÇÃO AO PROTÓTIPO 3D

> Análise e instruções de referência. Confira os requisitos atuais do projeto original antes de instalar.

```text
Reel: https://www.instagram.com/reel/DgVdd51RH_Y/
Duração: aproximadamente 40 segundos.
Projeto conferido em 01/12/2026.
Este guia contém resumo e instruções originais, não transcrição literal.

1. RESUMO POR TEMPO
00:00–00:12 — Introduz o projeto e contrapõe a descrição textual à
modelagem manual. A afirmação de que CAD se tornou desnecessário é retórica.
00:12–00:22 — Mostra um suporte de celular e menciona verificações para
impressão.
00:22–00:28 — Apresenta cálculo de esforços e visualização de tensões.
00:28–00:33 — Cita preparação e envio para uma impressora Bambu.
00:33–00:40 — Convite para solicitar instruções comentando CAD.
Nenhum comentário ou mensagem foi enviado.

2. O QUE FOI CONFERIDO NO PROJETO
Original: https://github.com/earthtojake/text-to-cad
Site: https://www.texttocad.dev/

O agente escreve modelos Python com build123d/OpenCASCADE. O projeto
exporta STEP, STL, 3MF e GLB, oferece verificações de fabricação, análise
com CalculiX e fatiamento com OrcaSlicer. A integração de impressão usa
Bambu Connect ou Bambu Studio. Código MIT; custos do agente e fabricação
são separados.

Instalador publicado para macOS/Linux:

curl -fsSL https://texttocad.dev/install.sh | sh

O instalador configura uv quando necessário, o comando cad e plugins em
agentes detectados, com atualizações automáticas. Consulte o procedimento
manual em https://github.com/earthtojake/text-to-cad/blob/main/docs/install.md
antes de escolher o método. Não foi instalado nada no seu Mac.

3. PASSO A PASSO PARA UM PRIMEIRO PROTÓTIPO

1) Crie em Documentos a pasta Projetos CAD e uma subpasta Suporte celular.
Abra essa subpasta como projeto no Claude Code ou agente compatível.

2) Peça que confira o sistema, leia as instruções atuais do projeto e
instale a ferramenta. Após instalar, peça para executar cad doctor e
informar qualquer dependência ausente.

3) Meça seu celular com capa: largura, altura e espessura. Defina posição
de uso, acesso ao cabo, inclinação e espaço disponível na mesa.

4) Envie o prompt da seção seguinte, preenchendo os campos. Comece por
um acessório de mesa simples, sem função de segurança.

5) Revise a prévia: medidas, apoio, estabilidade, folgas, cantos e acesso
a botões e conector. Peça alterações mantendo o modelo paramétrico.

6) Exporte STEP para edição e STL ou 3MF para o fluxo de impressão.
Peça uma revisão das paredes, balanços, orientação e suportes.

7) Se pedir análise mecânica, informe cargas, locais de aplicação,
restrições e material. Registre as hipóteses e confira se a simulação
representa uma peça impressa, e não apenas um sólido ideal isotrópico.

8) No fatiador, selecione modelo exato da impressora, bico, material,
altura de camada e demais parâmetros. Confira tempo, material e prévia.
O envio e início de uma impressão devem ser ações explícitas depois
dessa revisão; não estão autorizados nem automatizados por este guia.

9) Faça primeiro um protótipo e verifique encaixe e estabilidade com
cuidado. Um mapa de tensões não é garantia de durabilidade: aderência
entre camadas, orientação, defeitos e temperatura alteram o resultado.

4. PROMPT ORIGINAL PARA COPIAR

Use text-to-cad para criar um suporte de mesa para celular na horizontal.
É um protótipo de baixa consequência, sem aplicação estrutural crítica.

Dados que vou fornecer:
- Dimensões do celular com capa: [LARGURA x ALTURA x ESPESSURA] mm.
- Peso: [VALOR] g.
- Inclinação desejada: [ÂNGULO OU PREFERÊNCIA].
- Material: [MATERIAL].
- Impressora e bico, se conhecidos: [MODELO E DIÂMETRO].

Não invente medidas ausentes; apresente as perguntas necessárias.
Proponha um design paramétrico com base estável, acesso ao conector,
folga para a capa e cantos arredondados.

Mostre primeiro as dimensões propostas e uma prévia. Depois da revisão,
gere o script editável e exporte STEP e STL ou 3MF.

Verifique a geometria e a adequação à impressão. Explique limitações.
Se fizer simulação de esforços, registre material, cargas, restrições e
hipóteses sobre a impressão. Não declare a peça certificada ou validada
fisicamente com base apenas na simulação.

Não conecte à impressora, não envie trabalhos nem inicie fabricação.
Prepare os arquivos para eu revisar antes de qualquer ação física.

5. COMO USAR COM NOSSOS VÍDEOS

Podemos documentar o processo em três momentos: ideia, modelo e protótipo.
Um render ou giro do objeto pode virar um trecho do vídeo no Remotion;
o editor de capas pode usar uma imagem exportada do modelo.
Essas ferramentas ainda não estão integradas automaticamente.

6. LIMITES DO MATERIAL

O Reel demonstra um fluxo possível, não um teste independente de precisão
ou segurança. Não há modelo criado, análise executada ou impressão feita
neste pacote. O ZIP contém guia e prompt, não o instalador nem os agentes.

FONTES
https://www.instagram.com/reel/DgVdd51RH_Y/
https://github.com/earthtojake/text-to-cad
https://www.texttocad.dev/
```
