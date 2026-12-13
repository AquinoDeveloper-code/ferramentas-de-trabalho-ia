# Item 18 — Três projetos para vídeo e ilustração com código

Fonte: https://www.instagram.com/reel/DgxCk7SurVB/ — @bencodezero. O vídeo público de42,68segundos foi recuperado, transcrito automaticamente em francês e amostrado visualmente durante toda a duração. Os rótulos identificam `vox-explainer-skill`, `claude-drawing-skill` e `bang-motion`. Foram consultados os READMEs públicos dos projetos abaixo; nenhum código foi instalado ou executado. Evidências privadas: mídia, HTML/observações do navegador, transcrição, contato visual, buscas de identidade e três READMEs capturados.

## Ferramentas e mecânicas

**[CK42BB/vox-explainer-skill](https://github.com/CK42BB/vox-explainer-skill).** O README corresponde à descrição do Reel: assunto → roteiro → narração → quadros → animação → música → montagem. A geração usa serviços da Atlas Cloud com chave própria; a montagem ocorre localmente com FFmpeg. Documenta Python3.10+, `requests`, FFmpeg/FFprobe com libass. A duração da voz orienta os planos; um quadro de referência ajuda na consistência visual; arquivos de estado permitem refazer etapas. O README estima US$3–8 por60segundos com preços de julho2026: é uma estimativa da fonte, não orçamento atual verificado. Seu comando de clone contém `YOURUSER`, portanto não deve ser copiado literalmente como endereço operacional.

**[cloveric/claude-drawing-skill](https://github.com/cloveric/claude-drawing-skill).** Documenta uma skill e biblioteca de pintura procedural em Python, NumPy e Pillow, com83estilos. A renderização roda em CPU, sem modelo de imagem ou chave de geração de imagens; etapas podem ser salvas, inclusive para animações de desenho. Isso não torna automaticamente gratuito ou offline o uso de Claude para escrever/orientar código: distinguir o agente da execução local da ilustração. O vídeo usa um vilarejo nevado para explicar o processo traço a traço.

**[bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion).** Documenta motion graphics gerados como um `index.html`, com reprodução no navegador e exportação opcional quadro a quadro para MP4. A exportação usa Node, Puppeteer e FFmpeg. Contempla títulos, chamadas, tipografia e explicativos; assistir ao HTML pronto não exige `npm install`. A fonte descreve planejamento de estilo antes do código e ajustes de tempo ligados à voz.

Os três READMEs declaram MIT. Os nomes e recursos correspondem ao vídeo; os proprietários não foram fornecidos como URLs no Reel, então a identificação foi feita por busca pública e correspondência documental. Não é uma confirmação de qual fork o PDF do autor distribui. Esse PDF é oferecido por comentário/seguimento e não foi obtido.

## Passo a passo próprio de aplicação

1. **Escolher uma saída.** Explicativo com voz e imagens: avaliar Vox Explainer. Ilustração sendo desenhada: Claude Drawing. Abertura, texto e movimento em navegador: Bang Motion. São opções distintas; não é obrigatório instalar as três.
2. **Preparar um piloto curto.** Definir um assunto, público, formato, roteiro de15segundos e recursos autorizados. Para fatos históricos, verificar fontes antes da geração; o Reel credita fotografias de estações à WikimediaCommons/CCBY-SA, sem fornecer aqui todos os arquivos e licenças individuais.
3. **Conferir requisitos e custos.** Ler a documentação vigente e registrar a versão. Para Vox, prever serviços externos; para Drawing, separar criação pelo agente de renderização; para Bang, prever os requisitos adicionais se precisar de MP4.
4. **Produzir uma etapa por vez.** Aprovar roteiro/voz e quadro de estilo no explicativo; aprovar desenho estático antes da animação procedural; aprovar composição e ritmo no HTML antes de exportar.
5. **Revisar o arquivo final.** Conferir texto, fatos, fontes, áudio, proporção e duração. Guardar projeto e artefatos intermediários para corrigir uma cena sem refazer tudo.

Limites: demonstrações editadas não comprovam execução integral, velocidade, qualidade ou custos. Não foram testados instalação, compatibilidadeMac, narração portuguesa ou exportações. A transcrição é automática e os quadros são amostrados. Esta entrega fornece análise e um piloto proposto, não uma instalação funcional.
