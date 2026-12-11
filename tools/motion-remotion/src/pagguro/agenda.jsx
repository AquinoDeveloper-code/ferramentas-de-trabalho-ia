// Anúncio da "Agenda Pagguro", produto genérico de agenda e gestão de horários da Pagguro Tech.
// Estrutura de um Story de produto (guia 19: só o esqueleto): marca → título → tela do produto → selo → chamada.
// A tela é ilustrativa e leva o selo na arte. Integrações aparecem só pelo nome, com ícones genéricos (sem logos de terceiros).
// formato 'story' = 1080×1920 com o rodapé livre para o sticker de link; 'feed' = 1080×1350 (renderizar com --height=1350).
// Com a prop `a` (quadro atual) a mesma arte vira vídeo: a agenda se preenche, sincroniza e ganha o link do Meet.
import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import {C, T, B, Logo} from './comum';

const k = (a, t, d = 16) => a == null ? 1 : interpolate(a, [t, t + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const ent = (a, t, dy = 36) => ({opacity: k(a, t), transform: `translateY(${(1 - k(a, t)) * dy}px)`});
const pulso = (a, t) => a == null || a < t ? 1 : 1 + .045 * Math.max(0, Math.sin((a - t) / 60 * Math.PI * 2)) ** 6;
const caps = {fontFamily: B, fontWeight: 600, letterSpacing: 5, textTransform: 'uppercase'};

// Ícones genéricos, desenhados aqui.
const Calendario = ({s = 34, cor = 'currentColor'}) => (
  <svg width={s} height={s} viewBox="0 0 34 34" fill="none" stroke={cor} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="26" height="23" rx="5" /><path d="M4 14h26M11 4v6M23 4v6" /></svg>
);
const Camera = ({s = 34, cor = 'currentColor'}) => (
  <svg width={s} height={s} viewBox="0 0 34 34" fill="none" stroke={cor} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="9" width="19" height="16" rx="4" /><path d="M22 15l9-5v14l-9-5z" /></svg>
);
const Visto = ({s = 22, cor = C.bg, fundo = C.lar}) => (
  <svg width={s} height={s} viewBox="0 0 22 22"><circle cx="11" cy="11" r="11" fill={fundo} /><path d="M6 11.5l3.4 3.4L16 8" fill="none" stroke={cor} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const HORAS = ['09:00', '10:00', '11:00', '14:00', '15:00'];
const COLUNAS = ['Profissional A', 'Profissional B'];
// [coluna, linha, título, tem Meet]
const EVENTOS = [[0, 0, 'Reunião de alinhamento', true], [1, 1, 'Apresentação', true], [0, 2, 'Atendimento', false], [1, 3, 'Atendimento', false], [0, 3, 'Retorno', false], [1, 4, 'Reunião de equipe', false, 'Equipe demonstrativa']];
const INTEGRA = [['Apple Calendar', Calendario], ['Google Calendar', Calendario], ['Google Meet', Camera]];
// Tempos do vídeo (quadros a 30 fps).
const T_CARTAO = 62, T_EVENTOS = 96, PASSO = 26, T_SINC = 270, T_MEET = 372, T_CTA = 436;

const Tela = ({a, rh}) => {
  const aviso = a == null ? 0 : k(a, T_MEET + 6, 14) * (1 - k(a, T_CTA - 16, 12));
  return (
    <div style={{position: 'relative', border: `3px solid ${C.lar}`, borderRadius: 30, background: C.card, padding: '20px 22px 22px', boxShadow: `0 0 70px ${C.lar}22`, ...ent(a, T_CARTAO, 70)}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 54, marginBottom: 12}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: T, fontWeight: 700, fontSize: 32, color: C.papel}}><Calendario s={34} cor={C.lar} />Agenda da semana</div>
        <div style={{display: 'flex', gap: 8}}>{['Dia', 'Semana', 'Equipe'].map((x, i) => <span key={x} style={{fontSize: 21, fontWeight: 600, padding: '7px 15px', borderRadius: 100, background: i === 2 ? C.lar : 'transparent', color: i === 2 ? C.bg : C.cinza, border: `2px solid ${i === 2 ? C.lar : C.borda}`}}>{x}</span>)}</div>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: '96px 1fr 1fr', columnGap: 12}}>
        <span />
        {COLUNAS.map((c) => <div key={c} style={{fontSize: 23, fontWeight: 600, color: C.suave, paddingBottom: 10, textAlign: 'center'}}>{c}</div>)}
        {HORAS.map((h, l) => (
          <React.Fragment key={h}>
            <div style={{height: rh, fontSize: 23, color: C.cinza, fontWeight: 600, paddingTop: 8, borderTop: `2px solid ${C.borda}`, boxSizing: 'border-box'}}>{h}</div>
            {COLUNAS.map((_, c) => {
              const i = EVENTOS.findIndex((e) => e[0] === c && e[1] === l), e = EVENTOS[i];
              const p = e ? k(a, T_EVENTOS + i * PASSO, 14) : 0;
              const sinc = e ? k(a, T_SINC + 20 + i * 10, 10) : 0;
              const meet = e && e[3] ? k(a, T_MEET + (i ? 14 : 0), 14) : 0;
              return (
                <div key={c} style={{height: rh, borderTop: `2px solid ${C.borda}`, boxSizing: 'border-box', padding: '6px 0', position: 'relative'}}>
                  <div style={{position: 'absolute', inset: '6px 0', borderRadius: 14, border: `2px dashed ${C.borda}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 21, fontWeight: 500, color: C.cinza, opacity: 1 - p}}>Disponível</div>
                  {e && (
                    <div style={{position: 'absolute', inset: '6px 0', borderRadius: 14, background: e[3] ? C.lar : '#2A2F38', color: e[3] ? C.bg : C.papel, borderLeft: e[3] ? 'none' : `6px solid ${C.lar}`, padding: '0 14px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: p, transform: `scale(${.86 + .14 * p})`}}>
                      <div style={{fontWeight: 600, fontSize: 23, lineHeight: 1.15, whiteSpace: 'nowrap'}}>{e[2]}</div>
                      <div style={{fontSize: 19, fontWeight: 500, lineHeight: 1.2, opacity: .9, display: 'flex', alignItems: 'center', gap: 8, marginTop: 3}}>
                        {e[3] ? <span style={{display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, opacity: meet, transform: `scale(${.7 + .3 * meet})`, transformOrigin: 'left center'}}><Camera s={20} />Link do Meet</span> : e[4] || 'Cliente demonstrativo'}
                      </div>
                      <span style={{position: 'absolute', right: 10, top: 9, opacity: sinc, transform: `scale(${.4 + .6 * sinc})`}}><Visto s={22} cor={e[3] ? C.lar : C.bg} fundo={e[3] ? C.bg : C.lar} /></span>
                    </div>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <div style={{position: 'absolute', right: 26, top: -30, transform: `translateY(${(1 - aviso) * 20}px)`, opacity: aviso, background: C.papel, color: '#16181D', fontWeight: 600, fontSize: 25, padding: '12px 24px', borderRadius: 100, display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap', boxShadow: '0 12px 30px #0008'}}><Camera s={26} cor={C.escuro} />Link do Google Meet criado</div>
    </div>
  );
};

export const Agenda = ({a, formato = 'story'}) => {
  const feed = formato === 'feed';
  const L = feed ? {top: 64, bottom: 64, titulo: 78, sub: 32, rh: 78, m: 64} : {top: 250, bottom: 360, titulo: 92, sub: 36, rh: 90, m: 70};
  return (
    <AbsoluteFill style={{background: C.bg, color: C.papel, fontFamily: B}}>
      <svg width="1080" height="1920" style={{position: 'absolute'}}>
        <circle cx={940} cy={feed ? 120 : 300} r={460} fill="none" stroke={C.lar} strokeOpacity=".16" strokeWidth="2" />
        <circle cx={90} cy={feed ? 1280 : 1560} r={520} fill="none" stroke="#fff" strokeOpacity=".06" strokeWidth="2" />
      </svg>
      <div style={{position: 'absolute', left: L.m, right: L.m, top: L.top, height: (feed ? 1350 : 1920) - L.top - L.bottom, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
        <div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...ent(a, 4, 20)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Logo size={66} /><div style={{fontFamily: T, fontWeight: 700, fontSize: 42, letterSpacing: -1.2, lineHeight: 1}}>pagguro<span style={{fontWeight: 500}}>tech</span></div></div>
            <div style={{...caps, fontSize: 23, color: C.claro}}>Agenda Pagguro</div>
          </div>
          <div style={{height: 2, background: C.lar, opacity: .7, marginTop: 22, transformOrigin: 'left', transform: `scaleX(${k(a, 10, 26)})`}} />
          <div style={{fontFamily: T, fontWeight: 700, fontSize: L.titulo, lineHeight: 1.04, letterSpacing: -L.titulo * .03, marginTop: feed ? 30 : 40}}>
            <div style={ent(a, 18)}>Agenda simples,</div>
            <div style={{color: C.lar, ...ent(a, 26)}}>time organizado.</div>
          </div>
          <div style={{fontSize: L.sub, lineHeight: 1.35, color: C.suave, marginTop: feed ? 16 : 22, ...ent(a, 40)}}>Horários e equipe em um só lugar, em sincronia com os calendários que você já usa.</div>
        </div>
        <div>
          <Tela a={a} rh={L.rh} />
          <div style={{...caps, letterSpacing: 3, fontSize: 19, color: C.cinza, textAlign: 'center', marginTop: 16, opacity: k(a, T_CARTAO + 14)}}>Visualização demonstrativa · dados ilustrativos</div>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', gap: 12}}>
          {INTEGRA.map(([nome, Icone], i) => {
            const on = k(a, T_SINC + i * 22, 14);
            return (
              <div key={nome} style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, height: feed ? 66 : 74, borderRadius: 100, border: `2px solid ${on > .5 ? C.lar : C.borda}`, background: C.card, fontSize: 25, fontWeight: 600, whiteSpace: 'nowrap', ...ent(a, T_CARTAO + 20 + i * 6, 20)}}>
                <span style={{color: on > .5 ? C.lar : C.cinza, display: 'flex'}}><Icone s={28} /></span>{nome}
                <span style={{width: 22 * on, opacity: on, display: 'flex', overflow: 'hidden'}}><Visto s={22} /></span>
              </div>
            );
          })}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: k(a, T_CTA), transform: `translateY(${(1 - k(a, T_CTA)) * 30}px)`}}>
          <div style={{background: C.lar, color: C.bg, fontFamily: T, fontWeight: 700, fontSize: 36, letterSpacing: -.5, padding: feed ? '22px 34px' : '26px 36px', borderRadius: 100, whiteSpace: 'nowrap', transformOrigin: 'left center', transform: `scale(${pulso(a, T_CTA + 20)})`}}>Diagnóstico Parcial gratuito ›</div>
          <div style={{textAlign: 'right', fontSize: 25, fontWeight: 500, lineHeight: 1.35, color: C.suave}}><div style={{fontWeight: 600, color: C.papel}}>pelo WhatsApp</div><div>paggurotech.github.io</div></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
