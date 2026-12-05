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

export const Quiques = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [d.inicioFrame, d.fimFrame], [d.x0, d.x1], clamp);
  const entrada = interpolate(f, [0, 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: fundo, fontFamily: 'MotionSans, sans-serif', opacity: entrada}}>
      <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', color: linha, opacity: .6, fontSize: 24, letterSpacing: 6}}>{d.legenda}</div>
      {d.trilhas.map((t, i) => (
        <div key={t.titulo} style={{position: 'absolute', top: [290, 770, 1040][i], width: '100%', textAlign: 'center', color: linha, fontSize: 62, letterSpacing: -1}}>{t.titulo}</div>
      ))}
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, fontFamily: 'MotionSans, sans-serif'}}>
        {d.trilhas.map((t) => <Trilha key={t.titulo} t={t} x={x} f={f} />)}
      </svg>
      <Audio src={staticFile('trilha-quiques.wav')} volume={.7} />
    </AbsoluteFill>
  );
};
