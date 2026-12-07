// Leva de shorts sobre marketing digital, tráfego orgânico e comunidade.
// Cada vídeo aplica o estilo de um guia diferente de docs/guias.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {Azul} from './azul';
import {Promo} from './promo';
import {Tipo} from './tipo';
import {Interface} from './interface';
import {AntesDepois} from './antesdepois';
import {Linhas} from './linhas';

export const FRAMES = 540;
export const marketing = [
  {id: 'Mkt-organico', arquivo: '01-organico-nao-e-de-graca', Comp: Azul, trilha: 'a', guia: '09-motion-azul-e-branco'},
  {id: 'Mkt-perfil', arquivo: '02-perfil-vitrine', Comp: Promo, trilha: 'a', guia: '10-motion-promocional'},
  {id: 'Mkt-post', arquivo: '03-anatomia-do-post', Comp: Tipo, trilha: 'a', guia: '36-motion-tipografico-geometrico'},
  {id: 'Mkt-comunidade', arquivo: '04-comunidade-em-4-gestos', Comp: Interface, trilha: 'b', guia: '27-storyboard-motion-interface'},
  {id: 'Mkt-conversa', arquivo: '05-audiencia-ou-comunidade', Comp: AntesDepois, trilha: 'b', guia: '12-antes-e-depois'},
  {id: 'Mkt-caminho', arquivo: '06-de-desconhecido-a-membro', Comp: Linhas, trilha: 'b', guia: '11-um-tema-quatro-estilos'},
];

export const Mkt = ({id}) => {
  const f = useCurrentFrame();
  const {Comp, trilha} = marketing.find((m) => m.id === id);
  return <AbsoluteFill><Comp f={f} /><Audio src={staticFile(`trilha-mkt-${trilha}.wav`)} volume={.6} /></AbsoluteFill>;
};
