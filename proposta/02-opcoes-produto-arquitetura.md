# 2. Opções de produto e arquitetura

[Voltar à proposta](README.md) · [Inventário](01-inventario.md)

São três definições de produto. Cada uma responde de forma diferente à pergunta "o que a pessoa faz na plataforma?".

| | A — Portal | B — Estúdio | C — Kit local para agentes |
|---|---|---|---|
| A pessoa… | lê, busca, copia prompts e usa as ferramentas no navegador | cria projetos e produz capa e vídeo com fluxo de aprovação | instala e usa tudo de dentro do Claude Code |
| Backend | Nenhum | API + banco + fila de render | Nenhum (roda na máquina) |
| Login | Não | Sim | Não |
| IA embutida | Não | Sim (Gemini, com Ollama de reserva) | Sim (o próprio agente do usuário) |
| Custo mensal | Perto de zero | Hospedagem + render + tokens | Zero |
| Primeira versão | 1 a 2 semanas | 6 a 10 semanas | 3 a 5 semanas |
| Funcionalidades cobertas | F12, F6, F10 e F1 só com prévia | Todas, com F5 como eixo | F1, F2, F3, F4, F9 |

Os prazos são estimativas minhas para uma pessoa com apoio de agente; não foram validados.

---

## Opção A — Portal de ferramentas e guias

**Definição:** um site público que substitui a navegação por pastas do GitHub. Biblioteca pesquisável, cada guia com seu prompt copiável, e as ferramentas de navegador rodando dentro do site.

**Stack**

- Astro com coleções de conteúdo (Markdown com metadados validados por schema).
- Busca estática com Pagefind.
- Editor de capas e NPC Lab embutidos como páginas (já são HTML/JS puro).
- Remotion Player para prévia do vídeo no navegador; render final continua local (`npm run render`).
- Deploy em GitHub Pages ou Cloudflare Pages pelo workflow que já existe.

**Estrutura**

```text
apps/portal/              # Astro
  src/content/guias/      # 25 arquivos .md, fonte única (substitui GUIA.txt + README.md)
  src/content/funcionalidades/  # 11 arquivos que agrupam guias como variações
  src/pages/ferramentas/  # capas, npc, motion (prévia)
packages/
  capas/                  # código do editor, desminificado
  npc-engine/             # engine.js + testes
  motion/                 # projeto Remotion + estilos
scripts/                  # check, package, gerar PDF/TXT a partir do .md
```

**Prós**

- Resolve de imediato toda a duplicação da seção 1.2 do inventário.
- Sem custo, sem credenciais, sem dados de usuário.
- Mantém a promessa atual do repo: tudo roda local.

**Contras**

- Não produz nada sozinho: vídeo continua exigindo Node e terminal.
- Sem contas, não guarda projetos nem histórico (só `localStorage` e exportar JSON).
- O pipeline de produção (F5) continua sendo texto.

---

## Opção B — Estúdio de conteúdo

**Definição:** um aplicativo web onde a pessoa abre um projeto ("vídeo da semana"), passa pelas etapas pauta → referência → roteiro → capa → vídeo → revisão, e sai com os arquivos aprovados. Os guias viram ajuda contextual de cada etapa.

**Stack**

- Front: React + Vite, como no `Dashboard/` e no `ja-paguei/`, reaproveitando os componentes Remotion no Player.
- API: FastAPI (Python), com configuração por `.env` e Pydantic `BaseSettings`.
- Banco: Postgres. Arquivos: bucket (GCS ou Azure Blob).
- Render: Remotion em job de contêiner (Cloud Run Job ou Azure Container Apps Job), disparado por fila.
- IA: Gemini 2.5 Flash no servidor para roteiro, storyboard e classificação, com Ollama local de reserva, seguindo a regra do monorepo; chave nunca vai ao navegador.
- Login: provedor pronto (Google/Entra) em vez de senha própria.

**Estrutura**

```text
apps/web/        # React + Vite: biblioteca, projetos, estúdio, capas
apps/api/        # FastAPI: projetos, etapas, aprovações, jobs
apps/render/     # worker Remotion + FFmpeg
packages/motion/ # estilos como composições parametrizadas
packages/capas/
content/         # guias em Markdown (mesma fonte única da opção A)
infra/           # Dockerfiles e deploy
```

**Prós**

- É a única opção em que alguém sem terminal consegue produzir um vídeo.
- Dá sentido ao guia 17: o pipeline com aprovação vira a espinha do produto.
- Abre caminho para recorte automático e geração de imagem, que precisam de servidor.

**Contras**

- Maior esforço e custo recorrente (render e tokens).
- Precisa seguir `docs/AGENT_PATTERNS.md` e `docs/NEW_AGENT_WORKFLOW.md` do monorepo por ter LLM embutido.
- Exige implementar os seis estilos que hoje são só especificação, senão o estúdio tem um template só.
- Licença do Remotion precisa ser checada para render em servidor e uso comercial.
- Passa a guardar dados e mídia de usuário: precisa de política de privacidade e limpeza.

---

## Opção C — Kit local para agentes

**Definição:** em vez de site, a plataforma é um pacote que se instala no Claude Code. Os guias viram skills, os prompts viram comandos, e as ferramentas ficam disponíveis por um servidor MCP local.

**Stack**

- Plugin do Claude Code com skills (uma por funcionalidade do inventário) e comandos.
- Servidor MCP local em Node com ferramentas: `renderizar_video`, `gerar_capa`, `inspecionar_ffmpeg`, `buscar_guia`.
- Painel local opcional (`npx … studio`) para prévia de capa e vídeo.
- Distribuição por marketplace de plugins ou npm.

**Estrutura**

```text
plugin/
  skills/motion/  skills/edicao/  skills/referencia/  skills/pauta/ …
  commands/
mcp-server/       # ferramentas locais
packages/motion/  packages/capas/  packages/npc-engine/
content/          # guias em Markdown, lidos pelas skills
```

**Prós**

- É como o conteúdo já foi escrito: quase todo guia termina em "peça isto ao agente".
- Sem servidor, sem custo, mídia nunca sai da máquina.
- Menor distância entre guia e execução.

**Contras**

- Público restrito a quem já usa Claude Code.
- Sem interface visual para escolher e comparar; a navegação é por conversa.
- Capas e NPC Lab ganham pouco nesse formato.

---

## Recomendação

**A agora, desenhada para virar B.** As duas compartilham a parte mais trabalhosa e menos arriscada: fonte única de conteúdo, modelo de "funcionalidade com variações" e pacotes `motion`, `capas` e `npc-engine` separados. Fazer A primeiro entrega algo navegável em duas semanas e adia a decisão de custo. B entra quando houver pelo menos três estilos de vídeo implementados, porque antes disso o estúdio não tem o que oferecer.

C pode ser somada a qualquer uma depois, como um canal a mais sobre o mesmo `content/`.

## Decisões que valem para qualquer opção

1. **Fonte única por guia.** Um Markdown com metadados; TXT, PDF e índices passam a ser gerados.
2. **Metadados mínimos do guia:** título, funcionalidade (F1 a F12), variação, data de conferência, nível de evidência (vídeo visto / só legenda), fontes, estado (implementado / especificação / análise), prompts.
3. **Monorepo** com `packages/` para as três ferramentas, saindo de `tools/`.
4. **Desminificar** o código antes de qualquer evolução, mantendo os testes do `engine.js` como rede de segurança.
5. **Estilo de vídeo como dado:** cada estilo é uma composição Remotion que recebe um JSON validado, no formato que os guias 09 a 12 já esboçam.
