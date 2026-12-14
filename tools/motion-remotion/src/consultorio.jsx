// Reels de sistema para consultório (guia 44): edição por cima das telas gravadas.
// Gancho em tipografia cinética, câmera que aproxima no clique, legenda palavra a palavra, barra de progresso e capa.
// Entrada própria: npx remotion render src/consultorio.jsx Consultorio-<id> saida.mp4
import React from 'react';
import {AbsoluteFill, Audio, Img, Composition, OffthreadVideo, Still, Sequence, registerRoot, staticFile, useCurrentFrame, interpolate, spring, Easing, delayRender, continueRender} from 'remotion';

const FPS = 30;
const GANCHO = 75; // 2,5 s de abertura antes das telas
const C = {bg: '#0E1014', lar: '#F0683A', papel: '#F6F4EE', suave: '#B9B5AA', verde: '#2E7D73'};
const T = '"Space Grotesk", sans-serif', B = 'Inter, sans-serif';
const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const ease = (f, a, b) => interpolate(f, [a, b], [0, 1], {...lim, easing: Easing.bezier(.22, 1, .36, 1)});

// Por Reel: gancho (três batidas, a última em laranja), focos da câmera e o segundo da capa.
// Tempos aceitam L1..Ln (início de cada fala) como nas telas.
const REELS = {
  'medico-nota-do-reembolso': {
    gancho: ['A nota do', 'reembolso', 'não chegou.'], capa: ['A nota do reembolso', 'não chegou?'], capaT: 'L4+1.8',
    focos: [['L1+0.5', 'L1+3.0', 480, 620, 1.13], ['L3+0.4', 'L3+3.4', 540, 700, 1.11], ['L4+2.5', 'L4+4.3', 420, 595, 1.2], ['L5+0.2', 'L5+1.4', 925, 1025, 1.2], ['L5+2.0', 'L5+3.7', 640, 720, 1.12], ['L6+1.7', 'L6+4.7', 470, 760, 1.12]],
  },
  'medico-remarca-de-novo': {
    gancho: ['Remarca.', 'Remarca', 'de novo.'], capa: ['Remarcar consulta', 'sem vai e volta'], capaT: 'L4+3.2',
    focos: [['L1+0.3', 'L1+3.4', 480, 650, 1.12], ['L2+0.6', 'L2+2.6', 742, 373, 1.18], ['L2+3.2', 'L2+5.4', 540, 1000, 1.2], ['L4+2.3', 'L4+4.1', 536, 687, 1.18], ['L5+1.3', 'L5+2.7', 885, 551, 1.18], ['L6+0.6', 'L6+3.3', 480, 620, 1.12], ['L7+1.8', 'L7+3.3', 921, 645, 1.18]],
  },
  'medico-painel-do-consultorio': {
    gancho: ['Tudo do', 'paciente', 'num só painel.'], capa: ['Gestão de pacientes', 'ligada ao WhatsApp'], capaT: 'L4+4.9',
    focos: [['L3+0.8', 'L5-0.5', 540, 820, 1.08], ['L6+0.4', 'L6+2.8', 540, 650, 1.09], ['L7+(L8-L7)*0.2', 'L7+(L8-L7)*0.55', 320, 820, 1.15]],
  },
};

const avalia = (expr, L) => Function('L', 'return (' + String(expr).replace(/L(\d+)/g, 'L[$1-1]') + ')')(L);

// Fontes do site
if (typeof document !== 'undefined') {
  const h = delayRender('Fontes');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=Space+Grotesk:wght@500;700&display=swap';
  const fim = () => continueRender(h);
  link.onload = () => Promise.all(['700 20px "Space Grotesk"', '600 20px Inter', '700 20px Inter'].map((x) => document.fonts.load(x, 'ação'))).then(fim, fim);
  link.onerror = fim;
  document.head.appendChild(link);
}

const Logo = ({size = 90}) => (
  <svg width={size} height={size * 220 / 240} viewBox="0 0 240 220"><g fill="none" strokeLinecap="round" strokeLinejoin="round"><g stroke="#B8431B" strokeWidth="5"><path d="M150 46V26"/><path d="M166 56l14-16h16"/><path d="M180 72l14-14h18"/><circle cx="150" cy="19" r="6"/><circle cx="203" cy="40" r="6"/><circle cx="219" cy="58" r="6"/></g><circle cx="128" cy="104" r="64" fill="#F0683A"/><path d="M118 104a10 10 0 0 1 20 0a20 20 0 0 1-40 0a30 30 0 0 1 60 0a40 40 0 0 1-80 0a50 50 0 0 1 100 0" stroke="#14171C" strokeWidth="9"/><g stroke="#B8431B" strokeWidth="10"><path d="M84 152q-26 6-38 30"/><path d="M104 164q-14 14-14 38"/><path d="M128 168q-2 18 8 36"/><path d="M152 164q8 14 24 22"/></g><g stroke="#B8431B" strokeWidth="6"><path d="M72 84q-14-10-14-28"/><path d="M84 70q-6-12-2-26"/></g><circle cx="58" cy="48" r="8" fill="#F0683A" stroke="#B8431B" strokeWidth="5"/><circle cx="82" cy="36" r="8" fill="#F0683A" stroke="#B8431B" strokeWidth="5"/></g></svg>
);

// Abertura: três batidas de texto, luz que gira e grão de partículas.
const Gancho = ({linhas}) => {
  const f = useCurrentFrame();
  const sai = ease(f, GANCHO - 6, GANCHO + 8);
  const x = 50 + Math.sin(f / 18) * 26;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at ${x}% 38%, ${C.lar}66, transparent 55%), ${C.bg}`, opacity: 1 - sai, transform: `scale(${1 + sai * .25})`}}>
      {Array.from({length: 24}, (_, k) => {
        const px = (k * 197) % 1080, py = ((k * 331) % 1920 + 1920 - (f * (2 + k % 4)) % 1920) % 1920, r = 3 + k % 5;
        return <span key={k} style={{position: 'absolute', left: px, top: py, width: r, height: r, borderRadius: r, background: C.lar, opacity: .2 + (k % 4) * .1, filter: `blur(${k % 3}px)`}} />;
      })}
      <div style={{position: 'absolute', left: 84, right: 84, top: 640}}>
        {linhas.map((l, i) => {
          const a = 4 + i * 14, p = ease(f, a, a + 10), ult = i === linhas.length - 1;
          const s = spring({frame: Math.max(0, f - a), fps: FPS, config: {damping: 14, stiffness: 160, mass: .7}});
          return (
            <div key={i} style={{fontFamily: T, fontWeight: 700, fontSize: ult ? 150 : 128, lineHeight: 1.04, letterSpacing: -5, color: ult ? C.lar : C.papel, whiteSpace: 'nowrap',
              opacity: p, filter: p < 1 ? `blur(${(1 - p) * 14}px)` : 'none', transform: `translateY(${(1 - p) * 70}px) scale(${.92 + .08 * s}) ${ult ? 'skewX(-8deg)' : ''}`,
              textShadow: ult ? `0 0 40px ${C.lar}88` : '0 0 24px #ffffff33'}}>{l}</div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 84, top: 96, display: 'flex', alignItems: 'center', gap: 14, fontFamily: T, fontWeight: 600, fontSize: 30, color: C.suave, opacity: ease(f, 0, 10)}}>
        <Logo size={56} /> pagguro tech
      </div>
    </AbsoluteFill>
  );
};

// Câmera: aproxima no foco de cada clique e volta; um pequeno impulso em cada corte de cena.
const camera = (t, focos) => {
  let z = 1, ox = 540, oy = 860, melhor = 0;
  for (const [a, b, x, y, zz] of focos) {
    const w = Math.min(interpolate(t, [a - .45, a], [0, 1], {...lim, easing: Easing.inOut(Easing.cubic)}), interpolate(t, [b, b + .5], [1, 0], {...lim, easing: Easing.inOut(Easing.cubic)}));
    if (w > melhor) { melhor = w; z = 1 + (zz - 1) * w; ox = x; oy = y; }
  }
  return {z, ox, oy};
};

// Legenda: a frase inteira, com a palavra falada em destaque.
const Legenda = ({t, linhas, fimLeg}) => {
  let k = -1;
  for (let n = 0; n < linhas.length; n++) if (t >= linhas[n][0] - .05) k = n;
  if (k < 0 || t >= fimLeg) return null;
  const [ini, texto, dur] = linhas[k];
  const palavras = texto.split(' ');
  const total = palavras.reduce((s, p) => s + p.length + 1, 0);
  let acc = 0;
  const atual = palavras.findIndex((p) => { acc += p.length + 1; return ini + dur * (acc / total) > t; });
  const ap = interpolate(t, [ini - .05, ini + .12], [0, 1], lim);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1455, display: 'flex', justifyContent: 'center', opacity: ap, transform: `translateY(${(1 - ap) * 14}px)`}}>
      <div style={{background: 'rgba(14,16,20,.9)', borderRadius: 20, padding: '16px 28px', textAlign: 'center', fontFamily: B, fontWeight: 700, fontSize: 40, lineHeight: 1.32, color: '#F6F4EE', boxShadow: `0 0 0 2px ${C.lar}88, 0 12px 30px rgba(0,0,0,.3)`}}>
        {palavras.map((p, i) => <span key={i} style={{color: i === atual ? C.lar : i < atual || atual < 0 ? '#F6F4EE' : '#F6F4EEaa'}}>{p}{i < palavras.length - 1 ? ' ' : ''}</span>)}
      </div>
    </div>
  );
};

const Reel = ({id, linhas, dur}) => {
  const f = useCurrentFrame();
  const cfg = REELS[id];
  const L = linhas.map((l) => l[0]);
  const focos = cfg.focos.map(([a, b, x, y, z]) => [avalia(a, L), avalia(b, L), x, y, z]);
  const t = (f - GANCHO) / FPS;
  const {z, ox, oy} = camera(t, focos);
  const entra = ease(f, GANCHO, GANCHO + 12);
  const fimLeg = L[L.length - 1] - .2;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Sequence from={GANCHO}>
        <AbsoluteFill style={{transform: `scale(${(1.15 - .15 * entra) * z})`, transformOrigin: `${ox}px ${oy}px`, opacity: entra}}>
          <OffthreadVideo src={staticFile(`consultorio/${id}/tela.mp4`)} startFrom={0} />
        </AbsoluteFill>
      </Sequence>
      {f < GANCHO + 8 && <Gancho linhas={cfg.gancho} />}
      {f >= GANCHO && <Legenda t={t} linhas={linhas} fimLeg={fimLeg} />}
      <div style={{position: 'absolute', left: 0, top: 0, height: 8, width: `${Math.min(100, f / ((dur * FPS) + GANCHO) * 100)}%`, background: C.lar}} />
      <Audio src={staticFile('consultorio/gancho.wav')} />
    </AbsoluteFill>
  );
};

const Capa = ({id, linhas}) => {
  const cfg = REELS[id];
  const L = linhas.map((l) => l[0]);
  const ts = avalia(cfg.capaT, L);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <AbsoluteFill style={{transform: 'scale(1.05)', filter: 'brightness(.55) blur(2px)'}}>
        <Img src={staticFile(`consultorio/${id}/capa-fundo.png`)} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(14,16,20,.92) 0%, rgba(14,16,20,.35) 45%, rgba(14,16,20,.85) 100%)'}} />
      <div style={{position: 'absolute', left: 84, right: 84, top: 300, fontFamily: T, fontWeight: 700, fontSize: 112, lineHeight: 1.02, letterSpacing: -4, color: C.papel}}>
        {cfg.capa[0]}<br /><span style={{color: C.lar}}>{cfg.capa[1]}</span>
      </div>
      <div style={{position: 'absolute', left: 84, bottom: 300, display: 'flex', alignItems: 'center', gap: 16, fontFamily: T, fontWeight: 700, fontSize: 40, color: C.papel}}><Logo size={70} />pagguro <span style={{fontWeight: 500, color: '#D9D5CA'}}>tech</span></div>
    </AbsoluteFill>
  );
};

const meta = async ({props}) => {
  const r = await fetch(staticFile(`consultorio/${props.id}/narracao.json`));
  const j = await r.json();
  return {durationInFrames: GANCHO + Math.round(j.dur * FPS), props: {...props, linhas: j.linhas, dur: j.dur}};
};

const Root = () => (
  <>
    {Object.keys(REELS).map((id) => (
      <React.Fragment key={id}>
        <Composition id={`Consultorio-${id}`} component={Reel} width={1080} height={1920} fps={FPS} durationInFrames={900} defaultProps={{id, linhas: [], dur: 30}} calculateMetadata={meta} />
        <Still id={`Capa-${id}`} component={Capa} width={1080} height={1920} defaultProps={{id, linhas: []}} calculateMetadata={async (a) => ({props: (await meta(a)).props})} />
      </React.Fragment>
    ))}
  </>
);

registerRoot(Root);
