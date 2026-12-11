// Vídeo 2 — estilo "motion promocional vermelho e preto" (guia 10): fundos alternados,
// celular como elemento recorrente que gira entre cenas, texto grande com ênfase por cor.
// Técnica do guia 16: match cut (o celular mantém a posição na troca de cena) e wipe.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ci, ease, pop, mix, marcar, Mascara, Cenas, Pilula, Celular, Grao, fonte} from './comum';

const VERM = '#E52535', PRETO = '#111114', BRANCO = '#FFFFFF';
const ZONAS = [[150, 150], [372, 76], [470, 196]]; // [topo, altura] do destaque dentro do celular

function Perfil({zona, f, cor}) {
  return <>
    <div style={{position: 'absolute', top: 70, left: 30, width: 92, height: 92, borderRadius: 92, background: '#11111422'}} />
    <div style={{position: 'absolute', top: 84, left: 144, width: 190, height: 22, borderRadius: 11, background: '#111114'}} />
    <div style={{position: 'absolute', top: 122, left: 144, width: 120, height: 16, borderRadius: 8, background: '#11111440'}} />
    {[0, 1, 2].map((l) => <div key={l} style={{position: 'absolute', top: 186 + l * 36, left: 30, width: [330, 280, 170][l], height: 18, borderRadius: 9, background: zona === 0 ? '#111114' : '#11111440'}} />)}
    <div style={{position: 'absolute', top: 386, left: 30, right: 30, height: 50, borderRadius: 14, background: zona === 1 ? cor : '#11111422'}} />
    {[0, 1, 2].map((c) => <div key={c} style={{position: 'absolute', top: 484, left: 30 + c * 128, width: 118, height: 168, borderRadius: 14, background: zona === 2 ? cor : '#11111430', opacity: zona === 2 ? 1 - c * .25 : 1}} />)}
    {[0, 1, 2, 3, 4, 5].map((c) => <div key={c} style={{position: 'absolute', top: 690 + Math.floor(c / 3) * 128, left: 30 + (c % 3) * 128, width: 118, height: 118, borderRadius: 10, background: '#11111418'}} />)}
    {zona !== null && <div style={{position: 'absolute', left: 14, right: 14, top: ZONAS[zona][0], height: ZONAS[zona][1], borderRadius: 20, border: `6px solid ${cor}`, boxSizing: 'border-box',
      opacity: ci(f, 16, 24, 0, 1), transform: `scale(${1 + .03 * Math.sin(f * .25)})`}} />}
  </>;
}

const Passo = (n, zona, texto, fundo) => ({f}) => {
  const claro = fundo === VERM, giro = zona % 2 ? 5 : -5, p = ease(f, 0, 22);
  return <AbsoluteFill style={{background: fundo, color: BRANCO}}>
    <div style={{position: 'absolute', top: 250, left: 70, fontSize: 380, lineHeight: 1, letterSpacing: -20, color: claro ? PRETO : VERM, opacity: .9, transform: `translateY(${(1 - pop(f, 6)) * -200}px)`}}>{n}</div>
    <Celular w={452} h={960} borda={claro ? PRETO : '#2A2A30'} fundo={BRANCO} style={{position: 'absolute', left: 520, top: 240, transform: `rotate(${mix(-giro, giro, p)}deg)`}}>
      <Perfil zona={zona} f={f} cor={VERM} />
    </Celular>
    <div style={{position: 'absolute', top: 1260, left: 70, right: 70, fontSize: 66, lineHeight: 1.14, letterSpacing: -2, opacity: ci(f, 14, 24, 0, 1), transform: `translateY(${(1 - ease(f, 14, 30)) * 40}px)`}}>{marcar(texto, claro ? PRETO : VERM)}</div>
  </AbsoluteFill>;
};

const Abre = ({f}) => <AbsoluteFill style={{background: VERM, color: BRANCO}}>
  <div style={{position: 'absolute', top: 330, left: 70, fontSize: 150, lineHeight: 1, letterSpacing: -7}}>
    <Mascara f={f} atraso={2}>Seu perfil</Mascara><Mascara f={f} atraso={8}>é uma</Mascara><Mascara f={f} atraso={14} style={{color: PRETO}}>vitrine.</Mascara></div>
  <div style={{position: 'absolute', top: 860, left: 70, fontSize: 44, opacity: ci(f, 30, 42, 0, 1)}}>3 ajustes antes de pedir mais alcance</div>
  <Celular w={452} h={960} borda={PRETO} fundo={BRANCO} style={{position: 'absolute', left: 520, top: mix(1920, 1040, pop(f, 20)), transform: `rotate(${mix(24, 5, pop(f, 20))}deg)`}}><Perfil zona={null} f={f} cor={VERM} /></Celular>
</AbsoluteFill>;

const Fecha = ({f}) => <AbsoluteFill style={{background: VERM, color: BRANCO}}>
  <div style={{position: 'absolute', top: 470, left: 70, fontSize: 138, lineHeight: 1.02, letterSpacing: -6}}>
    <Mascara f={f} atraso={8}>Visita sem</Mascara><Mascara f={f} atraso={14}>direção</Mascara><Mascara f={f} atraso={20} style={{color: PRETO}}>vai embora.</Mascara></div>
  <div style={{position: 'absolute', top: 1080, left: 70, right: 70, fontSize: 42, lineHeight: 1.3, opacity: ci(f, 36, 48, 0, 1)}}>Conteúdo traz a pessoa. O perfil decide se ela fica.</div>
  <div style={{position: 'absolute', top: 1310, left: 70}}><Pilula f={f} atraso={48} fundo={PRETO} cor={BRANCO}>REVISE SEU PERFIL HOJE ↗</Pilula></div>
</AbsoluteFill>;

const cenas = [Abre,
  Passo(1, 0, 'Bio que diz *o que você resolve* e para quem.', PRETO),
  Passo(2, 1, 'Um *próximo passo* claro: link ou mensagem.', VERM),
  Passo(3, 2, 'Fixe os posts que *explicam sua oferta*.', PRETO),
  Fecha];
export const Promo = ({f}) => <AbsoluteFill style={{fontFamily: fonte}}><Cenas f={f} dur={108} cenas={cenas} de={(i) => i % 2 ? 'direita' : 'esquerda'} /><Grao /></AbsoluteFill>;
