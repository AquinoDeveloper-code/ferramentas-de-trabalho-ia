// Pedido 43fb03 — "Atendimento ao cliente personalizado com IA e gerenciamento via app", 20 s vertical.
// Direção do guia 15 (comercial de produto): o celular é o objeto recorrente, fundos claros e escuros
// alternados, tipografia grande, pouco elemento por quadro e movimentos suaves de escala e posição.
// As telas são ilustrativas e levam o selo "Exemplo"; não há números nem clientes reais.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, spring, interpolate, Easing} from 'remotion';

export const FRAMES = 600;

const cor = {claro: '#F4F1EA', escuro: '#101114', tinta: '#15161A', papel: '#FFFFFF', destaque: '#3D7BFF', verde: '#2FBF71', cinza: '#8A8D96', bolha: '#E9EBF0', bolhaEsc: '#23252B'};
const clamp = (f, a, b, x, y, ease = Easing.inOut(Easing.cubic)) => interpolate(f, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
const pop = (f, d = 0, cfg = {damping: 18, stiffness: 140, mass: .8}) => spring({frame: Math.max(0, f - d), fps: 30, config: cfg});

function Titulo({f, linhas, d = 0, c, tam = 120, top = 200, alinha = 'left'}) {
  return (
    <div style={{position: 'absolute', top, left: 70, right: 70, textAlign: alinha}}>
      {linhas.map((t, i) => {
        const p = pop(f, d + i * 6);
        return (
          <div key={t} style={{overflow: 'hidden', paddingTop: 12, paddingBottom: 8, marginTop: -12}}>
            <div style={{fontSize: tam, lineHeight: 1.02, fontWeight: 900, letterSpacing: -4, color: c, transform: `translateY(${(1 - p) * 115}%)`}}>{t}</div>
          </div>
        );
      })}
    </div>
  );
}

// Legenda na faixa inferior, acima dos botões das redes.
function Legenda({f, texto, d = 0, escuro = false}) {
  const p = pop(f, d, {damping: 16, stiffness: 180, mass: .6});
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 1540, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
      <div style={{background: escuro ? cor.papel : cor.tinta, color: escuro ? cor.tinta : cor.papel, fontSize: 46, fontWeight: 700, lineHeight: 1.2, padding: '20px 32px', borderRadius: 18, textAlign: 'center'}}>{texto}</div>
    </div>
  );
}

function Selo() {
  return <div style={{position: 'absolute', top: 56, right: 22, background: cor.destaque, color: cor.papel, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: '6px 14px', borderRadius: 30, zIndex: 2}}>EXEMPLO</div>;
}

// Celular desenhado. Conteúdo da tela vem como children; tilt dá a perspectiva 2,5D.
function Celular({x, y, escala = 1, tilt = 0, giro = 0, children, sombra = .35}) {
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 440, height: 900, transform: `perspective(1800px) rotateY(${tilt}deg) rotateZ(${giro}deg) scale(${escala})`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 64, background: '#0A0A0C', boxShadow: `0 60px 120px rgba(0,0,0,${sombra})`, border: '3px solid #2E3036'}}/>
      <div style={{position: 'absolute', inset: 16, borderRadius: 50, background: cor.papel, overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: 14, left: '50%', marginLeft: -60, width: 120, height: 32, borderRadius: 20, background: '#0A0A0C', zIndex: 3}}/>
        {children}
      </div>
    </div>
  );
}

function Bolha({f, d, lado, texto, ia = false}) {
  const p = pop(f, d, {damping: 15, stiffness: 200, mass: .6});
  const dir = lado === 'dir';
  return (
    <div style={{display: 'flex', justifyContent: dir ? 'flex-end' : 'flex-start', marginBottom: 16, opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${.9 + p * .1})`, transformOrigin: dir ? '100% 100%' : '0 100%'}}>
      <div style={{maxWidth: 300, padding: '16px 20px', borderRadius: 24, fontSize: 25, lineHeight: 1.25, fontWeight: 500, background: dir ? cor.destaque : cor.bolha, color: dir ? cor.papel : cor.tinta, borderBottomRightRadius: dir ? 6 : 24, borderBottomLeftRadius: dir ? 24 : 6}}>
        {ia && <div style={{fontSize: 17, fontWeight: 700, letterSpacing: 1.5, opacity: .8, marginBottom: 6}}>ASSISTENTE IA</div>}
        {texto}
      </div>
    </div>
  );
}

function Digitando({f, d, ate}) {
  if (f < d || f >= ate) return null;
  return (
    <div style={{display: 'flex', justifyContent: 'flex-end', marginBottom: 16}}>
      <div style={{padding: '18px 22px', borderRadius: 24, background: '#D7E3FF', display: 'flex', gap: 8}}>
        {[0, 1, 2].map(i => <div key={i} style={{width: 12, height: 12, borderRadius: 10, background: cor.destaque, opacity: .4 + .6 * Math.abs(Math.sin((f - d) * .25 + i))}}/>)}
      </div>
    </div>
  );
}

// Tela de conversa: cliente pergunta, IA responde no tom do negócio.
function TelaChat({f}) {
  return (
    <AbsoluteFill style={{background: cor.papel, fontFamily: 'MotionSans, sans-serif'}}>
      <Selo/>
      <div style={{position: 'absolute', top: 100, left: 0, right: 0, padding: '0 26px 18px', borderBottom: `2px solid ${cor.bolha}`, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 54, height: 54, borderRadius: 30, background: cor.bolha, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 900, color: cor.cinza}}>C</div>
        <div>
          <div style={{fontSize: 26, fontWeight: 700, color: cor.tinta}}>Cliente</div>
          <div style={{fontSize: 19, color: cor.verde, fontWeight: 700}}>● IA atendendo</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 205, left: 22, right: 22}}>
        <Bolha f={f} d={8} lado="esq" texto="Oi! Ainda dá pra trocar o meu pedido?"/>
        <Digitando f={f} d={22} ate={46}/>
        {f >= 46 && <Bolha f={f} d={46} lado="dir" ia texto="Oi! Dá sim, claro 😊 Quer que eu já separe o tamanho que você costuma levar?"/>}
        {f >= 82 && <Bolha f={f} d={82} lado="esq" texto="Isso, perfeito!"/>}
      </div>
    </AbsoluteFill>
  );
}

// Tela de gestão: lista de conversas, chave da IA e botão de assumir.
function TelaApp({f}) {
  const conversas = [['Cliente A', 'IA respondendo', cor.verde], ['Cliente B', 'IA respondendo', cor.verde], ['Cliente C', 'Pede um atendente', '#F0A020']];
  const liga = clamp(f, 30, 40, 0, 1);
  const toque = f > 60 && f < 78;
  return (
    <AbsoluteFill style={{background: '#F6F7F9', fontFamily: 'MotionSans, sans-serif'}}>
      <Selo/>
      <div style={{position: 'absolute', top: 100, left: 26, right: 26}}>
        <div style={{fontSize: 34, fontWeight: 900, color: cor.tinta, letterSpacing: -1}}>Atendimentos</div>
        <div style={{marginTop: 18, background: cor.papel, borderRadius: 22, padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontSize: 23, fontWeight: 700, color: cor.tinta}}>Respostas da IA</span>
          <div style={{width: 76, height: 42, borderRadius: 30, background: interpolate(liga, [0, 1], [0, 1]) > .5 ? cor.verde : '#C9CCD3', position: 'relative'}}>
            <div style={{position: 'absolute', top: 4, left: 4 + liga * 34, width: 34, height: 34, borderRadius: 20, background: cor.papel}}/>
          </div>
        </div>
        {conversas.map(([n, s, c], i) => {
          const p = pop(f, 6 + i * 6);
          return (
            <div key={n} style={{marginTop: 14, background: cor.papel, borderRadius: 22, padding: '18px 20px', display: 'flex', gap: 14, alignItems: 'center', opacity: p, transform: `translateX(${(1 - p) * 120}px)`, outline: i === 2 && f > 50 ? `3px solid ${cor.destaque}` : 'none'}}>
              <div style={{width: 48, height: 48, borderRadius: 30, background: cor.bolha}}/>
              <div>
                <div style={{fontSize: 23, fontWeight: 700, color: cor.tinta}}>{n}</div>
                <div style={{fontSize: 18, fontWeight: 700, color: c}}>● {s}</div>
              </div>
            </div>
          );
        })}
        <div style={{marginTop: 26, background: cor.destaque, color: cor.papel, borderRadius: 22, padding: '20px', textAlign: 'center', fontSize: 25, fontWeight: 700, transform: `scale(${toque ? .95 : 1})`, opacity: clamp(f, 44, 54, 0, 1)}}>Assumir conversa</div>
      </div>
      {f > 56 && f < 86 && <div style={{position: 'absolute', left: 174, top: 560, width: 60, height: 60, borderRadius: 40, background: 'rgba(61,123,255,.35)', transform: `scale(${clamp(f, 56, 70, .4, 1.3)})`, opacity: clamp(f, 70, 86, 1, 0)}}/>}
    </AbsoluteFill>
  );
}

// 0–2,5 s: gancho tipográfico, fundo claro.
function Gancho({f}) {
  const s = clamp(f, 0, 75, 1.08, 1, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill style={{background: cor.claro, transform: `scale(${s})`}}>
      <Titulo f={f} d={2} top={360} tam={135} c={cor.tinta} linhas={['SEU', 'CLIENTE', 'CHAMOU.']}/>
      <Titulo f={f} d={22} top={830} tam={135} c={cor.destaque} linhas={['QUEM', 'RESPONDE?']}/>
      <Legenda f={f} d={10} texto="Mensagem chegou. E agora?"/>
    </AbsoluteFill>
  );
}

// 2,5–7 s: o celular entra no escuro e a IA responde no tom do negócio.
function Conversa({f}) {
  const entra = clamp(f, 0, 30, 1, 0, Easing.out(Easing.cubic));
  const tilt = clamp(f, 0, 135, -22, 8);
  return (
    <AbsoluteFill style={{background: cor.escuro}}>
      <div style={{position: 'absolute', left: 120, top: 520, width: 840, height: 840, borderRadius: 500, background: 'radial-gradient(circle, rgba(61,123,255,.35) 0, transparent 65%)'}}/>
      <Titulo f={f} d={4} top={150} tam={92} c={cor.papel} linhas={['ATENDIMENTO', 'COM IA.']}/>
      <Celular x={320} y={480 + entra * 900} escala={.95} tilt={tilt} sombra={.6}>
        <TelaChat f={f - 20}/>
      </Celular>
      <Legenda f={f} d={30} escuro texto="A IA responde na hora, do seu jeito."/>
    </AbsoluteFill>
  );
}

// 7–11 s: detalhe 1 — personalização. Fundo claro, close nas respostas.
function Personal({f}) {
  const z = clamp(f, 0, 120, 1.0, 1.08);
  return (
    <AbsoluteFill style={{background: cor.claro}}>
      <Titulo f={f} d={2} top={150} tam={92} c={cor.tinta} linhas={['CADA CLIENTE,', 'UMA CONVERSA.']}/>
      <div style={{position: 'absolute', left: 90, right: 90, top: 520, transform: `scale(${z})`, transformOrigin: '50% 0'}}>
        <div style={{display: 'inline-block', background: cor.destaque, color: cor.papel, fontSize: 22, fontWeight: 700, letterSpacing: 2, padding: '8px 16px', borderRadius: 30, marginBottom: 26, opacity: pop(f, 6)}}>EXEMPLO</div>
        {[
          ['Lembra o que o cliente já pediu', 10],
          ['Fala no tom da sua marca', 26],
          ['Passa para você quando precisa', 42],
        ].map(([t, d]) => {
          const p = pop(f, d);
          return (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 24, background: cor.papel, borderRadius: 28, padding: '34px 30px', marginBottom: 22, boxShadow: '0 20px 50px rgba(0,0,0,.08)', opacity: p, transform: `translateX(${(1 - p) * -200}px)`}}>
              <div style={{width: 54, height: 54, borderRadius: 30, background: cor.destaque, color: cor.papel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 900, flexShrink: 0}}>✓</div>
              <span style={{fontSize: 42, fontWeight: 700, color: cor.tinta, letterSpacing: -1, lineHeight: 1.15}}>{t}</span>
            </div>
          );
        })}
      </div>
      <Legenda f={f} d={20} texto="Atendimento personalizado, não robótico."/>
    </AbsoluteFill>
  );
}

// 11–15 s: detalhe 2 — gestão pelo app. Fundo escuro, celular de frente.
function Gestao({f}) {
  const entra = clamp(f, 0, 26, 1, 0, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill style={{background: cor.escuro}}>
      <Titulo f={f} d={4} top={150} tam={92} c={cor.papel} linhas={['TUDO NA', 'PALMA DA MÃO.']}/>
      <Celular x={320} y={480} escala={.95 - entra * .2} tilt={clamp(f, 0, 120, 14, -6)} giro={entra * 8} sombra={.6}>
        <TelaApp f={f - 14}/>
      </Celular>
      <Legenda f={f} d={24} escuro texto="Acompanhe e assuma a conversa pelo app."/>
    </AbsoluteFill>
  );
}

// 15–17,5 s: produto e mensagem no mesmo quadro.
function Fecho({f}) {
  const sobe = clamp(f, 0, 30, 300, 0, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill style={{background: cor.claro}}>
      <Titulo f={f} d={2} top={150} tam={92} c={cor.tinta} linhas={['MENOS ESPERA.']}/>
      <Titulo f={f} d={12} top={255} tam={92} c={cor.destaque} linhas={['MAIS CUIDADO.']}/>
      <Celular x={320} y={560 + sobe} escala={.9} tilt={clamp(f, 0, 75, -10, 10)} giro={-4} sombra={.25}>
        <TelaChat f={200}/>
      </Celular>
      <Legenda f={f} d={14} texto="IA atende. Você gerencia."/>
    </AbsoluteFill>
  );
}

// 17,5–20 s: chamada para seguir o perfil.
function Chamada({f}) {
  const p = pop(f, 18);
  const clique = f > 40;
  return (
    <AbsoluteFill style={{background: cor.destaque}}>
      <Titulo f={f} d={2} top={480} tam={140} c={cor.papel} linhas={['QUER VER', 'MAIS?']}/>
      <div style={{position: 'absolute', left: 0, right: 0, top: 900, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: clique ? cor.tinta : cor.papel, color: clique ? cor.papel : cor.tinta, fontSize: 64, fontWeight: 900, padding: '34px 80px', borderRadius: 100, transform: `scale(${p * (f > 38 && f < 46 ? .93 : 1)})`, letterSpacing: -1}}>
          {clique ? 'Seguindo ✓' : 'Seguir +'}
        </div>
      </div>
      <Legenda f={f} d={10} texto="Siga o perfil para mais ideias de IA no atendimento."/>
    </AbsoluteFill>
  );
}

const CENAS = [[0, 75, Gancho], [75, 210, Conversa], [210, 330, Personal], [330, 450, Gestao], [450, 525, Fecho], [525, 600, Chamada]];

export function Pedido43fb03() {
  const f = useCurrentFrame();
  const [ini, , Cena] = CENAS.find(([a, b]) => f >= a && f < b) || CENAS[CENAS.length - 1];
  return (
    <AbsoluteFill style={{fontFamily: 'MotionSans, sans-serif', background: cor.escuro}}>
      <Cena f={f - ini}/>
      <Audio src={staticFile('trilha-mkt-a.wav')} volume={fr => interpolate(fr, [0, 15, 560, 600], [0, .6, .6, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}/>
    </AbsoluteFill>
  );
}
