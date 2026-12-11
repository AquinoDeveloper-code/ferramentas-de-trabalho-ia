// Um short piloto por direção do guia 38 (docs/guias/38-nichos-canal-sem-rosto).
// Edite aqui os textos. *asteriscos* marcam a palavra em destaque.
// Todos os exemplos são fictícios e ilustrativos.
export const tempo = {fps: 30, total: 600, gancho: 90, batida: 105, fecho: 510};

export const nichos = [
  {
    id: 'Nicho-fila', arquivo: '01-engenharia-fila', visual: 'fila', cor: '#C3F53B',
    serie: 'ENGENHARIA DE SOFTWARE EXPLICADA',
    gancho: ['Tudo chega', 'ao mesmo', 'tempo.'], pergunta: 'Como uma fila evita a bagunça?',
    batidas: [
      'Sem fila, todo pedido disputa atenção *ao mesmo tempo*.',
      'A fila guarda cada pedido na *ordem de chegada*.',
      'Quem processa pega *um por vez*, no próprio ritmo.',
      'Veio um pico? Ele *espera na fila* em vez de sobrecarregar.',
    ],
    fecho: ['A fila não acelera.', 'Ela *organiza*.'], cta: 'SIGA PARA O PRÓXIMO CONCEITO',
  },
  {
    id: 'Nicho-interface', arquivo: '02-historia-interface', visual: 'interface', cor: '#7CC7FF',
    serie: 'HISTÓRIA DE PRODUTOS DIGITAIS',
    gancho: ['Uma tela', 'a menos.'], pergunta: 'Como uma decisão de interface muda um fluxo?',
    batidas: [
      'Um app fictício: *4 telas* até concluir o pedido.',
      'A decisão: juntar endereço e pagamento em *uma tela só*.',
      'O caminho cai de 4 para *3 passos*.',
      'Ficou melhor? Só *medir antes e depois* responde.',
    ],
    fecho: ['Toda tela é', 'uma *decisão*.'], cta: 'SALVE PARA REVER O SEU FLUXO',
  },
  {
    id: 'Nicho-retentativa', arquivo: '03-infra-retentativa', visual: 'retentativa', cor: '#FFC857',
    serie: 'INFRAESTRUTURA POR TRÁS DOS SERVIÇOS',
    gancho: ['Deu erro.', 'Tenta', 'de novo?'], pergunta: 'O que muda quando um serviço precisa retentar?',
    batidas: [
      'O pedido falhou: o serviço estava *ocupado*.',
      'Insistir na mesma hora pode *piorar a sobrecarga*.',
      'Por isso a espera cresce a cada tentativa: *1s, 2s, 4s*.',
      'E repetir o pedido não pode *duplicar o efeito*.',
    ],
    fecho: ['Retentar é', 'saber *esperar*.'], cta: 'SIGA PARA MAIS BASTIDORES',
  },
  {
    id: 'Nicho-relatorio', arquivo: '04-falhas-relatorio', visual: 'relatorio', cor: '#FF8A7A',
    serie: 'FALHAS TÉCNICAS EDUCATIVAS',
    gancho: ['O serviço', 'caiu.', 'E depois?'], pergunta: 'Como um relatório público descreve uma queda?',
    batidas: [
      'Começa pela cronologia: *o que aconteceu e quando*.',
      'Depois o impacto: *quem sentiu* e por quanto tempo.',
      'A causa vem *com evidência*, sem apontar culpados.',
      'E fecha com *ações* para não repetir.',
    ],
    fecho: ['Bom relatório', 'ensina, *não acusa*.'], cta: 'SALVE PARA O SEU PRÓXIMO INCIDENTE',
  },
  {
    id: 'Nicho-copia', arquivo: '05-ferramentas-copia', visual: 'copia', cor: '#B79CFF',
    serie: 'FERRAMENTAS ABERTAS NA PRÁTICA',
    gancho: ['Quer testar', 'sem quebrar', 'nada?'], pergunta: 'Como testar um recurso sem alterar meu projeto?',
    batidas: [
      'Testar direto no projeto *arrisca o que já funciona*.',
      'Crie uma *cópia isolada*: uma pasta de trabalho separada.',
      'Teste só ali e *anote a versão* que usou.',
      'Serviu? Leve a mudança. Não serviu? *Apague a cópia*.',
    ],
    fecho: ['Teste na cópia.', 'Decida *depois*.'], cta: 'SIGA PARA MAIS FLUXOS TESTADOS',
  },
];
