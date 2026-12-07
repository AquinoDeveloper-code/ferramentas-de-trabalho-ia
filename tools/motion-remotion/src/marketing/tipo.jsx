// Vídeo 3 — estilo "motion tipográfico e geométrico" (guia 36): tipografia de alto contraste,
// fundo escuro com um acento quente e um frio, formas simples, figura isométrica e cartões.
// Técnicas do guia 16: mask reveal, split text e wipe.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ci, ease, pop, mix, Mascara, Palavras, Cenas, Pilula, Grao, fonte} from './comum';

const ESC = '#101014', QUENTE = '#FF7A1A', FRIO = '#5AD1FF', CLARO = '#F4F1EA';
const Titulo = ({f, linhas, cor, tam = 150, topo = 360}) => <div style={{position: 'absolute', top: topo, left: 64, fontSize: tam, lineHeight: .98, letterSpacing: -7, color: cor}}>
  {linhas.map((l, i) => <Mascara key={l} f={f} atraso={6 + i * 6}>{l}</Mascara>)}</div>;
const Sub = ({f, texto, cor, dest, topo = 1330}) => <div style={{position: 'absolute', top: topo, left: 64, right: 64, fontSize: 52, lineHeight: 1.2, letterSpacing: -1, color: cor}}><Palavras f={f} atraso={34} texto={texto} cor={dest} /></div>;

const C0 = ({f}) => <AbsoluteFill style={{background: ESC}}>
  <Titulo f={f} linhas={['TODO', 'POST QUE']} cor={CLARO} tam={170} topo={520} />
  <Titulo f={f - 12} linhas={['FUNCIONA']} cor={QUENTE} tam={170} topo={860} />
  <div style={{position: 'absolute', top: 1130, left: 64, fontSize: 52, color: CLARO}}><Palavras f={f} atraso={40} texto="tem *3 partes.*" cor={FRIO} /></div>
</AbsoluteFill>;

const C1 = ({f}) => <AbsoluteFill style={{background: QUENTE}}>
  <Titulo f={f} linhas={['TEM', 'GANCHO']} cor={ESC} tam={190} />
  <svg width="1080" height="560" style={{position: 'absolute', top: 760}}>
    <circle cx={mix(-200, 230, pop(f, 20))} cy="280" r="150" fill={ESC} />
    <polygon points="0,-170 150,110 -150,110" fill={CLARO} transform={`translate(${mix(1300, 560, pop(f, 26))} 300) rotate(${f * 1.2})`} />
    <rect x="-130" y="-130" width="260" height="260" fill="none" stroke={ESC} strokeWidth="26" transform={`translate(880 ${mix(900, 280, pop(f, 32))}) rotate(${45 - f * .8})`} />
  </svg>
  <Sub f={f} texto="Uma promessa clara *na primeira linha.*" cor={ESC} dest={CLARO} topo={1380} />
</AbsoluteFill>;

function Cubo({f}) {
  const p = pop(f, 18), sobe = Math.sin(f * .07) * 14;
  return <svg width="1080" height="640" style={{position: 'absolute', top: 700}}><g transform={`translate(540 ${330 + sobe + (1 - p) * 500}) scale(${p})`}>
    <polygon points="0,-250 216,-125 0,0 -216,-125" fill={FRIO} />
    <polygon points="-216,-125 0,0 0,250 -216,125" fill={CLARO} />
    <polygon points="216,-125 0,0 0,250 216,125" fill={QUENTE} />
  </g></svg>;
}
const C2 = ({f}) => <AbsoluteFill style={{background: ESC}}>
  <Titulo f={f} linhas={['TEM', 'VALOR']} cor={CLARO} tam={190} /><Cubo f={f} />
  <Sub f={f} texto="Uma ideia que a pessoa *usa hoje.*" cor={CLARO} dest={FRIO} topo={1380} />
</AbsoluteFill>;

const C3 = ({f}) => <AbsoluteFill style={{background: FRIO}}>
  <Titulo f={f} linhas={['TEM', 'CONVITE']} cor={ESC} tam={180} />
  {['SALVAR', 'RESPONDER', 'ENVIAR'].map((t, i) => { const p = pop(f, 20 + i * 9); return (
    <div key={t} style={{position: 'absolute', left: 64 + i * 40, top: 790 + i * 150, width: 760, padding: '34px 40px', boxSizing: 'border-box', borderRadius: 22, background: i === 1 ? QUENTE : ESC, color: i === 1 ? ESC : CLARO,
      fontSize: 70, letterSpacing: -2, transform: `translateX(${(1 - p) * -1000}px) rotate(${(1 - p) * -8 + (i - 1) * 2}deg)`}}>{t}</div>); })}
  <Sub f={f} texto="Um pedido simples, *um só por post.*" cor={ESC} dest="#fff" topo={1380} />
</AbsoluteFill>;

const C4 = ({f}) => <AbsoluteFill style={{background: ESC}}>
  {['GANCHO.', 'VALOR.', 'CONVITE.'].map((t, i) => <Titulo key={t} f={f - i * 8} linhas={[t]} cor={[QUENTE, CLARO, FRIO][i]} tam={170} topo={420 + i * 190} />)}
  <div style={{position: 'absolute', top: 1090, left: 64, right: 64, fontSize: 44, lineHeight: 1.3, color: CLARO, opacity: ci(f, 40, 52, 0, 1)}}>Nessa ordem, em qualquer formato.</div>
  <div style={{position: 'absolute', top: 1300, left: 64}}><Pilula f={f} atraso={50} fundo={QUENTE} cor={ESC}>SALVE A ESTRUTURA ↗</Pilula></div>
</AbsoluteFill>;

export const Tipo = ({f}) => <AbsoluteFill style={{fontFamily: fonte}}><Cenas f={f} dur={108} cenas={[C0, C1, C2, C3, C4]} de={(i) => i % 2 ? 'baixo' : 'direita'} /><Grao /></AbsoluteFill>;
