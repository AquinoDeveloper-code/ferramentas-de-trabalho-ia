// Hub clínicas: mensagens que chegam depois do expediente e o agente de atendimento ligado à agenda.
// Peças: carrossel de feed (série 'clinica' em carrossel.jsx) e Reel (cenas `cenaNoite` e `cenaChat` em cinetico.jsx).
// Nomes, horários e conversas são fictícios e levam o selo "Exemplo ilustrativo". Sem números de resultado.
// O ícone de mensagem é genérico (desenho próprio), sem marca de aplicativo.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ease, pop, marcar} from '../marketing/comum';
import {C, T, B} from './comum';

const caps = {fontFamily: B, fontWeight: 600, letterSpacing: 5, textTransform: 'uppercase'};
const Selo = ({children = 'Exemplo ilustrativo', style}) => <span style={{...caps, letterSpacing: 3, fontSize: 20, color: C.cinza, border: `2px solid ${C.borda}`, borderRadius: 100, padding: '8px 18px', whiteSpace: 'nowrap', ...style}}>{children}</span>;

const Icone = ({size = 64}) => (
  <div style={{width: size, height: size, borderRadius: size * .28, background: '#2A2F38', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>
    <svg width={size * .58} height={size * .58} viewBox="0 0 24 24" fill="none" stroke={C.claro} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12.5h5" /></svg>
  </div>
);

const NOTIFS = [
  {nome: 'Camila', hora: '19:42', texto: 'Boa noite! Vocês têm horário para avaliação nesta semana?'},
  {nome: 'Renata', hora: '20:15', texto: 'Oi! Vocês atendem aos sábados?'},
  {nome: 'Camila', hora: '20:58', texto: 'Consegue me passar os horários?'},
  {nome: 'Camila', hora: '21:40', texto: 'Tudo bem, vou procurar outro lugar. Obrigada!', destaque: true},
];

const Notif = ({n}) => (
  <div style={{display: 'flex', gap: 20, alignItems: 'flex-start', padding: '22px 24px', borderRadius: 30, background: n.destaque ? `${C.lar}2E` : 'rgba(255,255,255,.09)', border: `2px solid ${n.destaque ? C.lar : 'rgba(255,255,255,.12)'}`}}>
    <Icone />
    <div style={{flex: 1}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><b style={{fontSize: 30, fontWeight: 600}}>{n.nome}</b><span style={{fontSize: 24, color: C.cinza}}>{n.hora}</span></div>
      <div style={{fontSize: 30, lineHeight: 1.3, color: n.destaque ? C.papel : C.suave, marginTop: 4}}>{n.texto}</div>
    </div>
  </div>
);

// Corpo de celular com 820 px de largura; `zoom` reduz para o carrossel.
const Celular = ({altura = 1100, zoom = 1, aberto = false, children}) => (
  <div style={{zoom, width: 820, height: altura, boxSizing: 'border-box', borderRadius: aberto ? '76px 76px 0 0' : 76, border: '6px solid #3A3F48', borderBottomWidth: aberto ? 0 : 6, background: 'linear-gradient(180deg, #1A1F2B, #0E1014)', overflow: 'hidden', position: 'relative', boxShadow: '0 30px 90px rgba(0,0,0,.55)', color: C.papel, fontFamily: B}}>
    <div style={{position: 'absolute', left: '50%', top: 20, width: 170, height: 32, marginLeft: -85, borderRadius: 20, background: '#000'}} />
    {children}
  </div>
);

// Tela de bloqueio: as notificações entram nos quadros de `tempos`; sem `tempos`, aparecem todas.
const Bloqueio = ({f = 999, tempos}) => {
  const n = tempos ? tempos.filter((t) => f >= t).length : NOTIFS.length;
  return (
    <div style={{padding: '78px 36px 0', textAlign: 'center'}}>
      <div style={{fontSize: 30, color: C.suave, fontWeight: 500}}>Terça-feira</div>
      <div style={{fontFamily: T, fontWeight: 500, fontSize: 150, lineHeight: 1, letterSpacing: -5, marginTop: 6}}>{n ? NOTIFS[n - 1].hora : '19:41'}</div>
      <div style={{marginTop: 32, display: 'flex', flexDirection: 'column', gap: 16, textAlign: 'left'}}>
        {NOTIFS.map((x, i) => { const p = tempos ? pop(f, tempos[i]) : 1; return <div key={i} style={{opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 50}px) scale(${.86 + .14 * p})`}}><Notif n={x} /></div>; })}
      </div>
    </div>
  );
};

const Bolha = ({agente, hora, children, p = 1}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: agente ? 'flex-end' : 'flex-start', opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 40}px) scale(${.9 + .1 * p})`, transformOrigin: agente ? '100% 100%' : '0 100%'}}>
    <div style={{maxWidth: '80%', padding: '22px 28px', borderRadius: agente ? '30px 30px 8px 30px' : '30px 30px 30px 8px', background: agente ? C.lar : '#2A2F38', color: agente ? C.bg : C.papel, fontSize: 31, lineHeight: 1.3, fontWeight: agente ? 600 : 400}}>{children}</div>
    <div style={{fontSize: 22, color: C.cinza, marginTop: 8}}>{agente ? 'Agente · ' : ''}{hora}</div>
  </div>
);
const MSGS = [
  {hora: '19:42', texto: NOTIFS[0].texto},
  {agente: true, hora: '19:42', texto: 'Boa noite, Camila! Sou a assistente virtual da clínica. Tenho quinta às 14h ou sexta às 9h. Qual prefere?'},
  {hora: '19:43', texto: 'Quinta às 14h!'},
  {agente: true, hora: '19:43', texto: 'Marcado: quinta, 14h. Envio um lembrete na véspera.'},
];
const Marcado = ({p = 1}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, background: C.papel, color: '#16181D', borderRadius: 28, padding: '24px 28px', transform: `scale(${p})`}}>
    <span style={{flex: 'none', width: 64, height: 64, borderRadius: 18, background: C.lar, color: C.bg, fontSize: 44, fontWeight: 700, lineHeight: '64px', textAlign: 'center'}}>✓</span>
    <div><div style={{...caps, fontSize: 20, letterSpacing: 3, color: C.escuro}}>Na agenda da clínica</div><div style={{fontFamily: T, fontWeight: 700, fontSize: 38, letterSpacing: -1, marginTop: 4}}>Quinta, 14h · Camila</div></div>
  </div>
);

/* Cenas do Reel (entram como batidas `cena` em cinetico.jsx) */
const Chamada = ({f, a, b}) => (
  <div style={{position: 'absolute', top: 196, left: 0, right: 0, textAlign: 'center', fontFamily: T, fontWeight: 700, fontSize: 68, lineHeight: 1.08, letterSpacing: -2.2, opacity: ease(f, 0, 10), transform: `translateY(${(1 - ease(f, 0, 10)) * 30}px)`}}>{a}<span style={{display: 'block', color: C.lar}}>{b}</span></div>
);
const TEMPOS = [14, 58, 102, 146];
export const cenaNoite = (f) => {
  const treme = f >= 146 && f < 170 ? Math.sin(f * 2.2) * (170 - f) / 3 : 0;
  return (
    <AbsoluteFill style={{color: C.papel, fontFamily: B, alignItems: 'center'}}>
      <Chamada f={f} a="A clínica fechou." b="As mensagens, não." />
      <div style={{position: 'absolute', top: 390, transform: `translateX(${treme}px) translateY(${(1 - ease(f, 0, 14)) * 80}px)`}}><Celular altura={1090}><Bloqueio f={f} tempos={TEMPOS} /></Celular></div>
      <div style={{position: 'absolute', top: 1506}}><Selo /></div>
    </AbsoluteFill>
  );
};
const T_MSG = [6, 48, 96, 126];
export const cenaChat = (f) => (
  <AbsoluteFill style={{color: C.papel, fontFamily: B, alignItems: 'center'}}>
    <Chamada f={f} a="Agora com um agente" b="de atendimento." />
    <div style={{position: 'absolute', top: 390, transform: `translateY(${(1 - ease(f, 0, 14)) * 80}px)`}}>
      <Celular altura={1090}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '72px 36px 22px', borderBottom: '2px solid rgba(255,255,255,.1)'}}><Icone size={60} /><div><b style={{fontSize: 30, fontWeight: 600}}>Camila</b><div style={{fontSize: 22, color: C.cinza}}>Terça-feira, depois do expediente</div></div></div>
        <div style={{padding: '26px 32px 0', display: 'flex', flexDirection: 'column', gap: 16}}>
          {MSGS.map((m, i) => f >= T_MSG[i] - (m.agente ? 22 : 0) && (
            m.agente && f < T_MSG[i]
              ? <div key={i} style={{alignSelf: 'flex-end', display: 'flex', gap: 10, padding: '26px 30px', borderRadius: 30, background: `${C.lar}55`}}>{[0, 1, 2].map((k) => <i key={k} style={{width: 16, height: 16, borderRadius: 16, background: C.papel, opacity: .4 + .6 * Math.abs(Math.sin((f + k * 5) / 5))}} />)}</div>
              : <Bolha key={i} agente={m.agente} hora={m.hora} p={pop(f, T_MSG[i])}>{m.texto}</Bolha>
          ))}
          {f >= 156 && <div style={{marginTop: 6}}><Marcado p={pop(f, 156)} /></div>}
        </div>
      </Celular>
    </div>
    <div style={{position: 'absolute', top: 1506}}><Selo /></div>
  </AbsoluteFill>
);

/* Slides do carrossel (o último, com a chamada, é montado em carrossel.jsx) */
const Slide = ({rotulo, titulo, texto, size = 76, selo, children}) => (
  <>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span style={{...caps, fontSize: 26, color: C.claro}}>{rotulo}</span>{selo && <Selo>{selo === true ? undefined : selo}</Selo>}</div>
    <div style={{fontFamily: T, fontWeight: 700, fontSize: size, lineHeight: 1.06, letterSpacing: -size * .032, marginTop: 24}}>{marcar(titulo, C.lar)}</div>
    {texto && <div style={{fontSize: 36, lineHeight: 1.4, color: C.suave, marginTop: 26}}>{texto}</div>}
    {children && <div style={{marginTop: 44}}>{children}</div>}
  </>
);
const cartao = {background: C.card, border: `2px solid ${C.borda}`, borderRadius: 28, padding: '32px 34px'};
const Coluna = ({titulo, itens, forte}) => (
  <div style={{flex: 1, borderRadius: 28, padding: '30px 30px 32px', background: forte ? C.papel : C.card, color: forte ? '#16181D' : C.papel, border: `2px solid ${forte ? C.papel : C.lar}`}}>
    <div style={{...caps, fontSize: 22, letterSpacing: 3, color: forte ? C.escuro : C.claro}}>{titulo}</div>
    {itens.map((x) => <div key={x} style={{fontSize: 32, fontWeight: 600, lineHeight: 1.25, marginTop: 22}}>{x}</div>)}
  </div>
);

export const slidesClinica = [
  () => (
    <div style={{alignSelf: 'stretch', height: '100%', display: 'flex', flexDirection: 'column'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span style={{...caps, fontSize: 26, color: C.claro}}>Clínicas · atendimento</span><Selo /></div>
      <div style={{fontFamily: T, fontWeight: 700, fontSize: 92, lineHeight: 1.04, letterSpacing: -3, marginTop: 24}}>A clínica fechou. <span style={{color: C.lar, display: 'block'}}>As mensagens, não.</span></div>
      <div style={{flex: 1, marginTop: 30, display: "flex", justifyContent: "center", overflow: "hidden", marginBottom: -34}}><Celular altura={1000} zoom={.8} aberto><Bloqueio /></Celular></div>
    </div>
  ),
  () => (
    <Slide rotulo="O problema" titulo="Quem escreve à noite *quer resolver à noite.*" texto="Muita gente só consegue pesquisar depois do trabalho. Se a resposta chega só na manhã seguinte, a conversa já esfriou." >
      <div style={cartao}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{textAlign: 'center'}}><div style={{fontFamily: T, fontWeight: 700, fontSize: 56, letterSpacing: -2}}>19:42</div><div style={{fontSize: 24, color: C.suave}}>a mensagem chega</div></div>
          <div style={{flex: 1, borderTop: `4px dashed ${C.lar}`, position: 'relative', top: -16}} />
          <div style={{textAlign: 'center'}}><div style={{fontFamily: T, fontWeight: 700, fontSize: 56, letterSpacing: -2, color: C.cinza}}>8:05</div><div style={{fontSize: 24, color: C.suave}}>a clínica responde</div></div>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24}}><span style={{fontSize: 28, fontWeight: 600, color: C.claro}}>Uma noite inteira sem resposta.</span><Selo /></div>
      </div>
    </Slide>
  ),
  () => (
    <Slide rotulo="O custo" titulo="Paciente que desiste *não avisa.*" texto="Não reclama e não cancela: só para de responder. Por isso essa perda não aparece em relatório nenhum.">
      <div style={{background: C.papel, color: '#16181D', borderRadius: 28, padding: '34px 38px'}}>
        <div style={{...caps, fontSize: 21, letterSpacing: 3, color: C.escuro}}>Faça a conta na sua clínica</div>
        <div style={{fontSize: 34, fontWeight: 600, lineHeight: 1.3, marginTop: 20}}>Quantas mensagens chegaram fora do horário na última semana?</div>
        <div style={{fontSize: 34, fontWeight: 600, lineHeight: 1.3, marginTop: 18, color: C.escuro}}>Quantas viraram consulta?</div>
      </div>
    </Slide>
  ),
  () => (
    <Slide rotulo="A virada" selo titulo="E se alguém respondesse *na hora?*" texto="Um agente de IA de atendimento, ligado à agenda da clínica, responde enquanto a recepção está fechada.">
      <div style={{...cartao, display: 'flex', flexDirection: 'column', gap: 14}}>{MSGS.slice(0, 2).map((m, i) => <Bolha key={i} agente={m.agente} hora={m.hora}>{m.texto}</Bolha>)}</div>
    </Slide>
  ),
  () => (
    <Slide rotulo="O que ele faz · 1" titulo="Tira as *dúvidas de sempre.*" texto="Com as respostas que a clínica aprovou. O que ele não sabe, não inventa: anota e passa para a equipe.">
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 16}}>
        {['Horário de atendimento', 'Endereço', 'Como chegar', 'Convênios', 'Formas de pagamento', 'Documentos'].map((x) => <span key={x} style={{border: `2px solid ${C.borda}`, background: C.card, borderRadius: 100, padding: '20px 32px', fontSize: 32, fontWeight: 600}}>{x}</span>)}
      </div>
    </Slide>
  ),
  () => (
    <Slide rotulo="O que ele faz · 2" selo="Dados ilustrativos" titulo="Marca o horário *na agenda.*" texto="Consulta os horários livres, confirma com o paciente e registra. De manhã, a recepção encontra a consulta marcada.">
      <div style={cartao}>
        <div style={{...caps, fontSize: 21, letterSpacing: 3, color: C.cinza}}>Quinta-feira</div>
        {[['13h', 'Ocupado', 0], ['14h', 'Camila · avaliação', 1], ['15h', 'Livre', 2]].map(([h, x, k]) => (
          <div key={h} style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 16}}>
            <span style={{width: 70, fontFamily: T, fontWeight: 700, fontSize: 32, color: C.suave}}>{h}</span>
            <div style={{flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: 18, padding: '18px 24px', fontSize: 30, fontWeight: 600, background: k === 1 ? C.lar : k === 0 ? '#2A2F38' : 'transparent', color: k === 1 ? C.bg : k === 0 ? C.cinza : C.suave, border: k === 2 ? `2px dashed ${C.borda}` : '2px solid transparent'}}><span>{x}</span>{k === 1 && <span style={{fontSize: 24}}>marcado às 19:43</span>}</div>
          </div>
        ))}
      </div>
      <div style={{fontSize: 28, color: C.suave, marginTop: 22}}>Na Agenda Pagguro ou no calendário que a clínica já usa.</div>
    </Slide>
  ),
  () => (
    <Slide rotulo="O limite" titulo="O que continua *com a equipe.*" size={72}>
      <div style={{display: 'flex', gap: 20}}>
        <Coluna titulo="Agente" itens={['Dúvidas frequentes', 'Horários livres', 'Marcar e remarcar', 'Lembrete da consulta']} />
        <Coluna forte titulo="Equipe" itens={['Avaliação e indicação', 'Plano e orçamento', 'Casos urgentes', 'Acolhimento']} />
      </div>
      <div style={{fontSize: 31, lineHeight: 1.4, color: C.suave, marginTop: 30}}>O agente se apresenta como assistente virtual e não fala de diagnóstico nem de resultado.</div>
    </Slide>
  ),
  () => (
    <Slide rotulo="Para começar bem" titulo="Três combinados *antes de ligar.*" size={72}>
      {['Liste as dúvidas que mais se repetem.', 'Defina o que o agente pode responder e marcar.', 'Acompanhe as conversas nas primeiras semanas.'].map((x, i) => (
        <div key={x} style={{...cartao, display: 'flex', alignItems: 'center', gap: 26, marginTop: i ? 18 : 0, padding: '26px 30px'}}>
          <span style={{fontFamily: T, fontWeight: 700, fontSize: 76, lineHeight: 1, color: C.lar, width: 56}}>{i + 1}</span><span style={{fontSize: 36, fontWeight: 600, lineHeight: 1.25}}>{x}</span>
        </div>
      ))}
    </Slide>
  ),
];
export const FechoClinica = ({children}) => (
  <Slide rotulo="Próximo passo" titulo="Quer ver onde a sua clínica *perde conversa?*" texto="Conte como é o atendimento hoje. A gente mostra por onde um agente e uma agenda organizada podem começar.">{children}</Slide>
);
