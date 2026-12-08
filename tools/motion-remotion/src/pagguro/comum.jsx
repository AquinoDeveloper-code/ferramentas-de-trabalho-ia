// Peças compartilhadas pelos comerciais da Pagguro Tech.
// Identidade tirada de https://paggurotech.github.io/ (cores, logo, Space Grotesk + Inter).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ci, ease, pop, Mascara, marcar} from '../marketing/comum';

export const C = {bg: '#14171C', card: '#1C2027', borda: '#3A3F48', papel: '#F6F4EE', suave: '#D9D5CA', cinza: '#9A9FA8', lar: '#F0683A', claro: '#F58A5E', escuro: '#B8431B'};
export const T = '"Space Grotesk", MotionSans, sans-serif';
export const B = 'Inter, MotionSans, sans-serif';
export const M = 84; // margem lateral

export const Fundo = ({f}) => (
  <AbsoluteFill style={{background: C.bg}}>
    <svg width="1080" height="1920" style={{position: 'absolute'}}>
      <circle cx={900 + Math.sin(f / 90) * 30} cy={260} r={520} fill="none" stroke="#ffffff" strokeOpacity=".07" strokeWidth="2" />
      <circle cx={120} cy={1640 + Math.cos(f / 110) * 30} r={600} fill="none" stroke="#ffffff" strokeOpacity=".07" strokeWidth="2" />
    </svg>
  </AbsoluteFill>
);

// Cada cena some nos últimos frames para dar lugar à próxima.
export const Cena = ({f, dur, children}) => (
  <AbsoluteFill style={{opacity: ci(f, dur - 9, dur - 1, 1, 0), transform: `translateY(${ci(f, dur - 9, dur - 1, 0, -30)}px)`, color: C.papel, fontFamily: B}}>{children}</AbsoluteFill>
);

export const Rotulo = ({f, atraso = 0, children, style}) => (
  <div style={{fontSize: 30, fontWeight: 600, letterSpacing: 6, textTransform: 'uppercase', color: C.claro, opacity: ease(f, atraso, atraso + 12), ...style}}>{children}</div>
);

export const Titulo = ({f, atraso = 0, linhas, size = 92, passo = 5, style}) => (
  <div style={{fontFamily: T, fontWeight: 700, fontSize: size, lineHeight: 1.06, letterSpacing: -size * .03, ...style}}>
    {linhas.map((l, i) => <Mascara key={i} f={f} atraso={atraso + i * passo}>{marcar(l, C.lar)}</Mascara>)}
  </div>
);

export const Texto = ({f, atraso = 0, children, size = 40, cor = C.suave, style}) => {
  const p = ease(f, atraso, atraso + 14);
  return <div style={{fontSize: size, lineHeight: 1.35, color: cor, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, ...style}}>{children}</div>;
};

export const Cartao = ({f, atraso = 0, children, style}) => {
  const p = ease(f, atraso, atraso + 16);
  return <div style={{background: C.card, border: `2px solid ${C.borda}`, borderRadius: 28, padding: 40, opacity: p, transform: `translateY(${(1 - p) * 50}px)`, position: 'relative', ...style}}>{children}</div>;
};

export const Tag = ({children, fundo = C.lar, cor = C.bg, style}) => (
  <span style={{display: 'inline-block', background: fundo, color: cor, fontSize: 22, fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', padding: '8px 16px', borderRadius: 100, ...style}}>{children}</span>
);

export const Chip = ({f, atraso = 0, children, style}) => (
  <span style={{display: 'inline-block', border: `2px solid ${C.borda}`, background: C.card, borderRadius: 100, padding: '18px 30px', fontSize: 34, fontWeight: 600, marginRight: 16, marginBottom: 16, transform: `scale(${pop(f, atraso)})`, ...style}}>{children}</span>
);

export const conta = (f, a, b, ate) => Math.round(ease(f, a, b) * ate);
export const milhar = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Logo do site (favicon.svg), sem alterações de desenho.
export const Logo = ({size = 120}) => (
  <svg width={size} height={size * 220 / 240} viewBox="0 0 240 220" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <g stroke={C.escuro} strokeWidth="5"><path d="M150 46V26" /><path d="M166 56l14-16h16" /><path d="M180 72l14-14h18" /><circle cx="150" cy="19" r="6" /><circle cx="203" cy="40" r="6" /><circle cx="219" cy="58" r="6" /></g>
    <circle cx="128" cy="104" r="64" fill={C.lar} />
    <path d="M118 104a10 10 0 0 1 20 0a20 20 0 0 1-40 0a30 30 0 0 1 60 0a40 40 0 0 1-80 0a50 50 0 0 1 100 0" stroke={C.bg} strokeWidth="9" />
    <g stroke={C.escuro} strokeWidth="10"><path d="M84 152q-26 6-38 30" /><path d="M104 164q-14 14-14 38" /><path d="M128 168q-2 18 8 36" /><path d="M152 164q8 14 24 22" /></g>
    <g stroke={C.escuro} strokeWidth="6"><path d="M72 84q-14-10-14-28" /><path d="M84 70q-6-12-2-26" /></g>
    <circle cx="58" cy="48" r="8" fill={C.lar} stroke={C.escuro} strokeWidth="5" /><circle cx="82" cy="36" r="8" fill={C.lar} stroke={C.escuro} strokeWidth="5" />
  </svg>
);

export const Marca = ({f, atraso = 0, style}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: ease(f, atraso, atraso + 14), ...style}}>
    <Logo size={130} />
    <div>
      <div style={{fontFamily: T, fontSize: 76, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1}}>pagguro<span style={{fontWeight: 500}}>tech</span></div>
      <div style={{fontSize: 32, color: C.suave, marginTop: 10}}>paggurotech.github.io · @paggurotech</div>
    </div>
  </div>
);

// Chamada final, igual nas quatro peças. Textos do bloco "Comece por aqui" do site.
export const Chamada = ({f, dur}) => {
  const palavra = 'DIAGNÓSTICO PARCIAL';
  const n = Math.floor(ci(f, 34, 34 + palavra.length * 2, 0, palavra.length));
  return (
    <Cena f={f} dur={dur + 40}>
      <div style={{position: 'absolute', left: M, right: M, top: 250, bottom: 430, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}><div>
        <Titulo f={f} atraso={2} size={80} linhas={['Onde seu time', 'perde tempo *hoje?*']} />
        <Texto f={f} atraso={22} size={46} cor={C.papel} style={{marginTop: 70, fontWeight: 600}}>Manda no WhatsApp:</Texto>
        <div style={{marginTop: 26, display: 'flex', justifyContent: 'flex-end', opacity: ease(f, 28, 38)}}>
          <div style={{background: C.lar, color: C.bg, fontFamily: T, fontWeight: 700, fontSize: 64, letterSpacing: -1, padding: '32px 40px', borderRadius: '36px 36px 8px 36px', minWidth: 300, minHeight: 146, whiteSpace: 'nowrap', boxSizing: 'border-box'}}>
            {palavra.slice(0, n)}<span style={{opacity: Math.floor(f / 12) % 2 ? 0 : 1}}>|</span>
          </div>
        </div>
        <Texto f={f} atraso={76} size={36} style={{marginTop: 30}}>O botão do WhatsApp está no site.</Texto>
        {['Gratuito', 'A gente responde com o que dá para automatizar primeiro'].map((t, i) => (
          <Texto key={t} f={f} atraso={84 + i * 8} size={40} cor={C.papel} style={{marginTop: i ? 22 : 50, fontWeight: 600, display: 'flex', gap: 22}}>
            <span style={{flex: 'none', width: 18, height: 18, borderRadius: 18, background: C.lar, marginTop: 18}} /><span>{t}</span>
          </Texto>
        ))}
        <Marca f={f} atraso={104} style={{marginTop: 110}} />
      </div></div>
    </Cena>
  );
};
