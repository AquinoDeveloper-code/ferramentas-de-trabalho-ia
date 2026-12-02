# NPC Memory Lab

[Wiki inicial](../../README.md) · [Integração](INTEGRACAO.txt) · [Instruções completas](LEIA_PRIMEIRO_MACBOOK.txt)

Laboratório original de memória, relações e consequências de ações. Abra `index.html` no navegador. Não requer conta, rede, IA generativa ou instalação de dependências.

## Experimento inicial

1. Clique em **Exemplo guiado**.
2. Ari recebe uma agressão; Dara é testemunha.
3. Inspecione as memórias dos dois e compare com quem não soube do evento.
4. Avance turnos, mude de região e observe o diretor de encontros.
5. Exporte o save JSON e importe para continuar em outro momento.

O painel tenta guardar o estado no armazenamento local; navegadores podem restringir esse recurso em arquivos locais. Exportar JSON é o método portátil. Importar e Novo mundo substituem a sessão aberta.

## Núcleo independente

```js
const E = require('./engine.js');
let world = E.create(42, 20);
E.apply(world, 'attack', 'npc-0', ['npc-3']);
console.log(E.decision(world.npcs[3]));
const encounter = E.step(world);
world = E.validate(JSON.parse(JSON.stringify(world)));
```

O núcleo tem 20 NPCs, três regiões, cinco tipos de evento, traços, confiança/medo/ressentimento e até dez memórias por NPC. O diretor registra no máximo um encontro a cada três turnos e aplica espera individual de seis turnos.

## O que o game ainda precisa fazer

- Determinar testemunhas por sensores; o laboratório usa seleção manual.
- Conectar intenções a diálogo, navegação e combate.
- Vincular identidade persistente ao objeto temporário da engine.
- Confirmar resultado de encontros e gerar novos eventos.
- Adicionar autoridade de servidor se for multiplayer.

Não há combate 3D, geração de aliados, rumores ou guerras implementados. Buscar ajuda é uma intenção, não um recrutamento. Famílias e grafos sociais completos são evolução futura.

## Testes

```bash
node test-engine.cjs
```

Cobre determinismo, percepção, deduplicação de testemunhas, save/load, morte, decisões, limites, região e decaimento. A interface passou na checagem de sintaxe; teste visual interativo e integração em engines continuam pendentes.

Código original MIT. Nenhum código ou asset do mod enRAGE está incluído.
