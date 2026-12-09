// Carrosséis de feed 1080×1350 da Pagguro Tech, um por série: 'repetir', 'ia', 'agente' (5 slides cada) 'clinica' (9 slides) e 'pauta' (7 slides).
// Um slide por quadro; renderizar com --height=1350. Dica de conteúdo sem números: o gráfico é ilustração e leva selo.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, T, B, Logo} from './comum';
import {slidesClinica, FechoClinica} from './clinica';

const caps = {fontFamily: B, fontWeight: 600, letterSpacing: 5, textTransform: 'uppercase'};
const M = 80;
const Selo = ({children}) => <span style={{...caps, letterSpacing: 3, fontSize: 20, color: C.cinza, border: `2px solid ${C.borda}`, borderRadius: 100, padding: '8px 18px'}}>{children}</span>;

const Moldura = ({n, rotulo, TOTAL, children}) => (
  <AbsoluteFill style={{background: C.bg, color: C.papel, fontFamily: B}}>
    <svg width="1080" height="1350" style={{position: 'absolute'}}><circle cx={n % 2 ? 140 : 940} cy={n % 2 ? 1200 : 160} r={480} fill="none" stroke={C.lar} strokeOpacity=".14" strokeWidth="2" /></svg>
    <div style={{position: 'absolute', left: M, right: M, top: 70, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Logo size={58} /><div style={{fontFamily: T, fontWeight: 700, fontSize: 36, letterSpacing: -1}}>pagguro<span style={{fontWeight: 500}}>tech</span></div></div>
      <div style={{...caps, fontSize: 22, color: C.claro}}>{rotulo} · {n + 1}/{TOTAL}</div>
    </div>
    <div style={{position: 'absolute', left: M, right: M, top: 190, bottom: 150, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>{children}</div>
    <div style={{position: 'absolute', left: M, right: M, bottom: 66, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 26, color: C.suave}}>
      <span>@paggurotech</span>
      <span style={{display: 'flex', gap: 10}}>{Array.from({length: TOTAL}, (_, i) => <i key={i} style={{width: i === n ? 34 : 12, height: 12, borderRadius: 12, background: i === n ? C.lar : C.borda}} />)}</span>
      <span style={{color: n < TOTAL - 1 ? C.papel : C.suave, fontWeight: 600}}>{n < TOTAL - 1 ? 'Arraste ›' : 'Salve para usar'}</span>
    </div>
  </AbsoluteFill>
);

const Passo = ({num, titulo, texto, children}) => (
  <>
    <div style={{fontFamily: T, fontWeight: 700, fontSize: 150, lineHeight: 1, color: C.lar, letterSpacing: -5}}>{num}</div>
    <div style={{fontFamily: T, fontWeight: 700, fontSize: 76, lineHeight: 1.06, letterSpacing: -2.4, marginTop: 14}}>{titulo}</div>
    <div style={{fontSize: 36, lineHeight: 1.4, color: C.suave, marginTop: 26}}>{texto}</div>
    <div style={{marginTop: 46}}>{children}</div>
  </>
);

const barras = [.42, .5, .38, .9, .46, .55, .4];
const repetir = [
  () => (
    <>
      <div style={{...caps, fontSize: 26, color: C.claro}}>Conteúdo orgânico</div>
      <div style={{fontFamily: T, fontWeight: 700, fontSize: 118, lineHeight: 1.02, letterSpacing: -4, marginTop: 30}}>Seu melhor post merece uma <span style={{color: C.lar}}>segunda versão.</span></div>
      <div style={{fontSize: 40, lineHeight: 1.4, color: C.suave, marginTop: 40}}>Quatro passos para repetir o que funcionou, sem repetir o post.</div>
    </>
  ),
  () => (
    <Passo num="1" titulo="Ache o post acima da sua média." texto="Abra os Insights e compare cada post com a média do seu perfil, não com a dos outros.">
      <div style={{background: C.card, border: `2px solid ${C.borda}`, borderRadius: 28, padding: '30px 34px 26px', position: 'relative'}}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, height: 230, position: 'relative'}}>
          {barras.map((h, i) => <div key={i} style={{flex: 1, height: `${h * 100}%`, borderRadius: '12px 12px 0 0', background: h > .8 ? C.lar : '#3A3F48'}} />)}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: '48%', borderTop: `3px dashed ${C.suave}`}} />
          <span style={{position: 'absolute', right: 0, bottom: '50%', fontSize: 24, fontWeight: 600, color: C.suave}}>sua média</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20}}><span style={{fontSize: 26, color: C.suave}}>Últimos posts</span><Selo>Ilustração</Selo></div>
      </div>
    </Passo>
  ),
  () => (
    <Passo num="2" titulo="Escreva a mensagem em uma frase." texto="Não o tema, a mensagem: o que a pessoa entendeu ao ver o post. Se não cabe em uma frase, ainda não está claro o que funcionou.">
      <div style={{background: C.papel, color: '#16181D', borderRadius: 28, padding: '34px 38px'}}>
        <div style={{...caps, fontSize: 21, letterSpacing: 3, color: C.escuro}}>A mensagem do post</div>
        <div style={{height: 14, borderRadius: 7, background: '#16181D', opacity: .85, marginTop: 24, width: '92%'}} />
        <div style={{height: 14, borderRadius: 7, background: '#16181D', opacity: .35, marginTop: 18, width: '58%'}} />
      </div>
    </Passo>
  ),
  () => (
    <Passo num="3" titulo="Refaça mudando uma coisa só." texto="Mesma mensagem, outra versão. Mudando uma coisa por vez, dá para saber o que fez diferença.">
      <div style={{display: 'flex', gap: 18}}>
        {['Outra abertura', 'Outro exemplo', 'Outro formato'].map((x, i) => <div key={x} style={{flex: 1, textAlign: 'center', padding: '30px 10px', borderRadius: 24, fontSize: 30, fontWeight: 600, background: i === 0 ? C.lar : C.card, color: i === 0 ? C.bg : C.papel, border: `2px solid ${i === 0 ? C.lar : C.borda}`}}>{x}</div>)}
      </div>
    </Passo>
  ),
  () => (
    <>
      <Passo num="4" titulo="Compare e repita." texto="Foi acima da média de novo? Continue nessa mensagem. Repetir não garante resultado; mostra o que o seu público quer ouvir de você." />
      <div style={{background: C.card, border: `2px solid ${C.lar}`, borderRadius: 30, padding: '34px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20}}>
        <div><div style={{fontSize: 30, color: C.suave}}>Quer organizar o conteúdo da sua empresa?</div><div style={{fontFamily: T, fontWeight: 700, fontSize: 50, letterSpacing: -1.5, marginTop: 8}}>Diagnóstico Parcial <span style={{color: C.lar}}>gratuito</span></div><div style={{fontSize: 28, color: C.suave, marginTop: 8}}>pelo WhatsApp · paggurotech.github.io</div></div>
        <Logo size={130} />
      </div>
    </>
  ),
];

const Cta = ({pergunta}) => (
  <div style={{background: C.card, border: `2px solid ${C.lar}`, borderRadius: 30, padding: '34px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20}}>
    <div><div style={{fontSize: 30, color: C.suave}}>{pergunta}</div><div style={{fontFamily: T, fontWeight: 700, fontSize: 50, letterSpacing: -1.5, marginTop: 8}}>Diagnóstico Parcial <span style={{color: C.lar}}>gratuito</span></div><div style={{fontSize: 28, color: C.suave, marginTop: 8}}>pelo WhatsApp · paggurotech.github.io</div></div>
    <Logo size={130} />
  </div>
);

// Série 'ia': teste e o básico que está no controle da empresa. Sem números; a pergunta do passo 1 é exemplo e leva selo.
const ia = [
  () => (
    <>
      <div style={{...caps, fontSize: 26, color: C.claro}}>Busca com IA</div>
      <div style={{fontFamily: T, fontWeight: 700, fontSize: 108, lineHeight: 1.03, letterSpacing: -3.6, marginTop: 30}}>Seu cliente perguntou à IA. <span style={{color: C.lar, display: 'block'}}>A sua empresa apareceu?</span></div>
      <div style={{fontSize: 40, lineHeight: 1.4, color: C.suave, marginTop: 40}}>Um teste rápido e três coisas que estão no seu controle.</div>
    </>
  ),
  () => (
    <Passo num="1" titulo="Faça o teste." texto="Abra um assistente de IA e pergunte do jeito que o seu cliente perguntaria. Veja quem ele cita e o que diz de você.">
      <div style={{background: C.card, border: `2px solid ${C.borda}`, borderRadius: 28, padding: '30px 34px 26px'}}>
        <div style={{background: C.lar, color: C.bg, borderRadius: '26px 26px 6px 26px', padding: '24px 30px', fontSize: 34, fontWeight: 600, lineHeight: 1.3, marginLeft: 90}}>Qual empresa de [seu ramo] você indica em [sua cidade]?</div>
        <div style={{display: 'flex', gap: 10, marginTop: 22}}>{[0, 1, 2].map((i) => <i key={i} style={{width: 16, height: 16, borderRadius: 16, background: C.suave, opacity: .4 + i * .25}} />)}</div>
        <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 6}}><Selo>Exemplo</Selo></div>
      </div>
    </Passo>
  ),
  () => (
    <Passo num="2" titulo="Deixe os dados iguais em todo lugar." texto="Nome, endereço, telefone, horário e serviços: os mesmos no site, no perfil da empresa no buscador e nas redes.">
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        {['Site', 'Perfil no buscador', 'Redes'].map((x, i) => <React.Fragment key={x}>{i > 0 && <span style={{fontFamily: T, fontWeight: 700, fontSize: 44, color: C.lar}}>=</span>}<div style={{flex: i === 1 ? 1.5 : 1, textAlign: 'center', padding: '30px 10px', borderRadius: 24, fontSize: 30, fontWeight: 600, background: C.card, border: `2px solid ${C.borda}`}}>{x}</div></React.Fragment>)}
      </div>
    </Passo>
  ),
  () => (
    <Passo num="3" titulo="Responda perguntas no seu site." texto="Liste as dúvidas que o cliente traz e responda logo na primeira linha, em texto, não só em imagem.">
      <div style={{background: C.papel, color: '#16181D', borderRadius: 28, padding: '34px 38px'}}>
        <div style={{...caps, fontSize: 21, letterSpacing: 3, color: C.escuro}}>Pergunta do cliente</div>
        <div style={{height: 14, borderRadius: 7, background: '#16181D', opacity: .85, marginTop: 20, width: '70%'}} />
        <div style={{...caps, fontSize: 21, letterSpacing: 3, color: C.escuro, marginTop: 30}}>Resposta direta</div>
        <div style={{height: 14, borderRadius: 7, background: '#16181D', opacity: .35, marginTop: 20, width: '94%'}} />
        <div style={{height: 14, borderRadius: 7, background: '#16181D', opacity: .35, marginTop: 16, width: '52%'}} />
      </div>
    </Passo>
  ),
  () => (
    <>
      <Passo num="4" titulo="Seja citado fora do seu site." texto="Peça avaliação a clientes reais e apareça onde o seu público pesquisa. Ninguém controla a resposta da IA; isso só facilita." />
      <Cta pergunta="Quer organizar a presença digital da sua empresa?" />
    </>
  ),
];

// Série 'agente' (hub agentes de IA): o agente como funcionário novo. Sem números; os cartões são ilustração do raciocínio.
const Fichas = ({itens, ativo = 0}) => (
  <div style={{display: 'flex', gap: 18}}>
    {itens.map((x, i) => <div key={x} style={{flex: 1, textAlign: 'center', padding: '30px 10px', borderRadius: 24, fontSize: 30, fontWeight: 600, background: i === ativo ? C.lar : C.card, color: i === ativo ? C.bg : C.papel, border: `2px solid ${i === ativo ? C.lar : C.borda}`}}>{x}</div>)}
  </div>
);
const agente = [
  () => (
    <>
      <div style={{...caps, fontSize: 26, color: C.claro}}>Agentes de IA</div>
      <div style={{fontFamily: T, fontWeight: 700, fontSize: 104, lineHeight: 1.03, letterSpacing: -3.4, marginTop: 30}}>Agente de IA é funcionário novo. <span style={{color: C.lar, display: 'block'}}>Você daria todas as chaves no primeiro dia?</span></div>
      <div style={{fontSize: 40, lineHeight: 1.4, color: C.suave, marginTop: 40}}>Quatro combinados antes de ele começar.</div>
    </>
  ),
  () => (
    <Passo num="1" titulo="Dê uma função clara." texto="Uma tarefa por vez, escrita em uma frase: o que ele faz, com quais dados e até onde vai. Função vaga vira acesso demais.">
      <div style={{background: C.papel, color: '#16181D', borderRadius: 28, padding: '34px 38px'}}>
        <div style={{...caps, fontSize: 21, letterSpacing: 3, color: C.escuro}}>A função do agente</div>
        <div style={{height: 14, borderRadius: 7, background: '#16181D', opacity: .85, marginTop: 24, width: '88%'}} />
        <div style={{height: 14, borderRadius: 7, background: '#16181D', opacity: .35, marginTop: 18, width: '54%'}} />
      </div>
    </Passo>
  ),
  () => (
    <Passo num="2" titulo="Entregue só as chaves necessárias." texto="Conecte apenas as contas e os sistemas que a função usa. O que não entra na tarefa fica desligado.">
      <Fichas itens={['Agenda', 'E-mail', 'Financeiro']} />
    </Passo>
  ),
  () => (
    <Passo num="3" titulo="Faça um período de experiência." texto="No começo ele lê, organiza e sugere; quem envia, apaga ou paga é você. A autonomia aumenta conforme o trabalho se mostra certo.">
      <Fichas itens={['Lê e sugere', 'Faz com aprovação', 'Faz sozinho']} />
    </Passo>
  ),
  () => (
    <>
      <Passo num="4" titulo="Deixe alguém conferindo." texto="Combine quem olha o histórico do que o agente fez e com que frequência. Delegar a tarefa não delega a responsabilidade." />
      <Cta pergunta="Quer um agente de IA sob medida para a sua operação?" />
    </>
  ),
];

// Série 'clinica' (hub clínicas): 9 slides; os oito primeiros vêm de clinica.jsx.
const clinica = [...slidesClinica, () => <FechoClinica><Cta pergunta="Agente de atendimento e agenda sob medida." /></FechoClinica>];

// Série 'pauta' (hub clínicas): cinco pedidos prontos para um assistente de IA ajudar no conteúdo da clínica. Os campos entre colchetes são do leitor.
const PEDIDOS = [
  ['Ideias da semana', 'Sou [especialidade] em [cidade]. Liste 10 ideias de posts que respondam às dúvidas mais comuns de quem pensa em fazer [procedimento]. Sem promessa de resultado.'],
  ['Dúvida vira roteiro', 'Transforme esta dúvida de paciente em um roteiro de Reel de 30 segundos, com abertura, explicação simples e convite para agendar uma avaliação: [dúvida].'],
  ['Legenda sem exagero', 'Escreva uma legenda curta para este post: [descreva o post]. Tom acolhedor, linguagem simples, sem termos de venda e sem prometer resultado.'],
  ['Procedimento explicado', 'Explique [procedimento] para um leigo em 5 tópicos: o que é, para quem é indicado, como é a sessão, cuidados depois e quando procurar avaliação.'],
  ['Revisão final', 'Revise este texto e aponte promessa de resultado, exagero ou termo que possa confundir o paciente: [texto].'],
];
const Pedido = ({i}) => (
  <>
    <div style={{display: 'flex', alignItems: 'baseline', gap: 26}}><span style={{fontFamily: T, fontWeight: 700, fontSize: 150, lineHeight: 1, color: C.lar, letterSpacing: -5}}>{i + 1}</span><span style={{fontFamily: T, fontWeight: 700, fontSize: 70, lineHeight: 1.06, letterSpacing: -2.2}}>{PEDIDOS[i][0]}</span></div>
    <div style={{background: C.papel, color: '#16181D', borderRadius: 28, padding: '36px 40px 40px', marginTop: 40}}>
      <div style={{...caps, fontSize: 21, letterSpacing: 3, color: C.escuro}}>Copie e troque os colchetes</div>
      <div style={{fontSize: 39, lineHeight: 1.38, fontWeight: 500, marginTop: 22}}>{PEDIDOS[i][1].split(/(\[[^\]]+\])/).map((x, k) => x[0] === '[' ? <b key={k} style={{color: C.escuro, fontWeight: 600}}>{x}</b> : x)}</div>
    </div>
  </>
);
const pauta = [
  () => (
    <>
      <div style={{...caps, fontSize: 26, color: C.claro}}>Clínicas · conteúdo com IA</div>
      <div style={{fontFamily: T, fontWeight: 700, fontSize: 104, lineHeight: 1.03, letterSpacing: -3.4, marginTop: 30}}>5 pedidos para a sua clínica <span style={{color: C.lar, display: 'block'}}>nunca ficar sem pauta.</span></div>
      <div style={{fontSize: 40, lineHeight: 1.4, color: C.suave, marginTop: 40}}>Copie, troque o que está entre colchetes e use no assistente de IA que preferir.</div>
    </>
  ),
  ...PEDIDOS.map((_, i) => () => <Pedido i={i} />),
  () => (
    <>
      <div style={{...caps, fontSize: 26, color: C.claro}}>A regra</div>
      <div style={{fontFamily: T, fontWeight: 700, fontSize: 96, lineHeight: 1.04, letterSpacing: -3, marginTop: 24}}>A IA rascunha. <span style={{color: C.lar, display: 'block'}}>Quem assina é você.</span></div>
      <div style={{fontSize: 36, lineHeight: 1.4, color: C.suave, marginTop: 28, marginBottom: 44}}>Revise tudo com olhar profissional e confira as regras de publicidade do seu conselho antes de publicar.</div>
      <Cta pergunta="Quer organizar o conteúdo da sua clínica?" />
    </>
  ),
];

const SERIES = {repetir: {rotulo: 'Conteúdo', slides: repetir}, ia: {rotulo: 'Presença digital', slides: ia}, agente: {rotulo: 'Agentes de IA', slides: agente}, clinica: {rotulo: 'Clínicas', slides: clinica}, pauta: {rotulo: 'Clínicas', slides: pauta}};

// Story estático 1080×1920 do hub agentes de IA: pergunta para a figurinha de enquete. A faixa tracejada some na arte final (sticker={false} é o padrão);
// o espaço entre a pergunta e o rodapé fica vazio para a figurinha, e os 360 px de baixo ficam livres para a barra de resposta.
export const StoryAgente = ({guia = false}) => (
  <AbsoluteFill style={{background: C.bg, color: C.papel, fontFamily: B}}>
    <svg width="1080" height="1920" style={{position: 'absolute'}}><circle cx={940} cy={300} r={460} fill="none" stroke={C.lar} strokeOpacity=".16" strokeWidth="2" /><circle cx={90} cy={1560} r={520} fill="none" stroke="#fff" strokeOpacity=".06" strokeWidth="2" /></svg>
    <div style={{position: 'absolute', left: 70, right: 70, top: 250}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Logo size={66} /><div style={{fontFamily: T, fontWeight: 700, fontSize: 42, letterSpacing: -1.2, lineHeight: 1}}>pagguro<span style={{fontWeight: 500}}>tech</span></div></div>
        <div style={{...caps, fontSize: 23, color: C.claro}}>Agentes de IA</div>
      </div>
      <div style={{height: 2, background: C.lar, opacity: .7, marginTop: 26}} />
      <div style={{fontFamily: T, fontWeight: 700, fontSize: 96, lineHeight: 1.04, letterSpacing: -3, marginTop: 44}}>Você deixaria um agente de IA <span style={{color: C.lar}}>cuidar da agenda da sua empresa?</span></div>
      <div style={{fontSize: 38, lineHeight: 1.4, color: C.suave, marginTop: 30}}>Vote na enquete aqui embaixo. Dá para fazer com segurança, e a gente mostra como.</div>
    </div>
    {guia && <div style={{position: 'absolute', left: 150, right: 150, top: 1010, height: 300, border: `3px dashed ${C.borda}`, borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', ...caps, fontSize: 24, color: C.cinza}}>Figurinha de enquete</div>}
    <div style={{position: 'absolute', left: 70, right: 70, top: 1400, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 30, color: C.suave}}>
      <span>Diagnóstico Parcial <b style={{color: C.papel}}>gratuito</b></span><span style={{fontWeight: 600, color: C.papel}}>paggurotech.github.io</span>
    </div>
  </AbsoluteFill>
);
export const Carrossel = ({n, serie = 'repetir'}) => { const {rotulo, slides} = SERIES[serie], i = Math.min(n, slides.length - 1), S = slides[i]; return <Moldura n={i} rotulo={rotulo} TOTAL={slides.length}><S /></Moldura>; };
