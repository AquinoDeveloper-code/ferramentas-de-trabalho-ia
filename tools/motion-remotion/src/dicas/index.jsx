// Leva de dicas de marketing em três formatos: Reels (18 s), Stories (2 telas de 8 s) e carrossel de Feed (5 imagens 4:5).
// Conteúdo em dados.json, com base nos guias do repositório; cada dica usa a paleta de um guia de estilo.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {ci, ease, pop, marcar, Grao} from '../marketing/comum';
import dados from './dados.json';

export const dicas = dados.dicas;
export const REEL = 540, STORY = 240, SLIDES = 5;
const M = 84;
const fam = (e) => e.fonte === 'grotesk' ? '"Space Grotesk", MotionSans, sans-serif' : 'MotionSans, sans-serif';
const corpo = 'Inter, MotionSans, sans-serif';

const Deco = ({e, f, w, h}) => {
  const s = {position: 'absolute', inset: 0};
  const d = Math.sin(f / 70) * 20;
  if (e.deco === 'faixa') return <svg width={w} height={h} style={s}><polygon points={`${w * .55 + d},0 ${w},0 ${w},${h * .2} `} fill={e.acento} /><polygon points={`0,${h * .86} ${w * .5 - d},${h} 0,${h}`} fill={e.acento} opacity=".9" /></svg>;
  if (e.deco === 'pontos') return <svg width={w} height={h} style={s}><defs><pattern id="p" width="54" height="54" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3" fill={e.borda} /></pattern></defs><rect width={w} height={h} fill="url(#p)" /><circle cx={w - 90} cy={150 + d} r="210" fill={e.acento} opacity=".12" /></svg>;
  if (e.deco === 'linhas') return <svg width={w} height={h} style={s}>{Array.from({length: 9}, (_, i) => <line key={i} x1="0" x2={w} y1={h * (i + 1) / 10 + d / 2} y2={h * (i + 1) / 10 - 60 + d / 2} stroke={e.borda} strokeWidth="2" />)}</svg>;
  if (e.deco === 'circulos') return <svg width={w} height={h} style={s}><circle cx={w - 60} cy={120 + d} r="330" fill={e.cartao} /><circle cx="60" cy={h - 120 - d} r="260" fill="none" stroke={e.borda} strokeWidth="4" /></svg>;
  if (e.deco === 'blocos') return <svg width={w} height={h} style={s}><rect x={w - 250} y="0" width="250" height="150" fill={e.fg} /><circle cx={w - 125} cy="225" r="75" fill={e.acento} /><rect x="0" y={h - 130} width={w * .42 + d} height="130" fill={e.acento} /></svg>;
  return <svg width={w} height={h} style={s}><defs><pattern id="g" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M90 0H0V90" fill="none" stroke={e.borda} strokeWidth="2" /></pattern></defs><rect width={w} height={h} fill="url(#g)" opacity=".7" /></svg>;
};

const Fundo = ({e, f, w = 1080, h = 1920}) => <AbsoluteFill style={{background: e.bg}}><Deco e={e} f={f} w={w} h={h} /></AbsoluteFill>;
const Sobe = ({f, a = 0, children, style}) => { const p = ease(f, a, a + 16); return <div style={{opacity: p, transform: `translateY(${(1 - p) * 40}px)`, ...style}}>{children}</div>; };
const Rotulo = ({e, children}) => <span style={{display: 'inline-block', background: e.acento, color: e.sobre, fontFamily: corpo, fontWeight: 600, fontSize: 30, letterSpacing: 4, textTransform: 'uppercase', padding: '12px 24px', borderRadius: 100}}>{children}</span>;
const Tit = ({e, size, children, style}) => <div style={{fontFamily: fam(e), fontWeight: 700, fontSize: e.fonte === 'sans' ? size * .86 : size, lineHeight: 1.08, letterSpacing: e.fonte === 'sans' ? -size * .035 : -size * .025, textTransform: e.caixa ? 'uppercase' : 'none', textWrap: 'balance', color: e.fg, ...style}}>{children}</div>;
const Txt = ({e, size = 44, children, style}) => <div style={{fontFamily: corpo, fontSize: size, lineHeight: 1.36, color: e.suave, textWrap: 'pretty', ...style}}>{children}</div>;
const Cartao = ({e, children, style}) => <div style={{background: e.cartao, border: `2px solid ${e.borda}`, borderRadius: 28, padding: 40, ...style}}>{children}</div>;
const Pilula = ({e, children, style}) => <div style={{display: 'inline-block', background: e.fg, color: e.bg, fontFamily: corpo, fontWeight: 600, fontSize: 38, padding: '26px 44px', borderRadius: 100, ...style}}>{children}</div>;
const Indice = ({e, i, size = 150}) => <div style={{fontFamily: fam(e), fontWeight: 700, fontSize: size, lineHeight: 1, color: e.acento}}>{i + 1}<span style={{fontSize: size * .36, color: e.suave}}> /3</span></div>;
const Seta = ({e, f}) => <svg width="70" height="90" viewBox="0 0 70 90" style={{transform: `translateY(${Math.sin(f / 7) * 10}px)`}}><path d="M35 6v72M10 52l25 28 25-28" fill="none" stroke={e.acento} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Cena = ({f, dur, children}) => <AbsoluteFill style={{opacity: ci(f, dur - 9, dur - 1, 1, 0)}}>{children}</AbsoluteFill>;
const Meio = ({top = 250, bottom = 430, children, alinhar = 'center'}) => <div style={{position: 'absolute', left: M, right: M, top, bottom, display: 'flex', flexDirection: 'column', justifyContent: alinhar}}><div>{children}</div></div>;
const trilha = (d, total) => <Audio src={staticFile(`trilha-mkt-${d.trilha}.wav`)} volume={(f) => .55 * ci(f, total - 24, total - 2, 1, 0)} />;

/* Reels: gancho → três pontos → fecho com chamada */
const TEMPO = [100, 110, 110, 110, 110];
export const Reel = ({id}) => {
  const f = useCurrentFrame();
  const d = dicas.find((x) => x.id === id), e = dados.estilos[d.estilo];
  let ini = 0, k = 0;
  while (k < TEMPO.length - 1 && f >= ini + TEMPO[k]) { ini += TEMPO[k]; k++; }
  const lf = f - ini, dur = k === TEMPO.length - 1 ? 999 : TEMPO[k];
  return (
    <AbsoluteFill>
      <Fundo e={e} f={f} />
      <Cena f={lf} dur={dur}>
        {k === 0 && <Meio><Sobe f={lf}><Rotulo e={e}>{d.rotulo}</Rotulo></Sobe><Sobe f={lf} a={5}><Tit e={e} size={118} style={{marginTop: 44}}>{marcar(d.gancho, e.acento)}</Tit></Sobe><Sobe f={lf} a={22}><Txt e={e} style={{marginTop: 50}}>Três passos, em poucos segundos.</Txt></Sobe></Meio>}
        {k >= 1 && k <= 3 && <Meio>
          <Sobe f={lf}><Indice e={e} i={k - 1} /></Sobe>
          <Sobe f={lf} a={6}><Tit e={e} size={92} style={{marginTop: 30}}>{d.pontos[k - 1].t}</Tit></Sobe>
          <Sobe f={lf} a={16}><Cartao e={e} style={{marginTop: 50}}><Txt e={e} size={46} style={{color: e.fg}}>{d.pontos[k - 1].d}</Txt></Cartao></Sobe>
        </Meio>}
        {k === 4 && <Meio><Sobe f={lf}><Tit e={e} size={108}>{marcar(d.fecho, e.acento)}</Tit></Sobe><div style={{marginTop: 70, transform: `scale(${pop(lf, 26)})`, transformOrigin: 'left center'}}><Pilula e={e}>{d.cta}</Pilula></div></Meio>}
      </Cena>
      {k >= 1 && k <= 3 && <div style={{position: 'absolute', left: M, right: M, top: 250, display: 'flex', gap: 14}}>{[0, 1, 2].map((i) => <div key={i} style={{flex: 1, height: 10, borderRadius: 5, background: e.borda, overflow: 'hidden'}}><div style={{height: '100%', background: e.acento, width: `${i < k - 1 ? 100 : i === k - 1 ? ci(lf, 0, TEMPO[k], 0, 100) : 0}%`}} /></div>)}</div>}
      <Grao o={.03} />{trilha(d, REEL)}
    </AbsoluteFill>
  );
};

/* Stories: área segura no topo (270) e embaixo (380); o vão abaixo da seta é para o sticker */
export const Story = ({id, tela}) => {
  const f = useCurrentFrame();
  const d = dicas.find((x) => x.id === id), e = dados.estilos[d.estilo], s = d.story;
  return (
    <AbsoluteFill>
      <Fundo e={e} f={f} />
      <Meio top={290} bottom={380} alinhar="flex-start">
        <Sobe f={f}><Rotulo e={e}>{d.rotulo}</Rotulo></Sobe>
        {tela === 1 ? <>
          <Sobe f={f} a={5}><Tit e={e} size={96} style={{marginTop: 44}}>{s.pergunta}</Tit></Sobe>
          <Sobe f={f} a={26} style={{marginTop: 70, display: 'flex', alignItems: 'center', gap: 26}}><Seta e={e} f={f} /><Txt e={e} size={46} style={{color: e.fg, fontWeight: 600}}>Vote aqui embaixo</Txt></Sobe>
        </> : <>
          <Sobe f={f} a={5}><Tit e={e} size={84} style={{marginTop: 40}}>{s.resumo}</Tit></Sobe>
          <Sobe f={f} a={14}><Cartao e={e} style={{marginTop: 40, padding: '30px 36px'}}>{s.itens.map((t, i) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '14px 0', opacity: ease(f, 22 + i * 12, 34 + i * 12)}}><span style={{flex: 'none', width: 56, height: 56, borderRadius: 56, background: e.acento, color: e.sobre, fontFamily: fam(e), fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</span><Txt e={e} size={44} style={{color: e.fg, fontWeight: 600}}>{t}</Txt></div>)}</Cartao></Sobe>
          <Sobe f={f} a={66} style={{marginTop: 54, display: 'flex', alignItems: 'center', gap: 26}}><Seta e={e} f={f} /><Txt e={e} size={46} style={{color: e.fg, fontWeight: 600}}>{s.chamada}</Txt></Sobe>
        </>}
      </Meio>
      <Grao o={.03} />{trilha(d, STORY)}
    </AbsoluteFill>
  );
};

/* Feed: carrossel 4:5, uma imagem por frame (0 a 4) */
export const Feed = ({id}) => {
  const n = useCurrentFrame();
  const d = dicas.find((x) => x.id === id), e = dados.estilos[d.estilo];
  return (
    <AbsoluteFill>
      <Fundo e={e} f={0} w={1080} h={1350} />
      <Meio top={170} bottom={190}>
        {n === 0 && <><Rotulo e={e}>{d.rotulo}</Rotulo><Tit e={e} size={116} style={{marginTop: 44}}>{marcar(d.gancho, e.acento)}</Tit><Txt e={e} style={{marginTop: 46}}>Três passos. Arraste para ver →</Txt></>}
        {n >= 1 && n <= 3 && <><Indice e={e} i={n - 1} size={140} /><Tit e={e} size={90} style={{marginTop: 26}}>{d.pontos[n - 1].t}</Tit><Cartao e={e} style={{marginTop: 44}}><Txt e={e} size={46} style={{color: e.fg}}>{d.pontos[n - 1].d}</Txt></Cartao></>}
        {n === 4 && <><Tit e={e} size={108}>{marcar(d.fecho, e.acento)}</Tit><Pilula e={e} style={{marginTop: 60}}>{d.cta}</Pilula></>}
      </Meio>
      <div style={{position: 'absolute', left: M, right: M, bottom: 84, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12}}>{Array.from({length: SLIDES}, (_, i) => <span key={i} style={{width: i === n ? 46 : 14, height: 14, borderRadius: 14, background: i === n ? e.acento : e.borda}} />)}<span style={{marginLeft: 18, fontFamily: corpo, fontWeight: 600, fontSize: 30, color: e.suave}}>{n + 1}/{SLIDES}</span></div>
    </AbsoluteFill>
  );
};
