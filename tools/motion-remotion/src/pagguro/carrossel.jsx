// Carrossel de feed 1080×1350 da Pagguro Tech: "Seu melhor post merece uma segunda versão".
// Um slide por quadro (0 a 4); renderizar com --height=1350. Dica de conteúdo sem números: o gráfico é ilustração e leva selo.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, T, B, Logo} from './comum';

const caps = {fontFamily: B, fontWeight: 600, letterSpacing: 5, textTransform: 'uppercase'};
const M = 80, TOTAL = 5;
const Selo = ({children}) => <span style={{...caps, letterSpacing: 3, fontSize: 20, color: C.cinza, border: `2px solid ${C.borda}`, borderRadius: 100, padding: '8px 18px'}}>{children}</span>;

const Moldura = ({n, children}) => (
  <AbsoluteFill style={{background: C.bg, color: C.papel, fontFamily: B}}>
    <svg width="1080" height="1350" style={{position: 'absolute'}}><circle cx={n % 2 ? 140 : 940} cy={n % 2 ? 1200 : 160} r={480} fill="none" stroke={C.lar} strokeOpacity=".14" strokeWidth="2" /></svg>
    <div style={{position: 'absolute', left: M, right: M, top: 70, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Logo size={58} /><div style={{fontFamily: T, fontWeight: 700, fontSize: 36, letterSpacing: -1}}>pagguro<span style={{fontWeight: 500}}>tech</span></div></div>
      <div style={{...caps, fontSize: 22, color: C.claro}}>Conteúdo · {n + 1}/{TOTAL}</div>
    </div>
    <div style={{position: 'absolute', left: M, right: M, top: 190, bottom: 150, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>{children}</div>
    <div style={{position: 'absolute', left: M, right: M, bottom: 66, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 26, color: C.suave}}>
      <span>@paggurotech</span>
      <span style={{display: 'flex', gap: 10}}>{Array.from({length: TOTAL}, (_, i) => <i key={i} style={{width: i === n ? 34 : 12, height: 12, borderRadius: 12, background: i === n ? C.lar : C.borda}} />)}</span>
      <span style={{color: n < TOTAL - 1 ? C.papel : C.suave, fontWeight: 600}}>{n < TOTAL - 1 ? 'Arraste ›' : 'Salve para usar'}</span>
    </div>
  </AbsoluteFill>
);

const Passo = ({num, titulo, texto, children}) => (
  <>
    <div style={{fontFamily: T, fontWeight: 700, fontSize: 150, lineHeight: 1, color: C.lar, letterSpacing: -5}}>{num}</div>
    <div style={{fontFamily: T, fontWeight: 700, fontSize: 76, lineHeight: 1.06, letterSpacing: -2.4, marginTop: 14}}>{titulo}</div>
    <div style={{fontSize: 36, lineHeight: 1.4, color: C.suave, marginTop: 26}}>{texto}</div>
    <div style={{marginTop: 46}}>{children}</div>
  </>
);

const barras = [.42, .5, .38, .9, .46, .55, .4];
const slides = [
  () => (
    <>
      <div style={{...caps, fontSize: 26, color: C.claro}}>Conteúdo orgânico</div>
      <div style={{fontFamily: T, fontWeight: 700, fontSize: 118, lineHeight: 1.02, letterSpacing: -4, marginTop: 30}}>Seu melhor post merece uma <span style={{color: C.lar}}>segunda versão.</span></div>
      <div style={{fontSize: 40, lineHeight: 1.4, color: C.suave, marginTop: 40}}>Quatro passos para repetir o que funcionou, sem repetir o post.</div>
    </>
  ),
  () => (
    <Passo num="1" titulo="Ache o post acima da sua média." texto="Abra os Insights e compare cada post com a média do seu perfil, não com a dos outros.">
      <div style={{background: C.card, border: `2px solid ${C.borda}`, borderRadius: 28, padding: '30px 34px 26px', position: 'relative'}}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, height: 230, position: 'relative'}}>
          {barras.map((h, i) => <div key={i} style={{flex: 1, height: `${h * 100}%`, borderRadius: '12px 12px 0 0', background: h > .8 ? C.lar : '#3A3F48'}} />)}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: '48%', borderTop: `3px dashed ${C.suave}`}} />
          <span style={{position: 'absolute', right: 0, bottom: '50%', fontSize: 24, fontWeight: 600, color: C.suave}}>sua média</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20}}><span style={{fontSize: 26, color: C.suave}}>Últimos posts</span><Selo>Ilustração</Selo></div>
      </div>
    </Passo>
  ),
  () => (
    <Passo num="2" titulo="Escreva a mensagem em uma frase." texto="Não o tema, a mensagem: o que a pessoa entendeu ao ver o post. Se não cabe em uma frase, ainda não está claro o que funcionou.">
      <div style={{background: C.papel, color: '#16181D', borderRadius: 28, padding: '34px 38px'}}>
        <div style={{...caps, fontSize: 21, letterSpacing: 3, color: C.escuro}}>A mensagem do post</div>
        <div style={{height: 14, borderRadius: 7, background: '#16181D', opacity: .85, marginTop: 24, width: '92%'}} />
        <div style={{height: 14, borderRadius: 7, background: '#16181D', opacity: .35, marginTop: 18, width: '58%'}} />
      </div>
    </Passo>
  ),
  () => (
    <Passo num="3" titulo="Refaça mudando uma coisa só." texto="Mesma mensagem, outra versão. Mudando uma coisa por vez, dá para saber o que fez diferença.">
      <div style={{display: 'flex', gap: 18}}>
        {['Outra abertura', 'Outro exemplo', 'Outro formato'].map((x, i) => <div key={x} style={{flex: 1, textAlign: 'center', padding: '30px 10px', borderRadius: 24, fontSize: 30, fontWeight: 600, background: i === 0 ? C.lar : C.card, color: i === 0 ? C.bg : C.papel, border: `2px solid ${i === 0 ? C.lar : C.borda}`}}>{x}</div>)}
      </div>
    </Passo>
  ),
  () => (
    <>
      <Passo num="4" titulo="Compare e repita." texto="Foi acima da média de novo? Continue nessa mensagem. Repetir não garante resultado; mostra o que o seu público quer ouvir de você." />
      <div style={{background: C.card, border: `2px solid ${C.lar}`, borderRadius: 30, padding: '34px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20}}>
        <div><div style={{fontSize: 30, color: C.suave}}>Quer organizar o conteúdo da sua empresa?</div><div style={{fontFamily: T, fontWeight: 700, fontSize: 50, letterSpacing: -1.5, marginTop: 8}}>Diagnóstico Parcial <span style={{color: C.lar}}>gratuito</span></div><div style={{fontSize: 28, color: C.suave, marginTop: 8}}>pelo WhatsApp · paggurotech.github.io</div></div>
        <Logo size={130} />
      </div>
    </>
  ),
];

export const Carrossel = ({n}) => { const S = slides[Math.min(n, TOTAL - 1)]; return <Moldura n={Math.min(n, TOTAL - 1)}><S /></Moldura>; };
