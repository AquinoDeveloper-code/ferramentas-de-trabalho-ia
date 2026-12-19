# Item 116 — Siri LLM: provedores de IA na experiência da assistente

Origem: https://www.instagram.com/reel/DhEa6DiPvqo/

## Conclusão

O Reel apresenta **Siri LLM**, do repositório **SiriLLM/siri-llm**, como projeto para usar outros provedores de modelos nas respostas e funções de imagem da assistente. A identidade está legível nos quadros e a documentação pública consultada confirma a proposta, os provedores anunciados e a licença MIT. A evidência audiovisual é uma apresentação de página e cartões de funcionalidades: não demonstra uma conversa real na Siri, uma busca com fontes nem edição efetiva de imagem.

O principal limite é de integração e confiança: a documentação descreve uma camada de intermediação de tráfego, não uma integração nativa universal da Apple. Não foi instalado ou executado qualquer componente. Esta análise permanece descritiva; não reproduz procedimentos de interceptação, configuração de certificados ou alteração de proteções.

## Cobertura da evidência

Foram examinados os onze quadros amostrados do vídeo de 32,918 segundos, a prancha, os três detalhes e todos os sete segmentos do ASR, de 0 a 31,64 segundos. A mídia possui vídeo 720 × 1280 e áudio; não foi refeita coleta ou transcrição. Quadros amostrados não cobrem cada instante. O vínculo da mídia com a origem é fornecido pelo operador e continua sujeito a revisão, conforme o pacote.

| Trecho | Conteúdo observado e limite |
| --- | --- |
| 0–6,08 s; E001/E002 | O ASR diz “Cloud” e “DeepSync”. A página legível apresenta Claude e DeepSeek; são os nomes documentados, enquanto as formas do ASR são mantidas como erros prováveis de reconhecimento. O cabeçalho mostra SiriLLM/siri-llm e o título Siri LLM. |
| 6,08–13,64 s; E003/E004 | A narração afirma que o projeto troca a inteligência padrão pelo modelo escolhido. A tela permanece na apresentação; o cartão resume substituição de respostas. Isso não demonstra substituição de todas as funções da Siri. |
| 13,64–19,48 s; E005/E006 | A fala cita GPT, Gemini e DeepSeek, sem necessidade de servidor próprio. O cartão adiciona edição de imagens e pesquisa web com cartões de fontes. Não aparecem os resultados dessas funções. |
| 19,48–29,48 s; E007–E009 | A fala promete busca e geração/edição de imagens, configuradas no celular. Os quadros mostram texto de README, sem sessão de configuração ou uso. |
| 29,48–31,64 s; E010 | Chamada para comentar “Siri” e receber link no Direct. Nenhum contato foi realizado. |

Há contadores divergentes no próprio vídeo: o cartão aparece com 515 e depois 521 estrelas, enquanto o cabeçalho da página mostra 294. Esses números não são métrica atual de adoção. O rótulo JavaScript é uma classificação exibida, sem auditoria da composição do código.

## Documentação consultada e confirmação limitada

Repositório identificado visualmente: https://github.com/SiriLLM/siri-llm . Foram lidos trechos funcionais, de compatibilidade e licença dos READMEs públicos e o arquivo LICENSE. A primeira tentativa de rede falhou no proxy local; o acesso autorizado posterior retornou **HTTP 200** para os três arquivos. A falha local não foi tratada como indisponibilidade da fonte.

A documentação anuncia Grok, Claude, GPT, Gemini, DeepSeek e provedores compatíveis com formatos OpenAI/Claude. Também descreve respostas gerais, geração de imagens, Writing Tools e Visual Intelligence, com funções independentes e retorno a Qwen quando desativadas. Isso delimita o escopo: a frase promocional sobre trocar a inteligência da Siri não comprova suporte a qualquer iPhone, idioma, região ou recurso da assistente.

O README associa busca web a provedores/formats específicos e edição de imagens a Gemini, ChatGPT e Grok. Portanto, não se deve inferir que todo modelo possui todas as capacidades. “Sem servidor” significa, na proposta documentada, dispensar servidor próprio de intermediação; não demonstra inferência local, funcionamento offline ou ausência de serviço externo e custos de API.

Os badges citam clientes de rede compatíveis, mas a própria documentação limita a validação: relata testes em dispositivos para algumas combinações e funções, enquanto informa que a execução após importação no Quantumult X, o Stash e a interface renovada do painel não receberam a mesma validação em aparelho real. São relatos dos mantenedores, não testes desta análise. Não houve auditoria do código, reprodução dos testes ou confirmação de compatibilidade no aparelho do usuário.

O arquivo LICENSE retornou o texto MIT, com copyright 2026 baby (Yu9191). O README também declara uma dependência incorporada sob Apache-2.0; o NOTICE e o conjunto de dependências não foram auditados. Licença permissiva não elimina custos de clientes ou provedores, obrigações de distribuição ou avaliação de segurança.

## Privacidade, adequação e recomendação

O valor proposto é reunir escolha de provedor, respostas com fontes e funções multimodais no uso cotidiano da assistente. Para um fluxo profissional, a decisão depende de mapear para onde vão perguntas, fotos e contexto, quem retém os dados e como as credenciais são guardadas. A passagem por uma camada adicional de intermediação amplia as relações de confiança; a evidência não permite concluir que o projeto preserva as mesmas garantias de uma integração oficial.

Ficam pendentes disponibilidade por região/idioma, versões exatas de iOS e clientes, comportamento após atualizações, cobrança por provedor, tratamento de falhas, retenção de imagens e cobertura de recursos. Não é possível recomendar implantação em aparelho de produção com base no Reel. Uma comparação de alternativas deveria priorizar integrações oficialmente suportadas e avaliar privacidade, custo e compatibilidade com o ambiente real, sem usar dados de cliente nesta fase.

**Classificação:** projeto identificado e documentação funcional consultada; funcionalidades alegadas/documentadas, não demonstradas nem testadas nesta análise. Nenhum script foi executado, nenhum certificado instalado e nenhuma credencial configurada. Não há evidência de entrega ao Mac/Obsidian ou publicação externa nesta etapa.

## Fontes e integridade

Consultas HTTP 200 em 19/12/2026; branch main é mutável e os hashes identificam as respostas guardadas, não um commit fixado:

| Fonte | SHA-256 da resposta |
| --- | --- |
| [README principal](https://raw.githubusercontent.com/SiriLLM/siri-llm/main/README.md) | `46a4f5b273dac7ecfeff875754bc0df71a0a85a173f4648833bf06003a61294b` |
| [README inglês](https://raw.githubusercontent.com/SiriLLM/siri-llm/main/README.en.md) | `feff18eb00b00ff25ee317081645f051a30223a83853333bd33b32293dfc4737` |
| [LICENSE](https://raw.githubusercontent.com/SiriLLM/siri-llm/main/LICENSE) | `b16642c8492d5d96772cf4945d9af51b2fc16857f3cb202d56c8d5f280b158ab` |

Pacote: `7bf53d2c888b94bd30a7eef7cfef949c577c6ccb650c58526b8d7bf89f173958`.

Vídeo SHA-256: `7a7d2b830fb6b0441632dbc80dbdf05e7130c30543662dd5a5981b5b58a352cc`.

Transcrição original SHA-256: `b48197f11b4eec7dd79cfb12da125ea2806f9fcbc3c0c2b40c7470a0292ee684`.

Mídia, ASR integral e respostas de fonte permanecem no acervo privado. Revisão independente antecede a conclusão do item na fila.
