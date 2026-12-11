// Vídeo 5 — "antes e depois" (guia 12): cada par mostra o antes curto e o depois mais longo,
// três pares e um resultado geral, como no storyboard do guia. Estética editorial com serifa
// do sistema. Técnicas do guia 16: wipe na virada e mask reveal nos títulos. Exemplos fictícios.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ci, ease, pop, mix, Mascara, Wipe, Pilula, Grao, fonte} from './comum';

const CREME = '#F1EADB', TINTA = '#22201C', CINZA = '#8B877E', VERDE = '#1F7A54';
const serifa = 'Georgia, "Times New Roman", serif';
// [início do antes, início do depois, fim]
const PARES = [
  {t: [60, 100, 190], onde: 'LEGENDA DO POST', antes: 'Post novo no ar! Confiram.', depois: 'Qual destas três dúvidas você quer que eu responda primeiro?', licao: 'Pergunte em vez de avisar.'},
  {t: [190, 230, 320], onde: 'RESPOSTA A UM COMENTÁRIO', antes: 'Valeu!', depois: 'Boa pergunta, Rafa. Você já testou desse jeito? Me conta como foi.', licao: 'Responda puxando conversa.'},
  {t: [320, 360, 450], onde: 'ÚLTIMA LINHA DO POST', antes: 'Compre agora.', depois: 'Quer o passo a passo? Responda “quero” que eu envio.', licao: 'Convide antes de vender.'},
];

const Cartao = ({cor, rotulo, texto, apagado}) => <div style={{position: 'absolute', top: 540, left: 80, right: 80, height: 620, borderRadius: 36, background: apagado ? '#E4DCCB' : '#FFFDF7', border: `5px solid ${cor}`, boxSizing: 'border-box', padding: 60}}>
  <div style={{display: 'inline-block', padding: '14px 28px', borderRadius: 40, background: cor, color: CREME, fontFamily: fonte, fontSize: 28, letterSpacing: 3}}>{rotulo}</div>
  <div style={{marginTop: 50, fontFamily: serifa, fontSize: apagado ? 76 : 66, lineHeight: 1.22, color: apagado ? CINZA : TINTA, fontStyle: apagado ? 'italic' : 'normal'}}>{texto}</div>
</div>;

function Par({par, f, n}) {
  const [a, d, fim] = par.t, virou = f >= d, ld = f - d;
  return <AbsoluteFill style={{background: CREME, color: TINTA}}>
    <div style={{position: 'absolute', top: 190, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', fontSize: 26, letterSpacing: 4, opacity: .65}}><span>{par.onde}</span><span>{n + 1}/3</span></div>
    <div style={{position: 'absolute', top: 300, left: 80, fontFamily: serifa, fontSize: 110, letterSpacing: -3, color: virou ? VERDE : CINZA}}>{virou ? 'Depois' : 'Antes'}</div>
    <Cartao cor={CINZA} rotulo="ANTES" texto={par.antes} apagado />
    {virou && <Wipe f={ld} dur={12}><div style={{position: 'absolute', inset: 0, background: CREME}} />
      <div style={{position: 'absolute', top: 190, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', fontSize: 26, letterSpacing: 4, opacity: .65}}><span>{par.onde}</span><span>{n + 1}/3</span></div>
      <div style={{position: 'absolute', top: 300, left: 80, fontFamily: serifa, fontSize: 110, letterSpacing: -3, color: VERDE}}>Depois</div>
      <Cartao cor={VERDE} rotulo="DEPOIS" texto={par.depois} /></Wipe>}
    <div style={{position: 'absolute', top: 1230, left: 80, right: 80, fontSize: 58, lineHeight: 1.15, letterSpacing: -2, color: VERDE, opacity: ci(ld, 16, 28, 0, 1), transform: `translateY(${(1 - ease(ld, 16, 34)) * 30}px)`}}>→ {par.licao}</div>
    <div style={{position: 'absolute', top: 1420, left: 80, display: 'flex', gap: 14}}>{[0, 1, 2].map((i) => <div key={i} style={{width: i === n ? 80 : 26, height: 12, borderRadius: 12, background: i <= n ? VERDE : '#22201C26'}} />)}</div>
  </AbsoluteFill>;
}

export const AntesDepois = ({f}) => {
  const n = PARES.findIndex((p) => f >= p.t[0] && f < p.t[2]);
  const lr = f - 450;
  return <AbsoluteFill style={{fontFamily: fonte, background: CREME}}>
    {f < 72 && <AbsoluteFill style={{background: TINTA, color: CREME}}>
      <div style={{position: 'absolute', top: 560, left: 80, fontFamily: serifa, fontSize: 132, lineHeight: 1.08, letterSpacing: -3}}>
        <Mascara f={f} atraso={2}>Mesmo post.</Mascara><Mascara f={f} atraso={12} style={{color: '#7FD3A8', fontStyle: 'italic'}}>Outra conversa.</Mascara></div>
      <div style={{position: 'absolute', top: 960, left: 80, fontSize: 38, letterSpacing: 1, opacity: ci(f, 26, 38, 0, .8)}}>3 trocas que transformam audiência em comunidade</div>
    </AbsoluteFill>}
    {n >= 0 && <Wipe f={f - PARES[n].t[0]} dur={10} de="baixo"><Par par={PARES[n]} f={f} n={n} /></Wipe>}
    {f >= 450 && <Wipe f={lr} dur={12} de="baixo"><AbsoluteFill style={{background: VERDE, color: CREME}}>
      <div style={{position: 'absolute', top: 520, left: 80, right: 80, fontFamily: serifa, fontSize: 104, lineHeight: 1.12, letterSpacing: -2}}>
        <Mascara f={lr} atraso={8}>Alcance traz</Mascara><Mascara f={lr} atraso={14}>gente.</Mascara><Mascara f={lr} atraso={26} style={{fontStyle: 'italic', color: '#FFE9A8'}}>Conversa faz</Mascara><Mascara f={lr} atraso={32} style={{fontStyle: 'italic', color: '#FFE9A8'}}>ficar.</Mascara></div>
      <div style={{position: 'absolute', top: 1270, left: 80}}><Pilula f={lr} atraso={46} fundo={CREME} cor={VERDE}>TESTE UMA TROCA ESTA SEMANA ↗</Pilula></div>
    </AbsoluteFill></Wipe>}
    <Grao o={.035} />
  </AbsoluteFill>;
};
