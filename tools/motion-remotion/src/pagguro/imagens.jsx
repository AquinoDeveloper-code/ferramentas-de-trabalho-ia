// Anúncios estáticos da Pagguro Tech (guia 19: mesma estrutura da referência, conteúdo e visual próprios).
// Com a prop `a` (quadro atual) os mesmos layouts viram vídeo vertical: os elementos entram um a um.
// Projeto: 1080×1920, um quadro por projeto (0 e 1). Oferta: 1080×1350 (renderizar com --height=1350).
import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import {C, T, B, Logo, milhar} from './comum';

const PAPEL = '#F6F4EE', TINTA = '#16181D', CINZA = '#4A4E57', LINHA = '#E3DED2';
const caps = {fontFamily: B, fontWeight: 600, letterSpacing: 5, textTransform: 'uppercase'};
// Sem `a` (imagem parada) tudo aparece inteiro.
const k = (a, t, d = 18) => a == null ? 1 : interpolate(a, [t, t + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const ent = (a, t, dy = 40) => ({opacity: k(a, t), transform: `translateY(${(1 - k(a, t)) * dy}px)`});
const pulso = (a, t) => a == null || a < t ? 1 : 1 + .05 * Math.max(0, Math.sin((a - t) / 90 * Math.PI * 2)) ** 6;
const Nome = ({size = 54, cor = TINTA}) => <div style={{fontFamily: T, fontWeight: 700, fontSize: size, letterSpacing: -size * .03, lineHeight: 1, color: cor}}>pagguro<span style={{fontWeight: 500}}>tech</span></div>;

const projetos = [
  {nome: 'Grupo de mídia', desc: '19.751 matérias com vídeo migradas, 96% sem falha', tela: 'Migração', numero: '19.751', sub: 'matérias com vídeo migradas', barra: 96, barraTxt: '96% sem falha', linhas: ['Matéria', 'Matéria', 'Matéria'], estado: 'migrada'},
  {nome: 'Plataforma do agro', desc: '1.519 fazendas em uma plataforma integrada ao SAP', tela: 'Fazendas', numero: '1.519', sub: 'fazendas na plataforma', barra: 100, barraTxt: 'Integrada ao SAP', linhas: ['Fazenda', 'Fazenda', 'Fazenda'], estado: 'no SAP'},
];

export const Projeto = ({n, a}) => {
  const p = projetos[Math.min(n, projetos.length - 1)];
  const alvo = Number(p.numero.replace('.', ''));
  return (
    <AbsoluteFill style={{background: PAPEL, color: TINTA, fontFamily: B}}>
      <div style={{position: 'absolute', left: 84, right: 84, top: 210, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, ...ent(a, 6)}}><Logo size={84} /><Nome /></div>
        <div style={{textAlign: 'right', ...ent(a, 20), transformOrigin: 'right center', transform: `translateY(${(1 - k(a, 20)) * 40}px) scale(${pulso(a, 330)})`}}>
          <div style={{...caps, fontSize: 22, color: CINZA}}>Diagnóstico Parcial</div>
          <div style={{fontFamily: T, fontWeight: 700, fontSize: 60, letterSpacing: -2, lineHeight: 1.05, color: C.escuro}}>Gratuito</div>
          <div style={{fontWeight: 600, fontSize: 28}}>pelo WhatsApp</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 84, right: 84, top: 420, fontFamily: T, fontWeight: 700, fontSize: 92, lineHeight: 1.04, letterSpacing: -3, ...ent(a, 38)}}>Experiência de projeto grande, no seu negócio.</div>
      <div style={{position: 'absolute', left: 310, top: 760, width: 460, height: 720, borderRadius: 62, border: `12px solid ${TINTA}`, background: '#FFFDF8', boxSizing: 'border-box', overflow: 'hidden', boxShadow: '0 30px 60px #16181D22', ...ent(a, 72, 160)}}>
        <div style={{width: 130, height: 30, borderRadius: 20, background: TINTA, margin: '16px auto 0'}} />
        <div style={{padding: '22px 28px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontFamily: T, fontWeight: 700, fontSize: 30}}>{p.tela}</span>
            <span style={{fontSize: 17, fontWeight: 600, background: LINHA, color: CINZA, padding: '6px 12px', borderRadius: 100}}>Tela ilustrativa</span>
          </div>
          <div style={{fontFamily: T, fontWeight: 700, fontSize: 96, letterSpacing: -4, lineHeight: 1, color: C.lar, marginTop: 30}}>{a == null ? p.numero : milhar(Math.round(k(a, 104, 60) * alvo))}</div>
          <div style={{fontSize: 25, color: CINZA, marginTop: 6}}>{p.sub}</div>
          <div style={{height: 16, borderRadius: 8, background: LINHA, marginTop: 24, overflow: 'hidden'}}><div style={{height: '100%', width: `${p.barra * k(a, 150, 50)}%`, background: C.lar}} /></div>
          <div style={{fontSize: 23, fontWeight: 600, marginTop: 10, opacity: k(a, 190)}}>{p.barraTxt}</div>
          <div style={{marginTop: 22}}>{p.linhas.map((l, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, border: `2px solid ${LINHA}`, borderRadius: 16, padding: '13px 16px', marginBottom: 10, ...ent(a, 206 + i * 14, 24)}}>
              <span style={{width: 8, height: 40, borderRadius: 4, background: C.lar}} />
              <span style={{flex: 1, fontWeight: 600, fontSize: 23}}>{l}</span>
              <span style={{fontSize: 19, fontWeight: 600, background: C.lar, color: C.bg, padding: '5px 12px', borderRadius: 100}}>✓ {p.estado}</span>
            </div>))}
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 84, right: 84, top: 1520, textAlign: 'center'}}>
        <div style={{...caps, fontSize: 22, color: CINZA, ...ent(a, 256, 24)}}>Projeto 0{n + 1} / 0{projetos.length}</div>
        <div style={{fontFamily: T, fontWeight: 700, fontSize: 50, letterSpacing: -1.5, marginTop: 14, ...ent(a, 268, 24)}}>{p.nome}</div>
        <div style={{fontSize: 32, color: CINZA, marginTop: 8, ...ent(a, 280, 24)}}>{p.desc}</div>
        <div style={{fontSize: 22, color: '#7A7E87', marginTop: 22, lineHeight: 1.35, opacity: k(a, 304)}}>Projeto em que Lucas Aquino, fundador da Pagguro Tech, atuou diretamente ou por meio de consultorias.</div>
      </div>
    </AbsoluteFill>
  );
};

export const Oferta = ({a}) => (
  <AbsoluteFill style={{background: C.bg, color: C.papel, fontFamily: B}}>
   <div style={{position: 'absolute', left: 0, top: a == null ? 0 : 285, width: 1080, height: 1350}}>
    <div style={{position: 'absolute', left: 84, right: 84, top: 84, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, ...ent(a, 6)}}><Logo size={70} /><Nome size={44} cor={C.papel} /></div>
      <div style={{...caps, fontSize: 24, color: C.suave, ...ent(a, 16)}}>Diagnóstico</div>
    </div>
    <div style={{position: 'absolute', right: 70, top: 190, opacity: k(a, 30, 24), transform: `scale(${.6 + .4 * k(a, 30, 30)}) translateY(${a == null ? 0 : Math.sin(a / 45) * 10}px)`}}><Logo size={400} /></div>
    <div style={{position: 'absolute', left: 84, right: 84, top: 590, fontFamily: T, fontWeight: 700, fontSize: 96, lineHeight: 1.04, letterSpacing: -3, ...ent(a, 64)}}>Descubra o que dá para automatizar <span style={{color: C.lar}}>primeiro.</span></div>
    <div style={{position: 'absolute', left: 84, right: 84, top: 920, fontSize: 38, lineHeight: 1.4, color: C.suave, ...ent(a, 104)}}>Automação, IA e conteúdo para empresas que querem crescer sem inchar o time.</div>
    <div style={{position: 'absolute', left: 84, right: 84, top: 1090, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: C.lar, color: C.bg, fontWeight: 600, fontSize: 38, padding: '26px 40px', borderRadius: 100, opacity: k(a, 140), transform: `scale(${(.8 + .2 * k(a, 140)) * pulso(a, 250)})`}}>
        Chamar no WhatsApp
        <svg width="40" height="40" viewBox="0 0 40 40"><path d="M20 5a15 15 0 0 0-12.7 23L5 35l7.3-2.2A15 15 0 1 0 20 5z" fill="none" stroke={C.bg} strokeWidth="3.4" strokeLinejoin="round" /></svg>
      </div>
      <div style={{textAlign: 'right', ...ent(a, 166)}}>
        <div style={{...caps, fontSize: 22, color: C.suave}}>Diagnóstico Parcial</div>
        <div style={{fontFamily: T, fontWeight: 700, fontSize: 62, letterSpacing: -2, lineHeight: 1.1}}>Gratuito</div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 84, right: 84, bottom: 84, borderTop: `2px solid ${C.borda}`, paddingTop: 22, display: 'flex', justifyContent: 'space-between', fontSize: 28, color: C.suave, opacity: k(a, 196)}}><span>paggurotech.github.io</span><span>@paggurotech</span></div>
   </div>
  </AbsoluteFill>
);
