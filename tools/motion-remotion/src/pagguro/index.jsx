// Comerciais da Pagguro Tech. Guias: 10 (motion promocional), 15 e 32 (estrutura de comercial), 39 (briefing sem fato inventado).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, delayRender, continueRender} from 'remotion';
import {Grao} from '../marketing/comum';
import {Fundo} from './comum';
import {pecas, Roteiro, FRAMES} from './pecas';

// Fontes do site (Space Grotesk + Inter) pelo mesmo endereço que ele usa. Sem rede, cai na MotionSans.
if (typeof document !== 'undefined') {
  const h = delayRender('Fontes da Pagguro Tech');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap';
  const fim = () => continueRender(h);
  link.onload = () => Promise.all(['700 20px "Space Grotesk"', '500 20px "Space Grotesk"', '400 20px Inter', '600 20px Inter'].map((x) => document.fonts.load(x, 'ação ✓'))).then(fim, fim);
  link.onerror = fim;
  document.head.appendChild(link);
}

export {pecas, FRAMES};
export const Pagguro = ({id}) => {
  const f = useCurrentFrame();
  const {cenas} = pecas.find((p) => p.id === id);
  return <AbsoluteFill><Fundo f={f} /><Roteiro f={f} cenas={cenas} /><Grao o={.035} /><Audio src={staticFile('trilha-pagguro.wav')} volume={.55} /></AbsoluteFill>;
};
