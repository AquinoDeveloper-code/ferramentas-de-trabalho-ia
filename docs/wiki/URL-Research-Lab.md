# URL Research Lab

[Wiki inicial](Inicio.md) · [Manual e comandos](../../tools/url-research-lab/README.md)

O fluxo de análise de referências agora tem uma implementação executável. Recebe URL ou mídia local, reúne evidências, pesquisa READMEs GitHub encontrados no texto e gera um pacote. IA e transcrição são opcionais.

## Fluxo de uso

1. Instale os requisitos do manual no Mac.
2. Execute `lab.py run` com URL ou `--media`.
3. Para interpretação e passo a passo, configure a chave e adicione `--ai`.
4. Revise observações, fontes, transcrição e propostas separadamente.
5. Abra o ZIP local ou use `lab.py publish` para criar uma branch e PR no repositório escolhido.

## O que significa cada estado

- Código de saída 0: etapas solicitadas concluídas; não certifica a veracidade das fontes.
- Código 2: pacote parcial preservado, com falhas documentadas.
- Código 1: erro de configuração, pasta existente ou publicação interrompida.

O relatório não declara ter assistido a um vídeo a partir apenas da página. Sem IA não há descrição visual automática. Sem transcrição não há transcrição presumida. Instalação, teste e integração de ferramentas citadas continuam sendo trabalhos separados.

A pesquisa automática se limita a READMEs de URLs GitHub presentes no texto. Não há busca geral na web ou OCR dedicado. Acrescente referências oficiais explicitamente quando necessário. O comando de publicação abre PR e mantém documentação dentro do Git; não atualiza a Wiki nativa nem mescla alterações sozinho.
