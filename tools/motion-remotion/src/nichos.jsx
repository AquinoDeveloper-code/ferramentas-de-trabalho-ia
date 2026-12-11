// Shorts verticais dos nichos do guia 38. Um componente, cinco visuais.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, spring, Easing} from 'remotion';
import {tempo as T} from './nichos.data';

const INK = '#151612', PAPER = '#F3F1E8', ERRO = '#FF6B5E';
const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const ci = (f, a, b, x, y) => interpolate(f, [a, b], [x, y], lim);
const ease = (f, a, b) => interpolate(f, [a, b], [0, 1], {...lim, easing: Easing.inOut(Easing.cubic)});
const pop = (f, atraso = 0) => spring({frame: Math.max(0, f - atraso), fps: 30, config: {damping: 15, stiffness: 150, mass: .7}});
const mix = (a, b, p) => a + (b - a) * p;

// *palavra* vira destaque na cor do vídeo.
const marcar = (texto, cor) => texto.split('*').map((p, i) => i % 2 ? <span key={i} style={{color: cor}}>{p}</span> : p);

const Tx = ({x, y, s = 28, fill = PAPER, a = 'middle', o = 1, children}) =>
  <text x={x} y={y} fontSize={s} fill={fill} textAnchor={a} opacity={o}>{children}</text>;
const Cx = ({x, y, w, h, cor = PAPER, fill = 'none', r = 14, dash, o = 1, sw = 4}) =>
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={cor} strokeWidth={sw} strokeDasharray={dash} opacity={o} />;

// ---------- 1. Fila ----------
const SOLTOS = [[330, 90], [90, 180], [480, 250], [200, 420], [420, 560], [60, 600]];
function Fila({t, cor}) {
  const b1 = t - 105, b2 = t - 210, b3 = t - 315;
  const p1 = ease(b1, 5, 45);
  const andou = b3 > 0 ? 3 + b3 / 45 : ci(b2, 0, 90, 0, 3);
  const treme = t < 105 ? Math.sin(t * 1.3) * 7 : 0;
  const naFila = b3 > 0 ? 3 + Math.min(5, Math.floor(b3 / 8)) - Math.floor(b3 / 45) : 6 - Math.floor(andou);
  const caixas = [];
  for (let i = 0; i < 11; i++) {
    let x, y, o = 1;
    const alvo = 600 - (i - andou) * 100;
    if (i < 6) {
      const puxa = t < 105 ? .22 * Math.abs(Math.sin(t * .17 + i * 1.7)) : 0;
      const sx = mix(SOLTOS[i][0], 760, puxa), sy = mix(SOLTOS[i][1], 338, puxa);
      x = mix(sx, alvo, p1); y = mix(sy, 338, p1);
    } else {
      if (b3 <= 0) continue;
      x = mix(-160, alvo, ease(b3, 5 + (i - 6) * 8, 32 + (i - 6) * 8)); y = 338;
    }
    o = ci(x, 640, 730, 1, 0);
    caixas.push(<g key={i} opacity={o}><Cx x={x} y={y} w={84} h={84} cor={i >= 6 ? cor : PAPER} fill={INK} />
      <Tx x={x + 42} y={y + 54} s={34} o={i < 6 ? p1 : 1} fill={i >= 6 ? cor : PAPER}>{i + 1}</Tx></g>);
  }
  const pulso = b2 > 0 ? 1 + .03 * Math.sin(t * .4) : 1;
  return <>
    {caixas}
    <g transform={`translate(${treme} 0)`}>
      <g transform={`translate(815 380) scale(${pulso}) translate(-815 -380)`}>
        <Cx x={730} y={290} w={170} h={180} cor={cor} fill={INK} sw={5} />
        <Tx x={815} y={372} s={24} fill={cor}>QUEM</Tx><Tx x={815} y={404} s={24} fill={cor}>PROCESSA</Tx>
      </g>
    </g>
    {t < 105 && <Tx x={815} y={250} s={26} fill={ERRO} o={.5 + .5 * Math.sin(t * .5)}>SOBRECARGA</Tx>}
    <Tx x={40} y={720} s={30} a="start" o={p1}>NA FILA: {Math.max(0, naFila)}</Tx>
  </>;
}

// ---------- 2. Interface ----------
const TELAS = ['CARRINHO', 'ENDEREÇO', 'PAGAMENTO', 'PRONTO'];
function Interface({t, cor}) {
  const b1 = t - 105, b2 = t - 210, b3 = t - 315;
  const p1 = ease(b1, 10, 55), some = 1 - ci(b3, 0, 20, 0, 1);
  const xs = [mix(40, 150, p1), mix(260, 375, p1), mix(480, 375, p1), mix(700, 600, p1)];
  const troca = pop(b2, 12);
  return <>
    <g opacity={some}>
      <Tx x={470} y={110} s={84} fill={b2 > 12 ? cor : PAPER}>{b2 > 12 ? '3' : '4'} PASSOS</Tx>
      <g transform={`translate(470 150) scale(${b2 > 12 ? troca : 0})`}><rect x={-190} y={0} width={380} height={6} fill={cor} /></g>
      {TELAS.map((nome, i) => {
        const p = pop(t, i * 8), junta = i === 1 && p1 > .5, o = i === 2 ? 1 - p1 : 1;
        const c = junta ? cor : PAPER;
        return <g key={nome} opacity={o} transform={`translate(${xs[i]} ${mix(260, 220, p)}) scale(${p})`}>
          <Cx x={0} y={0} w={190} h={330} cor={c} fill={INK} r={26} />
          <rect x={70} y={16} width={50} height={8} rx={4} fill={c} opacity=".6" />
          {[0, 1, 2].map((l) => <rect key={l} x={24} y={70 + l * 44} width={l === 2 ? 90 : 142} height={18} rx={9} fill={c} opacity=".35" />)}
          {junta && [0, 1].map((l) => <rect key={l} x={24} y={202 + l * 30} width={l ? 100 : 142} height={14} rx={7} fill={cor} opacity={p1 * .7} />)}
          <rect x={24} y={268} width={142} height={38} rx={19} fill={c} />
          <Tx x={95} y={378} s={20} fill={c}>{junta ? 'ENDEREÇO +' : nome}</Tx>
          {junta && <Tx x={95} y={406} s={20} fill={cor}>PAGAMENTO</Tx>}
        </g>;
      })}
    </g>
    {b3 > 0 && [0, 1].map((i) => {
      const p = pop(b3, 8 + i * 10);
      return <g key={i} transform={`translate(${250 + i * 280} 0)`} opacity={p}>
        <Cx x={0} y={mix(600, 250, p)} w={160} h={mix(0, 350, p)} cor={i ? cor : PAPER} dash="14 12" />
        <Tx x={80} y={450} s={110} fill={i ? cor : PAPER} o={.55 + .45 * Math.sin(t * .25 + i)}>?</Tx>
        <Tx x={80} y={660} s={28} fill={i ? cor : PAPER}>{i ? 'DEPOIS' : 'ANTES'}</Tx>
      </g>;
    })}
  </>;
}

// ---------- 3. Retentativa ----------
function Retentativa({t, cor}) {
  const b1 = t - 105, b2 = t - 210, b3 = t - 315;
  const treme = b1 > 0 && b2 <= 0 ? Math.sin(t * 1.6) * 8 : 0;
  const falhou = (t > 50 && b2 <= 0);
  const pontos = [];
  if (b1 <= 0) pontos.push(ci(t, 10, 50, 250, 690));
  else if (b2 <= 0) for (let i = 0; i < 6; i++) pontos.push(250 + 440 * ((b1 / 16 + i / 6) % 1));
  else pontos.push(250 + 440 * ((b2 / 50) % 1));
  const marcas = [[80, 5], [185, 25], [395, 50], [815, 80]];
  const oTempo = b3 > 0 ? 1 - ci(b3, 0, 15, 0, 1) : 1;
  const ok = b2 > 80;
  return <>
    <Cx x={50} y={90} w={200} h={150} fill={INK} /><Tx x={150} y={176} s={28}>CLIENTE</Tx>
    <line x1={250} y1={165} x2={690} y2={165} stroke={PAPER} strokeWidth="3" strokeDasharray="6 10" opacity=".4" />
    <g transform={`translate(${treme} 0)`}>
      <Cx x={690} y={90} w={200} h={150} cor={falhou ? ERRO : ok ? cor : PAPER} fill={INK} />
      <Tx x={790} y={166} s={28} fill={falhou ? ERRO : ok ? cor : PAPER}>SERVIÇO</Tx>
      <Tx x={790} y={202} s={22} fill={falhou ? ERRO : cor} o={falhou || ok ? 1 : 0}>{falhou ? 'OCUPADO' : 'OK'}</Tx>
    </g>
    {pontos.map((x, i) => <circle key={i} cx={x} cy={165} r={13} fill={b1 > 0 && b2 <= 0 ? ERRO : PAPER} />)}
    {b2 > 0 && <g opacity={oTempo}>
      <line x1={50} y1={560} x2={890} y2={560} stroke={PAPER} strokeWidth="3" opacity=".5" />
      <Tx x={50} y={400} s={24} a="start" o={.7}>TENTATIVAS NO TEMPO</Tx>
      {marcas.map(([x, quando], i) => {
        const p = pop(b2, quando), fim = i === 3;
        return <g key={i} opacity={p}>
          <rect x={x - 8} y={mix(560, 450, p)} width={16} height={mix(0, 110, p)} rx={8} fill={fim ? cor : ERRO} />
          <Tx x={x} y={610} s={24} fill={fim ? cor : ERRO}>{fim ? 'OK' : 'FALHA'}</Tx>
          {i > 0 && <Tx x={(x + marcas[i - 1][0]) / 2} y={520} s={30}>{['1s', '2s', '4s'][i - 1]}</Tx>}
        </g>;
      })}
    </g>}
    {b3 > 0 && <g>
      {[0, 1].map((i) => { const p = pop(b3, 10 + i * 12); return <g key={i} opacity={p} transform={`translate(${mix(-80, 0, p)} 0)`}>
        <Cx x={60} y={400 + i * 130} w={300} h={100} fill={INK} /><Tx x={210} y={462 + i * 130} s={28}>PEDIDO #42</Tx></g>; })}
      <g opacity={pop(b3, 40)}>
        <path d="M380 450 L520 505 M380 580 L520 525" stroke={cor} strokeWidth="5" fill="none" strokeLinecap="round" />
        <Cx x={530} y={440} w={370} h={150} cor={cor} fill={INK} sw={5} />
        <Tx x={715} y={505} s={32} fill={cor}>1 RESULTADO</Tx><Tx x={715} y={548} s={20} fill={cor} o={.8}>mesmo pedido, sem duplicar</Tx>
      </g>
    </g>}
  </>;
}

// ---------- 4. Relatório ----------
const PARTES = [
  ['CRONOLOGIA', '14:02 alerta · 14:09 contido · 14:40 ok'],
  ['IMPACTO', 'parte dos pedidos falhou por 38 min'],
  ['CAUSA', 'mudança de configuração, com evidência'],
  ['AÇÕES', 'mudança em etapas + alerta novo'],
];
function Relatorio({t, cor}) {
  const atual = Math.min(3, Math.floor(t / 105));
  const fio = ci(t, 0, 330, 95, 665);
  return <>
    <line x1={110} y1={95} x2={110} y2={665} stroke={PAPER} strokeWidth="4" opacity=".2" />
    <line x1={110} y1={95} x2={110} y2={fio} stroke={cor} strokeWidth="4" />
    {PARTES.map(([titulo, detalhe], i) => {
      const p = pop(t, i * 105 + 4), ativo = i === atual, y = 30 + i * 180;
      if (t < i * 105) return null;
      return <g key={titulo} opacity={p * (ativo ? 1 : .5)} transform={`translate(${mix(60, 0, p)} 0)`}>
        <circle cx={110} cy={y + 65} r={ativo ? 20 : 14} fill={ativo ? cor : INK} stroke={ativo ? cor : PAPER} strokeWidth="4" />
        <Cx x={170} y={y} w={730} h={130} cor={ativo ? cor : PAPER} fill={INK} />
        <Tx x={200} y={y + 56} s={38} a="start" fill={ativo ? cor : PAPER}>{i + 1}. {titulo}</Tx>
        <Tx x={200} y={y + 98} s={24} a="start" o={.85}>{detalhe}</Tx>
      </g>;
    })}
  </>;
}

// ---------- 5. Cópia ----------
const ARQS = ['app/', 'config', 'dados', 'testes/'];
function Pasta({x, titulo, cor, dash, marca, vistos = 0, o = 1}) {
  return <g opacity={o}>
    <Cx x={x} y={110} w={380} h={430} cor={cor} fill={INK} dash={dash} />
    <Tx x={x + 30} y={166} s={28} a="start" fill={cor}>{titulo}</Tx>
    {ARQS.map((a, i) => <g key={a}>
      <rect x={x + 30} y={200 + i * 78} width={320} height={58} rx={10} fill={i === 1 && marca ? marca : PAPER} opacity={i === 1 && marca ? .95 : .12} />
      <Tx x={x + 50} y={238 + i * 78} s={26} a="start" fill={i === 1 && marca ? INK : PAPER}>{a}</Tx>
      {i < vistos && <path d={`M${x + 296} ${228 + i * 78} l10 12 l20 -24`} stroke={i === 1 ? INK : cor} strokeWidth="5" fill="none" strokeLinecap="round" />}
    </g>)}
  </g>;
}
function Copia({t, cor}) {
  const b1 = t - 105, b2 = t - 210, b3 = t - 315;
  const sai = ease(b1, 8, 50);
  const treme = t < 105 ? Math.sin(t * 1.1) * 5 : 0;
  const comando = '$ git worktree add ../teste';
  const letras = Math.floor(ci(b1, 40, 90, 0, comando.length));
  const levou = b3 > 45;
  return <>
    <g transform={`translate(${treme} 0)`}>
      <Pasta x={40} titulo="MEU PROJETO" cor={PAPER} marca={t < 105 ? (Math.sin(t * .4) > 0 ? ERRO : null) : levou ? cor : null} />
    </g>
    {t < 105 && <Tx x={230} y={90} s={26} fill={ERRO}>MEXER AQUI? ARRISCADO</Tx>}
    {b1 > 0 && <g transform={`translate(${mix(-480, 0, sai)} 0)`} opacity={sai * (b3 > 60 ? 1 - ci(b3, 60, 95, 0, .75) : 1)}>
      <Pasta x={520} titulo="CÓPIA DE TESTE" cor={cor} dash="16 12" marca={b2 > 10 ? cor : null} vistos={Math.floor(ci(b2, 30, 80, 0, 4.9))} />
    </g>}
    {b2 > 55 && b3 <= 0 && <Tx x={710} y={90} s={24} fill={cor} o={pop(b2, 55)}>VERSÃO ANOTADA ✓</Tx>}
    {b3 > 0 && <g opacity={pop(b3, 8)}>
      <path d={`M510 320 L${mix(510, 440, ease(b3, 8, 35))} 320`} stroke={cor} strokeWidth="6" strokeLinecap="round" />
      <path d="M452 304 L434 320 L452 336" stroke={cor} strokeWidth="6" fill="none" strokeLinecap="round" opacity={ci(b3, 30, 38, 0, 1)} />
    </g>}
    {b3 > 60 && <Tx x={710} y={90} s={24} fill={cor} o={ci(b3, 60, 72, 0, 1)}>OU APAGUE SEM MEDO</Tx>}
    <g opacity={ci(b1, 35, 45, 0, 1)}>
      <rect x={40} y={600} width={860} height={90} rx={14} fill="#000" opacity=".55" />
      <Tx x={70} y={656} s={30} a="start" fill={cor}>{comando.slice(0, letras)}{Math.floor(t / 10) % 2 ? '▌' : ''}</Tx>
    </g>
  </>;
}

const VISUAIS = {fila: Fila, interface: Interface, retentativa: Retentativa, relatorio: Relatorio, copia: Copia};

function Linha({children, f, atraso, tamanho}) {
  const p = pop(f, atraso);
  return <div style={{overflow: 'hidden', paddingBottom: 14}}>
    <div style={{fontSize: tamanho, lineHeight: 1.02, letterSpacing: -5, transform: `translateY(${(1 - p) * 120}%)`}}>{children}</div>
  </div>;
}

export const Nicho = ({n}) => {
  const f = useCurrentFrame();
  const t = f - T.gancho;
  const noGancho = f < T.gancho, noFecho = f >= T.fecho;
  const batida = Math.min(3, Math.max(0, Math.floor(t / T.batida)));
  const lf = t - batida * T.batida;
  const Visual = VISUAIS[n.visual];
  const palco = noGancho ? 0 : noFecho ? 1 - ci(f, T.fecho, T.fecho + 12, 0, 1) : ci(t, 0, 10, 0, 1);
  const ff = f - T.fecho;
  return (
    <AbsoluteFill style={{background: INK, color: PAPER, fontFamily: 'MotionSans, sans-serif'}}>
      <div style={{position: 'absolute', top: 150, left: 70, right: 70, display: 'flex', alignItems: 'center', gap: 16, fontSize: 24, letterSpacing: 3}}>
        <span style={{width: 18, height: 18, borderRadius: 18, background: n.cor}} />{n.serie}
      </div>
      <div style={{position: 'absolute', top: 205, left: 70, right: 70, display: 'flex', gap: 10}}>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{flex: 1, height: 6, borderRadius: 6, background: '#ffffff22', overflow: 'hidden'}}>
          <div style={{height: '100%', background: n.cor, width: `${ci(t, i * T.batida, (i + 1) * T.batida, 0, 100)}%`}} /></div>)}
      </div>

      {noGancho && <div style={{position: 'absolute', top: 520, left: 70, right: 70, opacity: 1 - ci(f, T.gancho - 8, T.gancho, 0, 1)}}>
        {n.gancho.map((l, i) => <Linha key={l} f={f} atraso={i * 7} tamanho={150}>{i === n.gancho.length - 1 ? <span style={{color: n.cor}}>{l}</span> : l}</Linha>)}
        <div style={{marginTop: 60, fontSize: 46, lineHeight: 1.2, opacity: ci(f, 28, 40, 0, 1)}}>{n.pergunta}</div>
      </div>}

      <div style={{position: 'absolute', top: 310, left: 70, width: 940, height: 760, opacity: palco}}>
        <svg width="940" height="760" viewBox="0 0 940 760" style={{fontFamily: 'MotionSans, sans-serif', overflow: 'visible'}}>
          {!noGancho && <Visual t={Math.min(t, T.fecho - T.gancho)} cor={n.cor} />}
        </svg>
      </div>
      <div style={{position: 'absolute', top: 1100, width: '100%', textAlign: 'center', fontSize: 20, letterSpacing: 4, opacity: palco * .45}}>ILUSTRAÇÃO · EXEMPLO FICTÍCIO</div>

      {!noGancho && !noFecho && <div key={batida} style={{position: 'absolute', top: 1190, left: 80, right: 80, textAlign: 'center', fontSize: 62, lineHeight: 1.18, letterSpacing: -1.5,
        opacity: Math.min(ci(lf, 0, 9, 0, 1), 1 - ci(lf, T.batida - 6, T.batida, 0, batida === 3 ? 0 : 1)), transform: `translateY(${(1 - ease(lf, 0, 12)) * 30}px)`}}>
        {marcar(n.batidas[batida], n.cor)}
      </div>}

      {noFecho && <div style={{position: 'absolute', top: 600, left: 70, right: 70, textAlign: 'center'}}>
        {n.fecho.map((l, i) => <Linha key={l} f={ff} atraso={6 + i * 9} tamanho={104}>{marcar(l, n.cor)}</Linha>)}
        <div style={{display: 'inline-block', marginTop: 90, padding: '30px 44px', borderRadius: 100, background: n.cor, color: INK, fontSize: 28, letterSpacing: 2, transform: `scale(${pop(ff, 30)})`}}>{n.cta} ↗</div>
      </div>}
      <Audio src={staticFile('trilha-nichos.wav')} volume={.6} />
    </AbsoluteFill>
  );
};
