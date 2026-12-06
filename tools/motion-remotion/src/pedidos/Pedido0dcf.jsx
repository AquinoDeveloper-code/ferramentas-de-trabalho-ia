// Pedido 0dcf: "constância vence talento" em 6 s, sem áudio.
// Duas trilhas com bolinha quicando rumo ao objetivo; textos e arcos em Pedido0dcf.json.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import d from './Pedido0dcf.json';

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

function cruzaMeta(arcos) {
  for (let x = d.x0; x <= d.x1; x += 1) if (altura(arcos, x) >= d.metaAltura) return x;
  return null;
}

// Pontos onde cada arco toca a base (um "dia" na trilha da constância).
function toques(arcos) {
  const xs = [];
  let ini = d.x0;
  for (const [w] of arcos) { ini += w; xs.push(ini); }
  return xs;
}

function Bandeira({x, y, escala}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <line x1="0" y1="0" x2="0" y2="-48" stroke={destaque} strokeWidth="4" />
      <polygon points="0,-48 36,-38 0,-27" fill={destaque} />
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
      <line x1={d.x0} y1={metaY} x2={d.x1} y2={metaY} stroke={linha} strokeWidth="2" strokeDasharray="10 9" opacity=".45" />
      <text x={d.x0} y={metaY - 18} fill={linha} opacity=".6" fontSize="28" letterSpacing="1">{d.meta}</text>
      <line x1="0" y1={t.base} x2="1080" y2={t.base} stroke={linha} strokeWidth="3" opacity=".9" />
      {t.dias && toques(t.arcos).map((ix) => (
        <rect key={ix} x={ix - 5} y={t.base + 18} width="10" height="10" rx="2" fill={destaque}
          opacity={interpolate(x, [ix - 1, ix + 8], [0, 1], clamp)} />
      ))}
      <polyline points={pontos.join(' ')} fill="none" stroke={linha} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      {fCruz !== null && f >= fCruz && (
        <Bandeira x={cruz} y={metaY} escala={interpolate(f, [fCruz, fCruz + 5], [0, 1], clamp)} />
      )}
      {t.marcas.map((ix) => (
        <text key={ix} x={ix} y={t.base + 50} fill={destaque} fontSize="30"
          opacity={interpolate(x, [ix - 1, ix + 14], [0, 1], clamp)}>{t.marca}</text>
      ))}
      <circle cx={x} cy={y} r="15" fill={destaque} />
    </g>
  );
}

function Icone({tipo}) {
  if (tipo === 'raio') return (
    <svg width="62" height="62" viewBox="0 0 62 62"><circle cx="31" cy="31" r="28" fill="none" stroke={linha} strokeWidth="3" />
      <polygon points="35,10 19,35 30,35 26,52 43,26 32,26" fill={linha} /></svg>
  );
  return (
    <svg width="62" height="62" viewBox="0 0 62 62"><rect x="5" y="9" width="52" height="47" rx="9" fill="none" stroke={destaque} strokeWidth="3" />
      <line x1="5" y1="22" x2="57" y2="22" stroke={destaque} strokeWidth="3" />
      <polyline points="20,38 28,46 43,31" fill="none" stroke={destaque} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export const Pedido0dcf = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [d.inicioFrame, d.fimFrame], [d.x0, d.x1], clamp);
  const entrada = interpolate(f, [0, 5], [0, 1], clamp);
  const fecho = interpolate(f, [d.fechoFrame, d.fechoFrame + 10], [0, 1], clamp);
  const sobe = (atraso) => {
    const p = interpolate(f, [d.fechoFrame + atraso, d.fechoFrame + atraso + 9], [0, 1], clamp);
    return {opacity: p, transform: `translateY(${(1 - p) * 30}px)`};
  };
  return (
    <AbsoluteFill style={{background: fundo, fontFamily: 'MotionSans, sans-serif', color: linha, opacity: entrada}}>
      <AbsoluteFill style={{opacity: 1 - fecho * .9}}>
        <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', opacity: .6, fontSize: 28, letterSpacing: 7}}>{d.legenda}</div>
        {d.trilhas.map((t) => (
          <div key={t.titulo} style={{position: 'absolute', top: t.topo, width: '100%'}}>
            <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, fontSize: 72, letterSpacing: -1}}>
              <Icone tipo={t.icone} /><span>{t.titulo}</span>
            </div>
            <div style={{marginTop: 18, textAlign: 'center', fontSize: 38, color: destaque,
              opacity: interpolate(x, [t.explicaEm, t.explicaEm + 40], [0, 1], clamp)}}>{t.explica}</div>
          </div>
        ))}
        <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, fontFamily: 'MotionSans, sans-serif'}}>
          {d.trilhas.map((t) => <Trilha key={t.titulo} t={t} x={x} f={f} />)}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 40, whiteSpace: 'nowrap'}}>
        {d.fecho.linhas.map((l, i) => <div key={l} style={{fontSize: 60, letterSpacing: -1, lineHeight: 1.25, ...sobe(2 + i * 9)}}>{l}</div>)}
        <div style={{fontSize: 90, letterSpacing: -3, color: destaque, marginTop: 50, ...sobe(22)}}>{d.fecho.destaque}</div>
        <div style={{fontSize: 26, letterSpacing: 5, marginTop: 80, opacity: .7 * sobe(34).opacity}}>{d.fecho.cta}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
