# Roadmap

[Catálogo](README.md)

## Próxima validação

- [ ] Testar importação/exportação dos painéis em Safari e Chrome.
- [ ] Testar o Remotion em um MacBook com dependências reinstaladas.
- [ ] Integrar o NPC na engine escolhida pelo usuário.

## Editor de capas

- [ ] Seletor de templates e ajuste visual por arraste.
- [ ] Recorte automático, com licença e modelo definidos.
- [ ] Geração de imagem opcional com orçamento e backend para secrets.

## Vídeo

- [ ] Implementar o estilo azul e branco e o promocional com celular.
- [ ] Testar edição de uma gravação real.
- [ ] Implementar biblioteca própria de estilos e renderização por configuração.

## NPC Memory Lab

- [ ] Sensores e informação transmitida.
- [ ] Resolver encontros em vez de apenas registrá-los.
- [ ] Grafo social e famílias.
- [ ] Regras externas, migração de save e adaptadores de engine.

## Continuidade e serviço

- [x] Contexto público Orca em Markdown/JSON, inventário e ADRs retrospectivos.
- [ ] Confirmar caminho e leitura pelo Orca/Obsidian no Mac.
- [ ] Verificar instalação real do LaunchAgent e estado da fila local.
- [ ] Definir e implementar sincronização entre fila Cloud e Mac, se solicitada.
- [ ] Definir escopo do serviço genérico e critérios de implantação.
- [ ] Implementar aprovação posterior de relatórios do worker Mac; hoje aguardam revisão, sem publicação automática.

Veja [estado atual](docs/context/ESTADO_ATUAL.md); marcar documentação entregue não comprova instalação de serviços.

## Esteira auditável

- [x] Registro privado, hashes, afirmações, revisão e exportação condicionada.
- [x] Contratos dos seis papéis e política JSON.
- [ ] Publicador Git idempotente integrado ao registro.
- [ ] Sincronizador Obsidian com recibo do SHA local e conflitos preservados.
- [ ] Orquestrador dos seis papéis e revisão semântica independente.

## Auditoria e entrega

- [x] Diário Markdown sanitizado e manifesto com guarda de histórico.
- [x] Preparar sincronizador Mac com preservação, hashes e recibo; não instalado remotamente.
- [x] Identificar PagguroHub e preparar referências de entrega.
- [ ] Conexão autenticada e contrato de importação do Hub confirmados.
- [ ] Execução e recibo local no destino de auditoria do Mac.
