// Vídeo 6 — estilos "linhas" e "pontos" do guia 11 (um tema, quatro estilos): SVG com animação
// de traço e pontos determinísticos (sem Math.random). Mostra o caminho de uma pessoa do primeiro
// contato até participar da comunidade. Sem números: a proporção de pontos é só ilustrativa.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ci, ease, pop, mix, Mascara, Wipe, Pilula, Grao, fonte} from './comum';

const NOITE = '#0B1020', LINHA = '#E8ECFF', CIANO = '#5AD1FF', OURO = '#FFD166';
const ponto = (u) => [540 + 260 * Math.sin(u * 4 * Math.PI), 400 + u * 1040];
const ETAPAS = [
  [.125, 'DESCOBRE', 'um conteúdo útil aparece'],
  [.375, 'VOLTA', 'encontra você com constância'],
  [.625, 'CONFIA', 'vê você responder e explicar'],
  [.875, 'PARTICIPA', 'ganha espaço para falar'],
];
const N = 44;

export const Linhas = ({f}) => {
  const revela = ci(f, 16, 400, 0, .9);
  const tracos = [];
  for (let u = 0; u <= revela; u += .004) tracos.push(ponto(u).join(','));
  const pontos = [];
  for (let i = 0; i < N; i++) {
    const para = i < 16 ? 0 : i < 28 ? 1 : i < 37 ? 2 : 3;
    const teto = ETAPAS[para][0];
    const u = Math.min(teto, Math.max(0, revela + ci(f, 400, 440, 0, .14) - .015 - (i % 11) * .011));
    const [x, y] = ponto(u), chegou = ci(u, teto - .03, teto, 0, 1);
    const ang = i * 2.39996, raio = (30 + (i % 5) * 13) * chegou;
    pontos.push(<circle key={i} cx={x + Math.cos(ang) * raio} cy={y + Math.sin(ang) * raio * .7} r={para === 3 ? 9 : 7} fill={para === 3 ? OURO : CIANO} opacity={u > 0 ? (para === 3 ? 1 : .75) : 0} />);
  }
  const lf = f - 450;
  return <AbsoluteFill style={{background: NOITE, color: LINHA, fontFamily: fonte}}>
    <div style={{position: 'absolute', top: 160, left: 70, right: 70, fontSize: 68, lineHeight: 1.1, letterSpacing: -2.5}}>
      <Mascara f={f} atraso={2}>De desconhecido</Mascara><Mascara f={f} atraso={8}>a <span style={{color: OURO}}>membro</span>.</Mascara></div>
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, fontFamily: fonte}}>
      <polyline points={Array.from({length: 226}, (_, k) => ponto(k * .004).join(',')).join(' ')} fill="none" stroke={LINHA} strokeWidth="3" strokeDasharray="4 14" opacity=".18" />
      <polyline points={tracos.join(' ')} fill="none" stroke={LINHA} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {ETAPAS.map(([u, nome, sub], i) => {
        const [x, y] = ponto(u), on = revela >= u, quando = 16 + (u / .9) * 384, p = pop(f, quando);
        const esq = x > 540, tx = esq ? x - 150 : x + 150, cor = i === 3 ? OURO : CIANO;
        return <g key={nome} opacity={on ? 1 : .25}>
          <circle cx={x} cy={y} r={mix(14, 110, on ? p : 0)} fill="none" stroke={cor} strokeWidth="3" opacity={on ? .5 : 0} />
          <circle cx={x} cy={y} r="16" fill={on ? cor : NOITE} stroke={cor} strokeWidth="5" />
          <g opacity={on ? p : 0} transform={`translate(${(1 - p) * (esq ? 40 : -40)} 0)`}>
            <text x={tx} y={y - 4} fontSize="58" fill={cor} textAnchor={esq ? 'end' : 'start'}>{i + 1}. {nome}</text>
            <text x={tx} y={y + 44} fontSize="29" fill={LINHA} opacity=".85" textAnchor={esq ? 'end' : 'start'}>{sub}</text>
          </g>
        </g>;
      })}
      {pontos}
    </svg>
    <div style={{position: 'absolute', top: 1450, left: 70, right: 70, textAlign: 'center', fontSize: 40, lineHeight: 1.25, opacity: ci(f, 395, 410, 0, 1)}}>Nem todo mundo segue até o fim.<br /><span style={{color: OURO}}>E tudo bem.</span></div>
    {f >= 450 && <Wipe f={lf} dur={12} de="baixo"><AbsoluteFill style={{background: CIANO, color: NOITE}}>
      <div style={{position: 'absolute', top: 500, left: 70, fontSize: 124, lineHeight: 1.03, letterSpacing: -6}}>
        <Mascara f={lf} atraso={8}>Cada etapa</Mascara><Mascara f={lf} atraso={14}>pede um</Mascara><Mascara f={lf} atraso={20}>conteúdo</Mascara><Mascara f={lf} atraso={26} style={{color: '#fff'}}>diferente.</Mascara></div>
      <div style={{position: 'absolute', top: 1280, left: 70}}><Pilula f={lf} atraso={44} fundo={NOITE} cor={LINHA}>SALVE O MAPA ↗</Pilula></div>
    </AbsoluteFill></Wipe>}
    <Grao />
  </AbsoluteFill>;
};
