# Item67 — VODKA: camada de compatibilidade documentada, execução não verificada

Fonte: https://www.instagram.com/reel/Dg4gsHEsrg3/ — @radaropensource. Analisada mídia pública real de **28,70 segundos**, 720×1280, 30 fps, com áudio/transcrição automática em português; o contêiner unido indica aproximadamente 28,78 segundos. Foram examinados contato local e **12 quadros de 0 a 27,5 segundos** pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas: API pública, README, licença e documentação de shaders de [skuza-oss/vodka](https://github.com/skuza-oss/vodka). Não foram baixados executáveis, jogos ou componentes de runtime; nenhum programa do projeto foi executado.

## O que o Reel demonstra

A narração afirma que seria possível rodar títulos de Xbox Series no Windows com uma camada de compatibilidade, launcher, geração de quadros, mods e suporte ultrawide. Os cartões destacam placas RTX 20/30 e controles de PC. A montagem mostra o README e resumos de recursos, **não gameplay, uma sessão de instalação ou um jogo sendo controlado**.

Entre 2,5 e 7,5 segundos, a página identifica o projeto como fork de `larp`, informa que o usuário fornece a cópia do título e declara não incluir arquivos originais de jogo ou SDK proprietário. Entre 10 e 15 segundos, os cartões generalizam a execução de títulos e o suporte de framegen. Depois a peça volta aos requisitos. O texto filmado restringe NVIDIA; o README atual consultado já descreve AMD experimental. Essa diferença de versão não deve ser apagada nem tratada como teste independente de novo suporte.

O nome, os textos e o conteúdo permitem confirmar a correspondência com o repositório. API e licença identificam GPLv3; o README explicita **GPL-3.0-or-later**, preservando avisos de terceiros e exigências de código-fonte correspondente às distribuições. A licença da camada não concede licença sobre jogos, assets ou SDKs.

## Arquitetura anunciada e alcance da evidência

A fonte apresenta VODKA como fork Windows x64 de uma camada de compatibilidade, com foco em renderização, estabilidade de VRAM e configuração. A documentação de shaders descreve substituições HLSL vinculadas à interface produzida pela tradução, sem liberdade para ligar recursos arbitrários. Isso indica mecanismos técnicos específicos, mas a análise não auditou sua implementação ou correção.

Compartilhar arquitetura de CPU ou usar Direct3D não torna automaticamente qualquer título de console executável em PC: serviços, formatos, comportamento de runtime, shaders e versão do programa também importam. A existência de código e README é evidência de um projeto público, não prova de que o slogan amplo esteja funcionando em uma biblioteca inteira.

O próprio texto usa repetidamente “o título”, traz dependência de um executável de jogo na versão 1.0.2.1 para determinados recursos e relata resultados em cenários concretos. Portanto, não há base nesta análise para afirmar compatibilidade universal com Xbox Series. Também não há base para declarar que o projeto é falso apenas por não o ter executado: **funcionamento, abrangência e segurança permanecem não verificados operacionalmente**.

## Requisitos e desempenho documentados

O README atual lista Windows 10/11 x64, CPU x86-64-v3 com AVX2 e GPU/driver Direct3D 12 com recursos específicos, incluindo Shader Model 6.6 e indexação de descritores. Configuração Windows com NVIDIA é a declarada como testada; AMD é experimental e Intel permanece sem verificação. A seção Linux é preview e ainda pede testes completos de gameplay. Não é uma ferramenta demonstrada para Mac.

A fonte documenta launcher visual e componentes opcionais como Agility SDK, DLSS, Streamline, FidelityFX e SDL3. A geração de quadros em séries RTX anteriores envolve um componente MFG de terceiros. Isso não deve ser confundido com garantia de suporte oficial do fabricante em toda configuração, nem com aumento da taxa de simulação do jogo.

Há benchmarks do autor, por exemplo mediana de 30,4 fps contra 25,4 fps num cenário de cidade, com RTX 3070, CPU, preset, resolução e caches explicitados. A diferença é aproximadamente 19,7%, mas é um resultado **publicado pelo projeto**, não reproduzido nesta análise. Não pode ser extrapolado para outra GPU, versão, cena ou modo de geração de quadros. Fluidez, latência e correção visual precisam ser avaliadas separadamente.

Mods nativos podem executar código e acessar arquivos, como a própria documentação avisa. Um hash igual ao publicado verifica correspondência do download, não inocuidade do programa ou confiança do autor. Nenhum binário foi baixado para testar essas propriedades.

## Plano próprio de avaliação documental e piloto autorizado

1. **Fixar escopo e versão.** Registrar repositório, release/commit, título e versão que a documentação realmente contempla. Não transformar “Xbox Series” em uma lista de jogos compatíveis sem evidência por título.
2. **Separar as licenças e origens.** Identificar camada, dependências e cópia de jogo obtida legitimamente. Não redistribuir conteúdo proprietário nem buscar meios de remover proteção. A documentação afirma que a release não inclui o jogo; essa afirmação não foi auditada arquivo por arquivo.
3. **Conferir requisitos antes de executar.** Comparar CPU, GPU, driver e sistema com a versão escolhida. Documentar recursos experimentais e ausência de suporte, em vez de tentar ajustes aleatórios numa máquina principal.
4. **Avaliar fonte e distribuição.** Ler release notes, problemas conhecidos, termos dos componentes e mudanças de configuração. Se uma futura instalação for autorizada, verificar integridade e manter ambiente, dados e saves separados. Nenhuma instalação foi realizada aqui.
5. **Definir teste mínimo verificável.** Para um título autorizado, registrar inicialização, entrada real, imagem, áudio, salvamento e recuperação, com logs e versão. Chegar a um menu não prova uma experiência completa e estável.
6. **Medir sem misturar categorias.** Separar quadros efetivamente renderizados de interpolados, cache frio de quente e desempenho médio de piores tempos. Repetir o mesmo percurso e registrar artefatos, travamentos e latência; não selecionar somente a melhor execução.
7. **Adicionar recursos um por vez.** Avaliar resolução, controles e depois opções gráficas. Mods e componentes opcionais devem ter origem e autorização próprias. Não usar um toggle de interface como prova de que o recurso funciona.
8. **Concluir por evidências.** Classificar o cenário como funcional, parcial ou não executado, citando limitações. Manter reversão, backup e registro de resultados antes de recomendar a outra pessoa.

## Estado final e limites

Uma ficha própria poderia registrar matriz de versões, requisitos e evidências, com separação entre promessa, documentação e teste. Nenhuma ferramenta nova foi construída. O relatório analisa mídia e documentação reais; não valida jogo, executável, segurança, desempenho ou geração de quadros em hardware específico. Não houve comentário/DM, download de ROM, contorno de DRM ou instalação de runtime.

Uma interrupção operacional anterior impediu a análise na primeira tentativa. A reserva foi recuperada pela CLI e esta retomada usou novo handoff, mídia completa e relatório próprio; o parcial operacional anterior não foi usado como comprovação de conteúdo. Áudio foi transcrito automaticamente e imagens amostradas; evidências e arquivos permanecem privados.
