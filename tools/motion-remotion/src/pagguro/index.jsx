// Comerciais da Pagguro Tech. Guias: 10 (motion promocional), 15 e 32 (estrutura de comercial), 39 (briefing sem fato inventado).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, delayRender, continueRender} from 'remotion';
import {Grao} from '../marketing/comum';
import {Fundo} from './comum';
import {pecas as videos, Roteiro, FRAMES} from './pecas';
import {Projeto, Oferta} from './imagens';
import {cineticos, Cinetico} from './cinetico';
import {Agenda} from './agenda';
import {Carrossel, StoryAgente} from './carrossel';
import {Criativos} from './criativos';
import tempos from './criativos.tempos.json';

// As imagens entram como composições de 1080×1920; a oferta 4:5 é exportada com --height=1350.
const ANUNCIO = 540; // 18 s
const pecas = [...videos, {id: 'Pagguro-img-projeto', imagem: 'projeto'}, {id: 'Pagguro-img-oferta', imagem: 'oferta'},
  // Os mesmos anúncios em vídeo vertical, com entrada animada.
  {id: 'Pagguro-anuncio-projeto-01', anuncio: 'projeto', n: 0, frames: ANUNCIO}, {id: 'Pagguro-anuncio-projeto-02', anuncio: 'projeto', n: 1, frames: ANUNCIO}, {id: 'Pagguro-anuncio-oferta', anuncio: 'oferta', frames: ANUNCIO},
  // Tipografia cinética (uma ideia por batida).
  ...cineticos,
  // Comercial com personagem ilustrada e narração (ideias, Stories e cronograma), normal e acelerado.
  ...tempos.map((t) => ({id: t.id, criativos: t, frames: t.frames})),
  // Agenda Pagguro: Story (imagem), vídeo de 18 s e feed 4:5 (exportar com --height=1350).
  {id: 'Pagguro-agenda-story', agenda: 'story'}, {id: 'Pagguro-agenda-video', agenda: 'story', animado: true, frames: ANUNCIO}, {id: 'Pagguro-agenda-feed', agenda: 'feed'},
  // Carrossel de feed (um slide por quadro; exportar com --height=1350).
  {id: 'Pagguro-carrossel-repetir', carrossel: 'repetir'}, {id: 'Pagguro-carrossel-ia', carrossel: 'ia'}, {id: 'Pagguro-carrossel-agente', carrossel: 'agente'}, {id: 'Pagguro-carrossel-clinica', carrossel: 'clinica'}, {id: 'Pagguro-carrossel-pauta', carrossel: 'pauta'},
  // Story estático do hub agentes de IA (quadro 0 = arte final; quadro 1 = com a guia da figurinha).
  {id: 'Pagguro-story-agente', story: 'agente'}];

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
  const {cenas, imagem, anuncio, n, batidas, frames, criativos, agenda, animado} = pecas.find((p) => p.id === id);
  const serie = pecas.find((p) => p.id === id).carrossel;
  if (serie) return <Carrossel n={f} serie={serie} />;
  if (pecas.find((p) => p.id === id).story) return <StoryAgente guia={f === 1} />;
  if (agenda) return animado ? <AbsoluteFill><Agenda a={f} formato={agenda} /><Audio src={staticFile('trilha-pagguro.wav')} volume={(t) => .55 * Math.min(1, (ANUNCIO - t) / 30)} /></AbsoluteFill> : <Agenda formato={agenda} />;
  if (criativos) return <AbsoluteFill><Fundo f={f} /><Criativos f={f} dur={criativos.dur} /><Grao o={.035} /><Audio src={staticFile(criativos.audio)} /></AbsoluteFill>;
  if (batidas) return <AbsoluteFill><Cinetico f={f} batidas={batidas} /><Audio src={staticFile('trilha-pagguro-cinetico.wav')} volume={(t) => .6 * Math.min(1, (frames - t) / 30)} /></AbsoluteFill>;
  if (anuncio) return <AbsoluteFill>{anuncio === 'oferta' ? <Oferta a={f} /> : <Projeto n={n} a={f} />}<Audio src={staticFile('trilha-pagguro.wav')} volume={(t) => .55 * Math.min(1, (ANUNCIO - t) / 30)} /></AbsoluteFill>;
  if (imagem) return imagem === 'oferta' ? <Oferta /> : <Projeto n={f} />;
  return <AbsoluteFill><Fundo f={f} /><Roteiro f={f} cenas={cenas} /><Grao o={.035} /><Audio src={staticFile('trilha-pagguro.wav')} volume={.55} /></AbsoluteFill>;
};
