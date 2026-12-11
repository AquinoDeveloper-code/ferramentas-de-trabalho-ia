// Vídeo 1 — estilo "motion azul e branco" (guia 09): base clara alternada com azul intenso,
// uma ideia por quadro, cartões e celular. Técnicas do guia 16: mask reveal, wipe, parallax.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ci, ease, pop, mix, Mascara, Palavras, Cenas, Pilula, Celular, Grao, fonte} from './comum';

const AZUL = '#1745FF', PAPEL = '#F7F7F2', TINTA = '#151515', MX = 72;
const Selo = ({cor}) => <div style={{position: 'absolute', top: 170, left: MX, fontSize: 24, letterSpacing: 4, color: cor, opacity: .7}}>MARKETING DIGITAL · TRÁFEGO ORGÂNICO</div>;

const C0 = ({f}) => <AbsoluteFill style={{background: PAPEL, color: TINTA}}><Selo cor={TINTA} />
  <div style={{position: 'absolute', top: 520, left: MX, fontSize: 150, lineHeight: 1.02, letterSpacing: -6}}>
    <Mascara f={f} atraso={2}>Tráfego</Mascara><Mascara f={f} atraso={8}>orgânico</Mascara>
    <Mascara f={f} atraso={30} style={{fontSize: 96, color: AZUL, marginTop: 30, letterSpacing: -3}}>não é de graça.</Mascara>
  </div>
  <div style={{position: 'absolute', top: 1180, left: MX, width: mix(0, 360, ease(f, 40, 70)), height: 14, background: AZUL}} />
</AbsoluteFill>;

const C1 = ({f}) => <AbsoluteFill style={{background: AZUL, color: PAPEL}}><Selo cor={PAPEL} />
  <div style={{position: 'absolute', top: 400, left: MX, fontSize: 130, lineHeight: 1.04, letterSpacing: -5}}>
    <Mascara f={f} atraso={8}>Você paga</Mascara><Mascara f={f} atraso={14}>com:</Mascara></div>
  {['TEMPO', 'CONSTÂNCIA', 'UTILIDADE'].map((t, i) => { const p = pop(f, 30 + i * 12); return (
    <div key={t} style={{position: 'absolute', top: 800 + i * 190, left: MX, right: MX, padding: '34px 44px', borderRadius: 26, background: i === 2 ? PAPEL : 'transparent',
      color: i === 2 ? AZUL : PAPEL, border: `5px solid ${PAPEL}`, fontSize: 84, letterSpacing: -2, transform: `translateX(${(1 - p) * 900}px)`}}>{t}</div>); })}
</AbsoluteFill>;

const PORTAS = [['BUSCA', 'alguém procurou a resposta'], ['RECOMENDAÇÃO', 'a plataforma sugeriu você'], ['ENVIO', 'alguém mandou para um amigo']];
const C2 = ({f}) => <AbsoluteFill style={{background: PAPEL, color: TINTA}}><Selo cor={TINTA} />
  <div style={{position: 'absolute', top: 330, left: MX, fontSize: 100, lineHeight: 1.05, letterSpacing: -4}}>
    <Mascara f={f} atraso={8}>Ele chega por</Mascara><Mascara f={f} atraso={14} style={{color: AZUL, fontSize: 150}}>3 portas</Mascara></div>
  {PORTAS.map(([t, s], i) => { const p = ease(f, 28 + i * 10, 52 + i * 10); return (
    <div key={t} style={{position: 'absolute', top: 760 + i * 240, left: MX, right: MX, height: 200, borderRadius: 28, background: '#fff', boxShadow: '0 12px 0 #15151514',
      display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', boxSizing: 'border-box', opacity: p, transform: `translateY(${(1 - p) * 120}px)`}}>
      <div style={{width: 96, height: 96, borderRadius: 96, background: AZUL, color: PAPEL, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
      <div><div style={{fontSize: 56, letterSpacing: -2}}>{t}</div><div style={{fontSize: 32, opacity: .65, marginTop: 8}}>{s}</div></div>
    </div>); })}
</AbsoluteFill>;

const C3 = ({f}) => { const p = pop(f, 10); return <AbsoluteFill style={{background: AZUL, color: PAPEL}}><Selo cor={PAPEL} />
  {[[90, 420, .35], [820, 560, .7], [130, 900, 1.25]].map(([x, y, k], i) =>
    <div key={i} style={{position: 'absolute', left: x, top: y - f * k * .8, width: 170, height: 120, borderRadius: 22, background: '#ffffff26'}} />)}
  <Celular borda={TINTA} fundo={PAPEL} w={420} h={760} style={{position: 'absolute', left: 330, top: mix(1500, 300, p), transform: `rotate(${mix(10, -4, p)}deg)`}}>
    <div style={{position: 'absolute', top: 80, left: 28, right: 28, height: 360, borderRadius: 24, background: AZUL}} />
    {[0, 1].map((l) => <div key={l} style={{position: 'absolute', top: 476 + l * 40, left: 28, width: l ? 190 : 300, height: 20, borderRadius: 10, background: '#15151533'}} />)}
    <div style={{position: 'absolute', top: 580, left: 28, right: 28, display: 'flex', gap: 14}}>
      {['SALVAR', 'ENVIAR'].map((b, i) => <div key={b} style={{flex: 1, padding: '18px 0', textAlign: 'center', borderRadius: 40, fontSize: 22, color: i ? PAPEL : TINTA, background: i ? TINTA : 'transparent', border: `3px solid ${TINTA}`,
        transform: `scale(${1 + .08 * Math.max(0, Math.sin((f - 40 - i * 14) * .25)) * (f > 40 ? 1 : 0)})`}}>{b}</div>)}
    </div>
  </Celular>
  <div style={{position: 'absolute', top: 1130, left: MX, right: MX, fontSize: 84, lineHeight: 1.08, letterSpacing: -3}}>
    <Mascara f={f} atraso={30}>Feito para ser</Mascara><Mascara f={f} atraso={36} style={{background: PAPEL, color: AZUL, display: 'inline-block', padding: '0 18px'}}>encontrado,</Mascara><Mascara f={f} atraso={42}>não empurrado.</Mascara></div>
</AbsoluteFill>; };

const C4 = ({f}) => <AbsoluteFill style={{background: PAPEL, color: TINTA}}><Selo cor={TINTA} />
  <div style={{position: 'absolute', top: 480, left: MX, fontSize: 130, lineHeight: 1.04, letterSpacing: -5}}>
    <Mascara f={f} atraso={8}>Qual porta</Mascara><Mascara f={f} atraso={14}>traz gente</Mascara><Mascara f={f} atraso={20} style={{color: AZUL}}>pra você?</Mascara></div>
  <div style={{position: 'absolute', top: 1060, left: MX, fontSize: 40, lineHeight: 1.3, opacity: ci(f, 34, 46, 0, 1), width: 900}}>Busca, recomendação ou envio: descubra e produza mais para ela.</div>
  <div style={{position: 'absolute', top: 1300, left: MX}}><Pilula f={f} atraso={46} fundo={AZUL} cor={PAPEL}>COMENTE A SUA PORTA ↓</Pilula></div>
</AbsoluteFill>;

export const Azul = ({f}) => <AbsoluteFill style={{fontFamily: fonte}}><Cenas f={f} dur={108} cenas={[C0, C1, C2, C3, C4]} de={(i) => i % 2 ? 'esquerda' : 'baixo'} /><Grao o={.03} /></AbsoluteFill>;
