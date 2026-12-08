// Pedido 06a30a — "Um cavalo com dor no pé", 20 s vertical.
// Direção do guia 01: aceleração e desaceleração, preparação antes da ação,
// movimento secundário (crina e cauda), luz guiando o olhar e câmera que se aproxima.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, spring, interpolate, Easing} from 'remotion';

export const FRAMES = 600;

const cor = {ceu: '#FFE3B8', ceu2: '#F7A86B', chao: '#7FA650', chao2: '#5E8A3A', pelo: '#A8653A', pelo2: '#8A4F2B', crina: '#3B2416', casco: '#2B2420', tinta: '#1D1A16', papel: '#FFF8EC', alerta: '#E2442F', cuidado: '#2F8F6B'};
const clamp = (f, a, b, x, y, ease) => interpolate(f, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
const pop = (f, d = 0, cfg = {damping: 13, stiffness: 170, mass: .7}) => spring({frame: Math.max(0, f - d), fps: 30, config: cfg});
const io = Easing.inOut(Easing.cubic);

// Cavalo desenhado de lado, olhando para a direita. Pernas giram a partir do quadril/ombro.
function Cavalo({f, andar = 0, dor = 0, ergue = 0, feliz = 0}) {
  const passo = f * .32;
  const perna = (fase, x, machucada) => {
    let ang = andar * Math.sin(passo + fase) * 18;
    let sobe = 0;
    if (machucada) { ang = ang * (1 - ergue) - ergue * 48; sobe = ergue * 18; }
    return (
      <g transform={`translate(${x} ${292 - sobe}) rotate(${ang})`}>
        <rect x={-14} y={0} width={28} height={140} rx={12} fill={machucada ? cor.pelo : cor.pelo2}/>
        <rect x={-17} y={132} width={34} height={22} rx={5} fill={cor.casco}/>
      </g>
    );
  };
  const cauda = Math.sin(f * .18) * 12 + andar * Math.sin(passo) * 6;
  const crina = Math.sin(f * .22 + 1) * 5;
  const olhoFechado = dor > .5;
  return (
    <svg width="900" height="760" viewBox="0 0 600 506" style={{overflow: 'visible'}}>
      <ellipse cx="290" cy="466" rx={190 - ergue * 10} ry="18" fill="#000" opacity=".16"/>
      <g transform={`translate(135 215) rotate(${cauda})`}>
        <path d="M0 0 C-60 20 -70 110 -40 170 C-20 120 -10 70 15 25 Z" fill={cor.crina}/>
      </g>
      {perna(Math.PI, 190, false)}
      {perna(0, 360, false)}
      <ellipse cx="275" cy="250" rx="160" ry="78" fill={cor.pelo}/>
      <ellipse cx="300" cy="275" rx="90" ry="38" fill="#C98858" opacity=".45"/>
      {perna(0, 225, false)}
      {perna(Math.PI, 395, true)}
      <path d="M350 210 L420 80 L478 98 L440 262 Z" fill={cor.pelo}/>
      <g transform={`rotate(${crina} 420 90)`}>
        <path d="M352 205 C370 160 395 110 418 76 L432 84 C412 128 392 170 378 220 Z" fill={cor.crina}/>
        <path d="M418 74 C430 60 448 58 456 66 L440 90 Z" fill={cor.crina}/>
      </g>
      <g transform="rotate(28 480 112)">
        <ellipse cx="490" cy="112" rx="76" ry="38" fill={cor.pelo}/>
        <ellipse cx="548" cy="118" rx="24" ry="27" fill="#C98858"/>
        <circle cx="556" cy="110" r="4" fill={cor.tinta}/>
      </g>
      <path d="M448 72 L462 28 L480 74 Z" fill={cor.pelo2}/>
      {olhoFechado
        ? <path d="M468 98 L486 92 M468 98 L486 106" stroke={cor.tinta} strokeWidth="5" strokeLinecap="round"/>
        : <g><circle cx="476" cy="100" r="11" fill="#fff"/><circle cx={479 + feliz * 2} cy="101" r="6" fill={cor.tinta}/></g>}
      {feliz > 0 && <path d="M520 150 Q536 162 552 152" stroke={cor.tinta} strokeWidth="4" fill="none" strokeLinecap="round" opacity={feliz}/>}
      {dor > 0 && <path d="M505 70 C500 86 512 92 516 82 C518 76 510 74 505 70 Z" fill="#7CC7F2" opacity={dor}/>}
    </svg>
  );
}

// Faíscas de dor saindo do casco.
function Ai({f, x, y, forca = 1}) {
  const s = (1 + Math.sin(f * .5) * .15) * forca;
  return (
    <div style={{position: 'absolute', left: x - 90, top: y - 90, width: 180, height: 180, transform: `scale(${s})`}}>
      <svg viewBox="0 0 180 180" width="180" height="180">
        {[0, 1, 2, 3, 4, 5].map(i => {
          const a = i * Math.PI / 3 + .3;
          return <line key={i} x1={90 + Math.cos(a) * 42} y1={90 + Math.sin(a) * 42} x2={90 + Math.cos(a) * 82} y2={90 + Math.sin(a) * 82} stroke={cor.alerta} strokeWidth="12" strokeLinecap="round"/>;
        })}
      </svg>
    </div>
  );
}

function Titulo({f, linhas, d = 0, c = cor.tinta, tam = 128}) {
  return (
    <div style={{position: 'absolute', top: 230, left: 70, right: 70}}>
      {linhas.map((t, i) => {
        const p = pop(f, d + i * 6);
        return (
          <div key={t} style={{overflow: 'hidden', paddingTop: 14, paddingBottom: 10, marginTop: -16}}>
            <div style={{fontSize: tam, lineHeight: 1.04, fontWeight: 900, letterSpacing: -4, color: c, transform: `translateY(${(1 - p) * 120}%)`}}>{t}</div>
          </div>
        );
      })}
    </div>
  );
}

// Legenda fixa na faixa inferior, acima da área dos botões das redes.
function Legenda({f, texto, d = 0}) {
  const p = pop(f, d, {damping: 16, stiffness: 180, mass: .6});
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 1420, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
      <div style={{background: cor.tinta, color: cor.papel, fontSize: 50, fontWeight: 700, lineHeight: 1.2, padding: '22px 34px', borderRadius: 18, textAlign: 'center'}}>{texto}</div>
    </div>
  );
}

function Fundo({f, pan = 0, luz = 0}) {
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${cor.ceu} 0%, ${cor.ceu2} 62%)`}}>
      <div style={{position: 'absolute', left: 720, top: 560, width: 220, height: 220, borderRadius: 200, background: '#FFD27A', opacity: .8}}/>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1230, bottom: 0, background: cor.chao}}/>
      {Array.from({length: 9}, (_, i) => {
        const x = ((i * 190 - pan) % 1710 + 1710) % 1710 - 200;
        return <div key={i} style={{position: 'absolute', left: x, top: 1238, width: 26, height: 140 + (i % 3) * 30, background: '#8A5A34', borderRadius: 6}}/>;
      })}
      <div style={{position: 'absolute', left: -50, right: -50, top: 1300, height: 14, background: '#8A5A34'}}/>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1380, bottom: 0, background: cor.chao2}}/>
      {luz > 0 && <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, transparent 0, rgba(20,14,8,.78) 520px)', opacity: luz}}/>}
    </AbsoluteFill>
  );
}

function Selo() {
  return <div style={{position: 'absolute', top: 110, left: 70, background: cor.papel, color: cor.tinta, fontSize: 26, fontWeight: 700, letterSpacing: 2, padding: '10px 20px', borderRadius: 40, border: `3px solid ${cor.tinta}`}}>EXEMPLO · PERSONAGEM FICTÍCIO</div>;
}

// 0–3 s: gancho. Preparação (agacha), pulo e a pata sobe com dor.
function Gancho({f}) {
  const agacha = clamp(f, 4, 14, 0, 1, io) * (1 - clamp(f, 14, 18, 0, 1));
  const pulo = f < 14 ? 0 : Math.sin(clamp(f, 14, 34, 0, Math.PI)) * 90;
  const ergue = clamp(f, 16, 24, 0, 1, Easing.out(Easing.back(2)));
  const treme = f > 34 && f < 46 ? Math.sin(f * 3) * 10 : 0;
  return (
    <AbsoluteFill>
      <Fundo f={f}/>
      <div style={{position: 'absolute', left: 90 + treme, top: 640 - pulo + agacha * 20, transformOrigin: '50% 100%', transform: `scale(${1 + agacha * .06}, ${1 - agacha * .08})`}}>
        <Cavalo f={f} dor={clamp(f, 16, 22, 0, 1)} ergue={ergue}/>
      </div>
      {f > 18 && <Ai f={f} x={850} y={1190 - pulo} forca={pop(f, 18)}/>}
      <Titulo f={f} d={16} linhas={['AI,', 'MEU PÉ!']} tam={170} c={cor.alerta}/>
      <Legenda f={f} d={26} texto="Esse cavalo está pisando torto."/>
    </AbsoluteFill>
  );
}

// 3–7 s: caminhada mancando. A câmera acompanha (cerca passa ao fundo).
function Mancando({f}) {
  const passo = f * .32;
  const apoio = Math.max(0, Math.sin(passo + Math.PI));
  const cabeca = apoio * 14;
  return (
    <AbsoluteFill>
      <Fundo f={f} pan={f * 9}/>
      <div style={{position: 'absolute', left: 90, top: 640 - cabeca, transform: `rotate(${-apoio * 2}deg)`, transformOrigin: '30% 80%'}}>
        <Cavalo f={f} andar={1} dor={.3} ergue={apoio * .35}/>
      </div>
      <Titulo f={f} linhas={['MANCANDO?', 'PRESTE', 'ATENÇÃO.']} tam={120}/>
      <Legenda f={f} d={10} texto="Mancar é um sinal de que algo incomoda."/>
    </AbsoluteFill>
  );
}

// 7–11 s: a câmera se aproxima do casco e a luz isola o ponto de dor.
function Casco({f}) {
  const z = clamp(f, 0, 40, 1, 2.1, io);
  const luz = clamp(f, 10, 40, 0, 1);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: '1128px 1279px', transform: `scale(${z})`}}>
        <Fundo f={f}/>
        <div style={{position: 'absolute', left: 90, top: 640}}>
          <Cavalo f={f} dor={1} ergue={1}/>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 540px 1100px, transparent 0, transparent 230px, rgba(20,14,8,.82) 520px)', opacity: luz}}/>
      {f > 30 && <Ai f={f} x={540} y={1100} forca={pop(f, 30) * 1.4}/>}
      <Titulo f={f} d={20} linhas={['A DOR PODE', 'ESTAR NO', 'CASCO.']} tam={116} c={cor.papel}/>
      <Legenda f={f} d={34} texto="As causas variam. Quem confirma é o veterinário."/>
    </AbsoluteFill>
  );
}

// 11–16 s: o que fazer, em três cartões.
function Cuidados({f}) {
  const itens = ['Observe como ele pisa', 'Não force o trabalho', 'Chame o veterinário'];
  return (
    <AbsoluteFill style={{background: cor.papel}}>
      <Titulo f={f} linhas={['O QUE', 'FAZER?']} tam={150}/>
      <div style={{position: 'absolute', top: 720, left: 70, right: 70}}>
        {itens.map((t, i) => {
          const p = pop(f, 14 + i * 16, {damping: 14, stiffness: 150, mass: .8});
          const final = i === 2;
          return (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 34, marginBottom: 34, padding: '44px 40px', borderRadius: 26, background: final ? cor.cuidado : cor.tinta, color: cor.papel, transform: `translateX(${(1 - p) * 1150}px) rotate(${(1 - p) * 6}deg)`}}>
              <div style={{width: 74, height: 74, borderRadius: 40, background: cor.papel, color: final ? cor.cuidado : cor.tinta, fontSize: 52, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{final ? '+' : '✓'}</div>
              <div style={{fontSize: 58, fontWeight: 800, lineHeight: 1.1}}>{t}</div>
            </div>
          );
        })}
      </div>
      <Legenda f={f} d={66} texto="Cuidar cedo evita que o incômodo cresça."/>
    </AbsoluteFill>
  );
}

// 16–20 s: cavalo tranquilo e chamada para seguir o perfil.
function Final({f}) {
  const sobe = pop(f, 0, {damping: 12, stiffness: 120, mass: .8});
  const botao = pop(f, 34, {damping: 9, stiffness: 160, mass: .6});
  const pulso = 1 + Math.max(0, Math.sin((f - 50) * .2)) * .04 * (f > 50 ? 1 : 0);
  return (
    <AbsoluteFill>
      <Fundo f={f}/>
      <div style={{position: 'absolute', left: 90, top: 640 + (1 - sobe) * 300}}>
        <Cavalo f={f} feliz={clamp(f, 6, 16, 0, 1)}/>
      </div>
      <Titulo f={f} d={6} linhas={['PÉ CUIDADO,', 'CAVALO', 'TRANQUILO.']} tam={116}/>
      <div style={{position: 'absolute', left: 120, right: 120, top: 1430, display: 'flex', justifyContent: 'center', transform: `scale(${botao * pulso})`}}>
        <div style={{background: cor.alerta, color: cor.papel, fontSize: 60, fontWeight: 900, letterSpacing: 1, padding: '30px 60px', borderRadius: 100, boxShadow: '0 12px 0 rgba(0,0,0,.25)'}}>SIGA O PERFIL ↗</div>
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 1600, textAlign: 'center', fontSize: 38, fontWeight: 700, color: cor.papel, opacity: clamp(f, 50, 62, 0, 1)}}>para mais cuidados com animais</div>
    </AbsoluteFill>
  );
}

const cenas = [[0, 90, Gancho], [90, 210, Mancando], [210, 330, Casco], [330, 480, Cuidados], [480, 600, Final]];

export function Pedido06a30a() {
  const f = useCurrentFrame();
  const [ini, , Cena] = cenas.find(([a, b]) => f >= a && f < b) || cenas[cenas.length - 1];
  const local = f - ini;
  // Corte com um flash curto no começo de cada cena.
  const flash = ini > 0 ? clamp(local, 0, 6, .55, 0) : 0;
  return (
    <AbsoluteFill style={{fontFamily: 'MotionSans, sans-serif', background: cor.ceu}}>
      <Cena f={local}/>
      <Selo/>
      <AbsoluteFill style={{background: '#fff', opacity: flash, pointerEvents: 'none'}}/>
      <Audio src={staticFile('trilha-nichos.wav')} volume={v => interpolate(v, [0, 10, FRAMES - 30, FRAMES], [0, .6, .6, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}/>
    </AbsoluteFill>
  );
}
