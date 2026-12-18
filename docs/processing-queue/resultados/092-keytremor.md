# 092 — keytremor: inferência de teclas por sensores de movimento

Fonte: https://www.instagram.com/reel/Dg9qLXVhJI-/ . Coleta pública real em 18/12/2026: vídeo de 27,884 s, 720×1280 e áudio; streams, captura e metadados preservados.

## Conteúdo observado

O Reel apresenta **keytremor**, descrito como um projeto Python que infere digitação em MacBook a partir dos sensores de movimento internos. A prancha completa e detalhes ampliados aos 3 e 21 s mostram documentação com gráfico de vibração, teclado e comparação entre texto digitado e inferido. O cartão mostra 182 estrelas, sem validação atual. Não aparece proprietário ou URL exata legível nos quadros examinados; não foi atribuído um repositório por homonímia nem confirmada licença externa.

Os seis blocos ASR foram lidos integralmente: 0–5 s anuncia leitura de teclas pelos sensores; 5–10 s atribui padrões às vibrações do chassi (há erro textual no ASR: “chacido”); 10–15 s afirma acesso ao acelerômetro sem prompt; 15–24 s descreve treinamento e previsão por interface no navegador; 24–27 s pede comentar “sensor” para receber link. Nenhuma interação foi enviada.

## O que a documentação filmada delimita

O texto mostrado refere-se a **MacBooks Apple Silicon e macOS 26**, afirmando acesso a acelerômetro/giroscópio a 800 amostras por segundo sem aviso ou indicador. Explica que pequenas vibrações variam conforme a posição da tecla e que uma rede neural aprende esses sinais sem microfone, câmera ou keylogger. Isso é uma alegação documental, sem teste local nesta análise; a fala genérica “no macOS” não demonstra o mesmo comportamento em qualquer versão ou hardware.

O próprio texto diferencia condições: 87,9% dos caracteres recuperados quando o teclado informa o instante das teclas, 39% usando apenas sensor, primeira hipótese correta em 68% e baseline cego de 3% para 31 teclas. O quadro da demonstração mostra 74% em uma sessão particular; não equivale a taxa universal. O trecho cita BRUTUS como trabalho anterior e afirma incluir avaliação e defesas. O cartão do Reel fala em listar apps que leem sensores e bloquear espionagem vibrando o trackpad; a eficácia dessas defesas não é demonstrada no vídeo.

## Avaliação e limites

O principal interesse é uma demonstração de canal lateral e pesquisa de privacidade de sensores. O material não prova leitura arbitrária e confiável de toda digitação: depende de treinamento, hardware e disponibilidade do instante da tecla, com resultados distintos por condição. A interface e gráfico ilustram o mecanismo, mas não verificamos modelo, dataset, código, métricas ou generalização para outras pessoas e máquinas. O selo de testes na página não representa testes executados nesta coleta.

Uma avaliação posterior deve localizar a origem oficial, confirmar licença e requisitos, separar conjuntos de treino/teste e comparar condições de sensor isolado e sincronização por teclado. Qualquer validação deve usar aparelho e texto próprios e medir também os falsos positivos das defesas. Não houve instalação, acesso a sensores, captura de digitação ou execução do projeto; não foram fornecidas instruções para monitorar terceiros.

## Proveniência

Privados em `/workspace/.state/ferramentas-ia/analyses/92/`: vídeo, ffprobe, ASR Whisper small, `contato.png`, `detalhe3.png`, `detalhe21.png`, captura/rede, relatório e hashes. Pacote lido integralmente: `c876a5bbdf67eb11a687121411a9c231d3f181e29dd5df0ea624889ef366a1a4`. Coleta pública com execução autorizada fora da restrição local. Revisão independente pendente.
