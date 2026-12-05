// Reel comparativo: três trilhas com uma bolinha quicando rumo à meta.
// Textos, cores e alturas dos quiques ficam em quiques.data.json.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate} from 'remotion';
import d from './quiques.data.json';

const {fundo, linha, destaque} = d.cores;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

// Altura da bolinha (px acima da base) em um x qualquer da trilha.
function altura(arcos, x) {
  let ini = d.x0;
  for (const [w, h] of arcos) {
    if (x <= ini + w) { const u = (x - ini) / w; return 4 * h * u * (1 - u); }
    ini += w;
  }
  return 0;
}

// Primeiro x em que a trilha cruza a meta (onde nasce a bandeira).
function cruzaMeta(arcos) {
  for (let x = d.x0; x <= d.x1; x += 1) if (altura(arcos, x) >= d.metaAltura) return x;
  return null;
}

function Bandeira({x, y, escala}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <line x1="0" y1="0" x2="0" y2="-34" stroke={destaque} strokeWidth="3" />
      <polygon points="0,-34 26,-27 0,-19" fill={destaque} />
    </g>
  );
}

function Trilha({t, x, f}) {
  const pontos = [];
  for (let px = d.x0; px < x; px += 2) pontos.push(`${px},${t.base - altura(t.arcos, px)}`);
  const y = t.base - altura(t.arcos, x);
  pontos.push(`${x},${y}`);
  const metaY = t.base - d.metaAltura;
  const cruz = cruzaMeta(t.arcos);
  const fCruz = cruz === null ? null : interpolate(cruz, [d.x0, d.x1], [d.inicioFrame, d.fimFrame]);
  return (
    <g>
      <line x1={d.x0} y1={metaY} x2={d.x1 + 10} y2={metaY} stroke={linha} strokeWidth="2" strokeDasharray="9 8" opacity=".55" />
      <text x={d.x0} y={metaY - 16} fill={linha} opacity=".75" fontSize="26">{d.meta}</text>
      <line x1="0" y1={t.base} x2="1080" y2={t.base} stroke={linha} strokeWidth="3" />
      <polyline points={pontos.join(' ')} fill="none" stroke={linha} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      {fCruz !== null && f >= fCruz && (
        <Bandeira x={cruz} y={metaY} escala={interpolate(f, [fCruz, fCruz + 6], [0, 1], clamp)} />
      )}
      {t.impulsos.map((ix) => (
        <text key={ix} x={ix + 6} y={t.base + 44} fill={destaque} fontSize="26"
          opacity={interpolate(x, [ix - 1, ix + 14], [0, 1], clamp)}>{t.impulso}</text>
      ))}
      <circle cx={x} cy={y} r="12" fill={linha} />
    </g>
  );
}

function Icone({tipo}) {
  if (tipo === 'verba') return (
    <svg width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23" fill="none" stroke={destaque} strokeWidth="3" />
      <text x="26" y="36" textAnchor="middle" fill={destaque} fontSize="28" fontFamily="MotionSans, sans-serif">$</text></svg>
  );
  return (
    <svg width="52" height="52" viewBox="0 0 52 52"><rect x="4" y="4" width="44" height="44" rx="11" fill="none" stroke={linha} strokeWidth="3" />
      <polygon points="21,16 37,26 21,36" fill={linha} /></svg>
  );
}

export const Quiques = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [d.inicioFrame, d.fimFrame], [d.x0, d.x1], clamp);
  const entrada = interpolate(f, [0, 8], [0, 1], clamp);
  const fecho = interpolate(f, [d.fechoFrame, d.fechoFrame + 14], [0, 1], clamp);
  const sobe = (atraso) => {
    const p = interpolate(f, [d.fechoFrame + atraso, d.fechoFrame + atraso + 12], [0, 1], clamp);
    return {opacity: p, transform: `translateY(${(1 - p) * 30}px)`};
  };
  return (
    <AbsoluteFill style={{background: fundo, fontFamily: 'MotionSans, sans-serif', color: linha, opacity: entrada}}>
      <AbsoluteFill style={{opacity: 1 - fecho * .9}}>
        <div style={{position: 'absolute', top: 130, width: '100%', textAlign: 'center', opacity: .6, fontSize: 24, letterSpacing: 6}}>{d.legenda}</div>
        {d.trilhas.map((t) => (
          <div key={t.titulo} style={{position: 'absolute', top: t.topo, width: '100%'}}>
            <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, fontSize: 58, letterSpacing: -1}}>
              {t.icones.map((i) => <Icone key={i} tipo={i} />)}<span>{t.titulo}</span>
            </div>
            <div style={{marginTop: 16, textAlign: 'center', fontSize: 31, color: destaque,
              opacity: interpolate(x, [t.explicaEm, t.explicaEm + 40], [0, 1], clamp)}}>{t.explica}</div>
          </div>
        ))}
        <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, fontFamily: 'MotionSans, sans-serif'}}>
          {d.trilhas.map((t) => <Trilha key={t.titulo} t={t} x={x} f={f} />)}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 70}}>
        {d.fecho.linhas.map((l, i) => <div key={l} style={{fontSize: 84, letterSpacing: -3, lineHeight: 1.15, ...sobe(6 + i * 14)}}>{l}</div>)}
        <div style={{fontSize: 104, letterSpacing: -4, color: destaque, marginTop: 50, ...sobe(40)}}>{d.fecho.destaque}</div>
        <div style={{fontSize: 24, letterSpacing: 4, marginTop: 90, opacity: .7 * sobe(56).opacity}}>{d.fecho.cta}</div>
      </AbsoluteFill>
      <Audio src={staticFile('trilha-quiques.wav')} volume={.7} />
    </AbsoluteFill>
  );
};
