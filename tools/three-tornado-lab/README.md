# Three Tornado Lab

[Catálogo](../../README.md) · [Guia e fontes](../../docs/guias/54-threejs-animacao-claude/README.md) · [MP4 próprio de demonstração](../../examples/three-tornado-lab/demo.mp4)

Cena 3D original de vórtice com pontos, anéis, terreno e câmera fixa. Visualização artística; não simula meteorologia nem replica os assets do Reel. Usa Three.js **0.187.0**, MIT, incluído em `vendor/` com licença. Não há IA executada na ferramenta.

## Abrir no Mac

Extraia `three-tornado-lab.zip`. No Terminal, entre em `ferramentas-de-trabalho-ia/tools/three-tornado-lab` e execute:

```bash
python3 -m http.server 8766 --bind 127.0.0.1
```

Abra `http://127.0.0.1:8766`. Use **Pausar**, **Reiniciar**, controle de tempo e **Baixar PNG**. Ctrl+C encerra o servidor. Não exige conta, chave ou downloads adicionais para visualizar. Exige Python 3 para o servidor e navegador com WebGL. `file://` não é o modo suportado, por causa de módulos JavaScript.

Movimento reduzido inicia a cena pausada; você ainda pode explorá-la manualmente. O PNG contém o canvas, sem os títulos e controles HTML. A animação reinicia após seis segundos; não promete loop sem emenda. Em WebGL indisponível, a interface informa o problema e desativa controles.

## Renderizar MP4 (opcional)

Com Node/npm e FFmpeg instalados, mantenha o servidor em execução e abra outro Terminal nesta pasta:

```bash
npm install
npx playwright install chromium
npm run render
```

O script captura 144 quadros a 24 fps, codifica seis segundos em **270 × 480**, sem áudio, e informa o caminho em `output/render-<data>/demo.mp4`. A exportação é da cena, sem títulos HTML. O MP4 é uma etapa de captura + codificação; Three.js não fornece um exportador de vídeo universal só por montar a cena.

`TORNADO_URL` altera a URL local; `CHROMIUM_PATH` seleciona Chromium instalado. A captura usa renderização gráfica por software para o exemplo. O ambiente precisa permitir WebGL/software rendering e iniciar navegador. Dependências de captura são apenas de desenvolvimento; não precisa de Node para visualizar.

## Adaptar

`app.js` contém a geometria, materiais e a função temporal. `window.__tornadoLab.renderAt(segundos)` permite posicionar a cena entre 0 e 6; `setPlaying(false)` pausa. As posições usam sementes fixas. Repetibilidade foi conferida no mesmo Chromium; não se garante igualdade pixel a pixel entre GPUs/navegadores diferentes.

Os parâmetros `width` e `height` da URL configuram a resolução entre 180 e 1080, padrão 540 × 960. O script de captura fixa 270 × 480 para um piloto leve. Ajustar resolução não cria detalhes e pode aumentar tempo e memória. Edite também o formato de captura se mudar o objetivo.

Three.js organiza a cena 3D; Claude pode ajudar a escrever código, mas não faz parte do runtime. Qualidade depende de direção, composição, movimento, iluminação e revisão. Não há simulação física, narração, timeline editorial ou garantia de monetização.

## Validação desta entrega

Chromium headless com WebGL por software: dois tempos produziram quadros distintos, repetir um tempo produziu o mesmo PNG, controles e download PNG funcionaram; largura de 390 px sem overflow horizontal; nenhum erro JavaScript ou requisição externa no teste. Screenshot desktop inspecionado.

144 quadros capturados e MP4 de seis segundos codificado com FFmpeg, metadados conferidos e arquivo decodificado integralmente. O script `capture.cjs` foi executado no ambiente desta entrega com a versão de Chromium disponível. Safari/iOS e renderização em hardware real não foram testados. O MP4 de demonstração está na coleção completa; o ZIP isolado contém código e dependência vendorizada.
