// Peças compartilhadas pelos shorts de marketing. Técnicas do guia 16 (vocabulário de motion).
import React from 'react';
import {AbsoluteFill, interpolate, spring, Easing} from 'remotion';

export const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
export const ci = (f, a, b, x, y) => interpolate(f, [a, b], [x, y], lim);
// Easing (técnica 1): curva de desaceleração sugerida no guia.
const curva = Easing.bezier(.22, 1, .36, 1);
export const ease = (f, a, b) => interpolate(f, [a, b], [0, 1], {...lim, easing: curva});
export const pop = (f, atraso = 0) => spring({frame: Math.max(0, f - atraso), fps: 30, config: {damping: 15, stiffness: 150, mass: .7}});
export const mix = (a, b, p) => a + (b - a) * p;
export const marcar = (t, cor) => t.split('*').map((p, i) => i % 2 ? <span key={i} style={{color: cor}}>{p}</span> : p);

// Mask reveal (técnica 9): o texto sobe por trás de um recorte.
export const Mascara = ({f, atraso = 0, dur = 16, children, style}) => (
  <div style={{overflow: 'hidden', paddingBottom: '.16em', marginBottom: '-.16em'}}>
    <div style={{transform: `translateY(${(1 - ease(f, atraso, atraso + dur)) * 112}%)`, ...style}}>{children}</div>
  </div>
);

// Split text (técnica 10): palavras entram com 3 frames de atraso entre si.
export const Palavras = ({f, atraso = 0, texto, cor, passo = 3}) => {
  let dentro = false; // *trecho em destaque* pode cobrir várias palavras
  return texto.split(' ').map((w, i) => {
    const p = ease(f, atraso + i * passo, atraso + i * passo + 14);
    if (w.startsWith('*')) dentro = true;
    const destaque = dentro;
    if (w.replace(/[.,!?]$/, '').endsWith('*')) dentro = false;
    return <span key={i} style={{display: 'inline-block', marginRight: '.26em', opacity: p, transform: `translateY(${(1 - p) * 36}px)`, color: destaque ? cor : undefined}}>{w.replace(/\*/g, '')}</span>;
  });
};

// Wipe (técnica 7): uma máscara em movimento troca a cena.
export const Wipe = ({f, dur = 12, de = 'esquerda', children}) => {
  const p = ease(f, 0, dur) * 100;
  const clip = de === 'esquerda' ? `inset(0 ${100 - p}% 0 0)` : de === 'baixo' ? `inset(${100 - p}% 0 0 0)` : `inset(0 0 0 ${100 - p}%)`;
  return <AbsoluteFill style={{clipPath: clip}}>{children}</AbsoluteFill>;
};

// Sequência de cenas de mesma duração, com wipe entre elas.
export const Cenas = ({f, dur, cenas, de = 'esquerda', wipe = 12}) => {
  const i = Math.min(cenas.length - 1, Math.floor(f / dur));
  const lf = f - i * dur, A = cenas[i], B = i > 0 ? cenas[i - 1] : null;
  const lado = typeof de === 'function' ? de(i) : de;
  return <>
    {B && lf < wipe && <AbsoluteFill><B f={lf + dur} /></AbsoluteFill>}
    {i > 0 ? <Wipe f={lf} dur={wipe} de={lado}><A f={lf} /></Wipe> : <AbsoluteFill><A f={lf} /></AbsoluteFill>}
  </>;
};

// Grain (técnica 11): textura fixa de baixa opacidade por cima de tudo.
export const Grao = ({o = .04}) => (
  <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: o, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 180 180%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.85%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Cpath filter=%27url(%23n)%27 d=%27M0 0h180v180H0z%27/%3E%3C/svg%3E")'}} />
);

export const Pilula = ({f, atraso = 0, fundo, cor, children, style}) => (
  <div style={{display: 'inline-block', padding: '30px 46px', borderRadius: 100, background: fundo, color: cor, fontSize: 30, letterSpacing: 2, transform: `scale(${pop(f, atraso)})`, ...style}}>{children}</div>
);

export const Celular = ({w = 460, h = 900, borda = '#111', fundo = '#fff', children, style}) => (
  <div style={{width: w, height: h, borderRadius: 64, border: `12px solid ${borda}`, background: fundo, overflow: 'hidden', position: 'relative', boxSizing: 'border-box', ...style}}>
    <div style={{position: 'absolute', top: 18, left: '50%', width: 120, height: 26, marginLeft: -60, borderRadius: 20, background: borda}} />
    {children}
  </div>
);

export const fonte = 'MotionSans, sans-serif';
