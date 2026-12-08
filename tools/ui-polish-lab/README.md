# UI Polish Lab

[Catálogo](../../README.md) · [Guia e fontes](../../docs/guias/52-dez-ajustes-css/README.md)

Laboratório local com dez exemplos próprios de CSS, inspirado nos temas do Reel Df5pCOhmYuP. Não inclui o material privado do autor.

## Usar no Mac

1. Baixe `ui-polish-lab.zip` na release e extraia.
2. Entre em `ferramentas-de-trabalho-ia/tools/ui-polish-lab`.
3. Abra `index.html` em um navegador atual.
4. Ajuste o recuo do primeiro exemplo, alterne o tema e use **Copiar CSS** ou **Baixar snippets.css**.

Não há instalação, conta, IA ou requisições a serviços externos. Se a cópia automática não estiver disponível em arquivo local, o código é selecionado: use Copiar ou Cmd+C.

Se o navegador gerenciado bloquear arquivos locais, abra um Terminal nesta pasta e execute:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Depois abra `http://127.0.0.1:8765`. Para encerrar, use Ctrl+C no Terminal.

## Exemplos

- Raios concêntricos com ajuste de recuo e limite de zero para o raio interno.
- Borda translúcida sobre fundo colorido.
- Paleta OKLCH com fallback hexadecimal.
- Degradê com interpolação em OKLCH e fallback.
- Traço de ícone em relação visual com o peso da fonte.
- Carrossel rolável com máscara nas extremidades.
- Troca de ícone com desfoque curto e respeito a movimento reduzido.
- Superfícies mais claras em composição escura.
- Regra de `min-height: 100dvh` com fallback `100vh`.
- Mistura `multiply` em ilustração SVG própria com fundo branco.

## Aplicar ao seu projeto

Os snippets são exemplos independentes. Não substitua todo o CSS do site: aplique classes e tokens apenas aos componentes escolhidos. O controle de recuo atualiza o snippet e a exportação. Os demais exemplos têm parâmetros fixos editáveis no CSS copiado.

Para raios, a fórmula usa a distância total entre as bordas correspondentes; no exemplo é apenas padding, sem borda. Geometrias com espessuras diferentes e raios elípticos exigem cálculo por eixo/canto. OKLCH não dispensa medir contraste. Degradês variam conforme gamut e interpolação. `multiply` não gera canal alfa e muda cores claras. A máscara oculta também conteúdo e indicadores de foco nas beiradas; teste navegação no destino. A regra `dvh` é exibida como código, sem forçar a altura do cartão; barras e teclado móvel precisam de teste em aparelho real.

## Verificação desta entrega

Teste automatizado real em Chromium headless, via servidor local: dez cartões, raio ajustável/limite zero, snippet atualizado, temas, troca de ícone, movimento reduzido, imagem própria, máscara, mistura multiply, fallback de cópia, download do CSS e largura de 390 px sem overflow horizontal. Nenhuma requisição externa ou erro JavaScript no teste. Sintaxe e links conferidos.

Não foi testado Safari/iOS real nem feita auditoria completa de acessibilidade ou compatibilidade. O teste de copiar cobriu a seleção alternativa, não a área de transferência de todos os navegadores. O material pode ser aberto offline; o teste neste Chromium usou HTTP porque a política do navegador bloqueia `file://`.

## Repetir o teste de navegador (opcional)

Com Node/npm e o servidor local da seção anterior em execução:

```bash
npm install
npx playwright install chromium
npm run test:browser
```

As dependências são só para teste; abrir a ferramenta não exige Node. `UI_LAB_URL` muda a URL de teste; `CHROMIUM_PATH` permite selecionar um Chromium já instalado. A compatibilidade fora do Chromium não é verificada por esse teste.
