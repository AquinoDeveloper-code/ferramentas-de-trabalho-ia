// Comerciais de tipografia cinética da Pagguro Tech: uma ideia por batida, poucas palavras, corte seco no pulso da trilha.
// Estrutura (guia 19, só o esqueleto da referência): dor → virada → o que faz → benefício → chamada. Textos e fatos do site.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {ci, ease, pop, Grao} from '../marketing/comum';
import {C, T, B, Logo, milhar} from './comum';
import {cenaNoite, cenaChat} from './clinica';

const P = 12; // um pulso da trilha (0,4 s)
const TEMAS = {
  escuro: {bg: '#0E1014', luz: '#F0683A', txt: C.papel, acento: C.lar, brilho: true},
  frio: {bg: '#0B0C10', luz: '#6B7A90', txt: '#C9CED6', acento: '#9FB0C8', brilho: true},
  claro: {bg: C.papel, luz: '#F58A5E', txt: '#16181D', acento: C.escuro, brilho: false},
};
const TAM = {p: 66, m: 100, g: 164};

const Fundo = ({f, tema, i}) => {
  const t = TEMAS[tema], x = 50 + Math.sin(f / 40 + i) * 30, y = (i % 2 ? 78 : 22) + Math.cos(f / 50) * 8;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at ${x}% ${y}%, ${t.luz}${tema === 'claro' ? '55' : '66'}, transparent 58%), ${t.bg}`}}>
      {tema !== 'claro' && Array.from({length: 26}, (_, k) => {
        const px = (k * 197 + i * 53) % 1080, py = ((k * 331 + i * 89) % 1920 + 1920 - (f * (1 + k % 4)) % 1920) % 1920, r = 3 + k % 5;
        return <span key={k} style={{position: 'absolute', left: px, top: py, width: r, height: r, borderRadius: r, background: t.luz, opacity: .18 + (k % 4) * .1, filter: `blur(${k % 3}px)`}} />;
      })}
    </AbsoluteFill>
  );
};

// Linha: [texto ou função do quadro, tipo (p | m | g), tamanho opcional].
const Linha = ({f, atraso, l, t}) => {
  const [txt, tipo = 'm', size = TAM[tipo]] = l, p = ease(f, atraso, atraso + 9), g = tipo === 'g';
  return (
    <div style={{fontFamily: T, fontWeight: tipo === 'p' ? 500 : 700, fontSize: size, lineHeight: 1.05, letterSpacing: -size * .03, whiteSpace: 'nowrap', color: g ? t.acento : t.txt,
      textShadow: t.brilho ? (g ? `0 0 36px ${t.acento}99, 0 0 90px ${t.acento}55` : '0 0 26px #ffffff44') : 'none',
      opacity: p, filter: p < 1 ? `blur(${(1 - p) * 16}px)` : 'none', transform: `translateY(${(1 - p) * 60}px) ${g ? 'skewX(-9deg)' : ''}`}}>
      {typeof txt === 'function' ? txt(f) : txt}
    </div>
  );
};

/* Objetos de apoio (desenho próprio) */
const Cartoes = ({f, t}) => Array.from({length: 9}, (_, k) => {
  const a = k / 9 * Math.PI * 2 + f / 160, s = pop(f, k * 2);
  return (
    <div key={k} style={{position: 'absolute', left: 540 + Math.cos(a) * 400 - 75, top: 860 + Math.sin(a) * 560 - 60, width: 150, height: 120, borderRadius: 26, border: `2px solid ${t.acento}66`, background: `${t.acento}22`, transform: `scale(${s}) rotate(${Math.sin(a) * 8}deg)`, padding: 24, boxSizing: 'border-box'}}>
      <div style={{height: 10, borderRadius: 5, background: t.acento, width: '80%'}} /><div style={{height: 10, borderRadius: 5, background: t.acento, opacity: .5, width: '55%', marginTop: 16}} /><div style={{height: 10, borderRadius: 5, background: t.acento, opacity: .5, width: '68%', marginTop: 16}} />
    </div>
  );
});
const Anel = ({f, t}) => (
  <svg width="1080" height="1920" style={{position: 'absolute'}}>
    <g transform={`rotate(${f * .6} 540 860)`} opacity={ease(f, 0, 12)}>
      <circle cx="540" cy="860" r="430" fill="none" stroke={t.txt} strokeOpacity=".5" strokeWidth="4" />
      {Array.from({length: 48}, (_, k) => <line key={k} x1="540" y1={445} x2="540" y2={k % 4 ? 468 : 492} stroke={t.txt} strokeOpacity=".6" strokeWidth="4" transform={`rotate(${k * 7.5} 540 860)`} />)}
    </g>
  </svg>
);
const Marca = ({f}) => <div style={{marginBottom: 50, transform: `scale(${pop(f, 0) * (1 + Math.sin(f / 9) * .03)})`, filter: `drop-shadow(0 0 60px ${C.lar}88)`}}><Logo size={300} /></div>;
const logos = ['rbs.svg', 'atvos.svg', 'esfera.png', 'intercity.svg', 'jolimont.svg', 'safra.svg', 'brb.png', 'siemens.svg'];
const Logos = ({f}) => (
  <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '70px 90px', width: 760, marginTop: 80, alignItems: 'center', justifyItems: 'center'}}>
    {logos.map((l, i) => <Img key={l} src={staticFile(`pagguro/${l}`)} style={{height: 64, maxWidth: '100%', objectFit: 'contain', filter: 'brightness(0)', opacity: ease(f, 8 + i * 3, 18 + i * 3) * .8}} />)}
  </div>
);
// Lista que acumula uma linha por pulso; com `check`, ganha moldura de vidro e os vistos no final.
const Lista = ({f, b, t}) => {
  const passo = b.passo ?? P, fim = b.lista.length * passo, v = b.check ? ease(f, fim, fim + 10) : 0;
  return (
    <div style={{textAlign: 'left', padding: '50px 56px', borderRadius: 44, border: `2px solid rgba(255,255,255,${v * .3})`, background: `rgba(255,255,255,${v * .07})`, minWidth: 700}}>
      {b.lista.map((x, i) => (
        <div key={x} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40, marginBottom: i < b.lista.length - 1 ? 22 : 0}}>
          <Linha f={f} atraso={i * passo} l={[x, 'm', b.size ?? 84]} t={t} />
          {b.check && <span style={{flex: 'none', width: 60, height: 60, borderRadius: 16, background: t.acento, color: t.bg, fontSize: 44, fontWeight: 700, lineHeight: '60px', textAlign: 'center', fontFamily: B, transform: `scale(${pop(f, fim + 6 + i * 4)})`}}>✓</span>}
        </div>
      ))}
    </div>
  );
};
const Chamada = ({f}) => (
  <AbsoluteFill style={{color: C.papel, fontFamily: B, alignItems: 'center'}}>
    <div style={{position: 'absolute', top: 260, fontSize: 40, fontWeight: 600, opacity: ease(f, 6, 18)}}>paggurotech.github.io</div>
    <div style={{position: 'absolute', top: 480, transform: `scale(${pop(f, 2)})`, filter: `drop-shadow(0 0 50px ${C.lar}77)`}}><Logo size={230} /></div>
    <div style={{position: 'absolute', top: 760, textAlign: 'center'}}>
      <Linha f={f} atraso={8} l={['Diagnóstico Parcial', 'm', 92]} t={TEMAS.escuro} />
      <Linha f={f} atraso={14} l={['gratuito', 'g', 150]} t={TEMAS.escuro} />
    </div>
    <div style={{position: 'absolute', top: 1140, background: C.lar, color: C.bg, fontWeight: 600, fontSize: 46, padding: '32px 56px', borderRadius: 100, opacity: ease(f, 26, 36), transform: `scale(${1 + Math.max(0, Math.sin((f - 40) / 36 * Math.PI * 2)) ** 6 * .05})`, boxShadow: `0 0 60px ${C.lar}66`}}>Chamar no WhatsApp</div>
    <div style={{position: 'absolute', top: 1310, fontSize: 34, color: C.suave, opacity: ease(f, 36, 48)}}>O botão do WhatsApp está no site.</div>
    <div style={{position: 'absolute', top: 1440, fontSize: 34, color: C.suave, opacity: ease(f, 44, 56)}}>@paggurotech</div>
  </AbsoluteFill>
);

const Batida = ({b, f, i}) => {
  const t = TEMAS[b.tema ?? 'escuro'], sai = b.cta ? 0 : ci(f, b.d - 4, b.d, 0, 1), dir = i % 2 ? 1 : -1, e = ease(f, 0, 10);
  return (
    <AbsoluteFill>
      <Fundo f={f} tema={b.tema ?? 'escuro'} i={i} />
      {b.obj === 'cartoes' && <AbsoluteFill style={{opacity: .9 - sai}}><Cartoes f={f} t={t} /></AbsoluteFill>}
      {b.obj === 'anel' && <Anel f={f} t={t} />}
      {b.cena ? <AbsoluteFill style={{opacity: 1 - sai}}>{b.cena(f)}</AbsoluteFill> : b.cta ? <Chamada f={f} /> : (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 200, textAlign: 'center', opacity: 1 - sai, filter: sai > 0 ? `blur(${sai * 14}px)` : 'none',
          transform: `perspective(1400px) rotateY(${dir * (1 - e) * 22}deg) rotateZ(${dir * (b.giro ?? 1.5)}deg) scale(${1 + f / b.d * .05 + sai * .35})`}}>
          {b.obj === 'marca' && <Marca f={f} />}
          {b.lista ? <Lista f={f} b={b} t={t} /> : (
            <div style={b.vidro ? {padding: '60px 70px', borderRadius: 50, border: '2px solid rgba(255,255,255,.3)', background: 'rgba(255,255,255,.07)'} : null}>
              {(b.linhas ?? []).map((l, k) => <Linha key={k} f={f} atraso={k * (b.passo ?? 5)} l={l} t={t} />)}
            </div>
          )}
          {b.obj === 'logos' && <Logos f={f} />}
        </AbsoluteFill>
      )}
      {b.nota && <div style={{position: 'absolute', left: 110, right: 110, top: 1500, textAlign: 'center', fontFamily: B, fontSize: 27, lineHeight: 1.35, color: t.txt, opacity: .75}}>Projetos em que Lucas Aquino, fundador da Pagguro Tech, atuou diretamente ou por meio de consultorias.</div>}
      <AbsoluteFill style={{background: '#fff', opacity: ci(f, 0, 4, .3, 0)}} />
    </AbsoluteFill>
  );
};

const cta = {d: 13 * P, cta: true};
const conta = (ate, dur = 20) => (f) => milhar(Math.round(ease(f, 0, dur) * ate));

/* 1. Rotina: o time trabalha mais e a entrega não muda */
const rotina = [
  {d: 4 * P, obj: 'cartoes', linhas: [['Seu time', 'p'], ['trabalhou', 'p'], ['mais.', 'g']]},
  {d: 3 * P, tema: 'frio', linhas: [['mas a entrega', 'p'], ['continua', 'm']]},
  {d: 3 * P, tema: 'frio', vidro: true, linhas: [['continua', 'p'], ['igual.', 'g']]},
  {d: 5 * P, tema: 'claro', lista: ['Copia.', 'Cola.', 'Confere.', 'De novo.'], passo: 10, size: 104},
  {d: 4 * P, linhas: [['Não é falta', 'm'], ['de gente.', 'g', 150]]},
  {d: 3 * P, tema: 'claro', linhas: [['É', 'p'], ['rotina.', 'g']]},
  {d: 5 * P, obj: 'marca', linhas: [['E rotina,', 'p'], ['um agente de IA', 'm', 92], ['executa.', 'g']], passo: 9},
  {d: 9 * P, lista: ['SAP.', 'TOTVS.', 'Microsoft 365.', 'Sistemas web.'], check: true},
  {d: 4 * P, tema: 'claro', linhas: [['Feito', 'p'], ['sob medida', 'g', 140], ['para a sua operação.', 'p']]},
  {d: 4 * P, obj: 'anel', linhas: [['Menos', 'p'], ['trabalho', 'm'], ['manual.', 'm']]},
  {d: 4 * P, vidro: true, linhas: [['Mais', 'p'], ['entrega.', 'g']]},
  cta,
];

/* 2. Crescer sem inchar o time: o que entregamos e como contratar */
const crescer = [
  {d: 4 * P, obj: 'cartoes', linhas: [['Dá para', 'p'], ['crescer', 'g']]},
  {d: 4 * P, tema: 'frio', linhas: [['sem inchar', 'm', 120], ['o time.', 'm', 120]]},
  {d: 2 * P, tema: 'claro', linhas: [['Como?', 'g']]},
  {d: 5 * P, lista: ['Automação.', 'IA.', 'Conteúdo.'], size: 116},
  {d: 3 * P, tema: 'claro', linhas: [['Cinco eixos,', 'm'], ['uma equipe só.', 'g', 118]]},
  {d: 10 * P, lista: ['Assessoria digital', 'Soluções tecnológicas', 'Marketing digital', 'Produtos digitais', 'Agentes de IA'], check: true, size: 62},
  {d: 3 * P, tema: 'claro', linhas: [['Você escolhe', 'p'], ['o formato.', 'g', 150]]},
  {d: 7 * P, lista: ['Consultoria por encontros', 'Projeto de escopo fechado', 'Squad alocado'], passo: 2 * P, size: 62},
  {d: 3 * P, obj: 'anel', linhas: [['No seu', 'p'], ['ritmo.', 'g']]},
  {d: 5 * P, tema: 'claro', lista: ['Semanal.', 'Quinzenal.', 'Mensal.', 'Personalizado.'], passo: 10, size: 92},
  {d: 3 * P, linhas: [['Menos trabalho', 'p'], ['manual.', 'm']]},
  {d: 4 * P, vidro: true, linhas: [['Mais', 'p'], ['entrega.', 'g']]},
  cta,
];

/* 3. Prova: de onde vem a experiência */
const prova = [
  {d: 5 * P, tema: 'frio', linhas: [['Quem vai mexer', 'p'], ['na sua', 'm'], ['operação?', 'g', 150]], passo: 8},
  {d: 5 * P, obj: 'anel', nota: true, linhas: [['9+', 'g', 260], ['anos', 'm'], ['em tecnologia, dados e IA', 'p', 46]], passo: 8},
  {d: 6 * P, nota: true, linhas: [[conta(19751, 30), 'g', 220], ['matérias com vídeo', 'm', 76], ['migradas em um grupo de mídia', 'p', 54]], passo: 12},
  {d: 3 * P, tema: 'claro', nota: true, vidro: false, linhas: [['96%', 'g', 260], ['sem falha.', 'm']]},
  {d: 6 * P, nota: true, linhas: [[conta(1519, 30), 'g', 240], ['fazendas', 'm'], ['em uma plataforma do agro', 'p', 56]], passo: 12},
  {d: 3 * P, tema: 'claro', nota: true, linhas: [['integrada ao', 'p'], ['SAP.', 'g', 220]]},
  {d: 8 * P, tema: 'claro', nota: true, obj: 'logos', giro: 0, linhas: [['Empresas atendidas', 'm', 72]]},
  {d: 4 * P, linhas: [['Experiência de', 'p'], ['projeto grande,', 'm', 108]]},
  {d: 4 * P, vidro: true, linhas: [['no seu', 'p'], ['negócio.', 'g']]},
  cta,
];

/* 4. Repita o que funcionou: dica de conteúdo (mesma mensagem, outra versão) */
const repetir = [
  {d: 4 * P, obj: 'cartoes', linhas: [['Um post', 'p'], ['foi bem?', 'g']]},
  {d: 3 * P, tema: 'frio', linhas: [['E você já foi', 'p'], ['atrás de', 'm']]},
  {d: 3 * P, tema: 'frio', vidro: true, linhas: [['outro', 'p'], ['assunto.', 'g']]},
  {d: 3 * P, tema: 'claro', linhas: [['Volta lá.', 'g']]},
  {d: 4 * P, linhas: [['Ele mostrou', 'p'], ['o que o seu público', 'p'], ['quer ouvir.', 'g', 150]], passo: 7},
  {d: 4 * P, tema: 'claro', linhas: [['Mesma mensagem,', 'm', 96], ['outra versão.', 'g', 124]]},
  {d: 9 * P, lista: ['Outra abertura.', 'Outro exemplo.', 'Outro formato.'], check: true, passo: 2 * P, size: 80},
  {d: 4 * P, obj: 'anel', linhas: [['Mude', 'p'], ['uma coisa', 'm'], ['por vez.', 'g']]},
  {d: 4 * P, tema: 'claro', linhas: [['Compare com', 'p'], ['a sua média.', 'g', 130]]},
  {d: 4 * P, tema: 'frio', linhas: [['Não garante', 'p'], ['resultado.', 'm']]},
  {d: 4 * P, vidro: true, linhas: [['Mostra', 'p'], ['o caminho.', 'g', 150]]},
  cta,
];

/* 5. A IA indicou a sua empresa? Dica de presença digital (teste e o básico que está no controle da empresa) */
const ia = [
  {d: 4 * P, obj: 'cartoes', linhas: [['Seu cliente', 'p'], ['perguntou', 'p'], ['à IA.', 'g']]},
  {d: 3 * P, tema: 'frio', linhas: [['Ela indicou', 'p'], ['algumas empresas.', 'm', 92]]},
  {d: 4 * P, tema: 'frio', vidro: true, linhas: [['A sua', 'p'], ['estava lá?', 'g', 150]]},
  {d: 3 * P, tema: 'claro', linhas: [['Faça', 'p'], ['o teste.', 'g']]},
  {d: 5 * P, linhas: [['Pergunte por', 'p'], ['empresas do seu ramo', 'm', 84], ['na sua cidade.', 'm', 84]], passo: 8},
  {d: 4 * P, tema: 'claro', linhas: [['Não apareceu?', 'm', 110], ['Comece pelo básico.', 'p']]},
  {d: 11 * P, lista: ['Dados iguais em todo lugar.', 'Site que responde perguntas.', 'Avaliações de clientes reais.', 'Citações fora do seu site.'], check: true, passo: 2 * P, size: 58},
  {d: 4 * P, tema: 'frio', obj: 'anel', linhas: [['Ninguém controla', 'p'], ['a resposta', 'm'], ['da IA.', 'm']]},
  {d: 4 * P, vidro: true, linhas: [['Mas dá para', 'p'], ['facilitar.', 'g', 150]]},
  cta,
];

/* 6. Hub agentes de IA: o agente como funcionário novo (função, chaves, experiência, conferência) */
const agenteNovo = [
  {d: 4 * P, obj: 'cartoes', linhas: [['Um agente de IA', 'p'], ['vai entrar', 'm'], ['na sua empresa.', 'm', 92]]},
  {d: 3 * P, tema: 'frio', linhas: [['Você daria', 'p'], ['todas as chaves', 'm', 96]]},
  {d: 4 * P, tema: 'frio', vidro: true, linhas: [['no primeiro', 'p'], ['dia?', 'g']]},
  {d: 4 * P, tema: 'claro', linhas: [['Trate como', 'p'], ['funcionário', 'g', 132], ['novo.', 'g', 132]]},
  {d: 11 * P, lista: ['Uma função clara.', 'Só as chaves necessárias.', 'Período de experiência.', 'Alguém que confere.'], check: true, passo: 2 * P, size: 62},
  {d: 4 * P, obj: 'anel', linhas: [['Quem executa', 'p'], ['precisa de', 'm'], ['limite.', 'g']]},
  {d: 4 * P, tema: 'claro', linhas: [['E quem delega', 'p'], ['continua', 'm'], ['responsável.', 'g', 124]]},
  cta,
];

/* 7. Hub agentes de IA: o que delegar primeiro (o repetitivo), com a decisão na mão do dono */
const delegar = [
  {d: 4 * P, obj: 'cartoes', linhas: [['Agente de IA', 'p'], ['não é para', 'm'], ['tudo.', 'g']]},
  {d: 3 * P, tema: 'claro', linhas: [['Comece pelo', 'p'], ['repetitivo.', 'g', 140]]},
  {d: 11 * P, lista: ['Responder a mesma dúvida.', 'Marcar e remarcar horário.', 'Lembrar o cliente.', 'Passar dados entre sistemas.'], check: true, passo: 2 * P, size: 54},
  {d: 4 * P, tema: 'frio', linhas: [['O que pede', 'p'], ['julgamento', 'g', 140]]},
  {d: 4 * P, tema: 'frio', vidro: true, linhas: [['fica com', 'p'], ['gente.', 'g']]},
  {d: 4 * P, tema: 'claro', linhas: [['A rotina', 'p'], ['vai para o agente.', 'm', 92]]},
  {d: 4 * P, obj: 'anel', linhas: [['A decisão', 'p'], ['continua', 'm'], ['com você.', 'g', 150]]},
  cta,
];

/* 8. Hub clínicas: mensagens sem resposta depois do expediente → agente de atendimento que responde e marca (cenas em clinica.jsx) */
const clinica = [
  {d: 18 * P, tema: 'frio', cena: cenaNoite},
  {d: 4 * P, tema: 'frio', linhas: [['Sem resposta,', 'p'], ['a paciente', 'm'], ['foi embora.', 'g', 140]]},
  {d: 3 * P, tema: 'claro', linhas: [['E se alguém', 'p'], ['respondesse', 'm'], ['na hora?', 'g']]},
  {d: 18 * P, cena: cenaChat},
  {d: 4 * P, tema: 'claro', linhas: [['A avaliação', 'p'], ['continua com', 'm'], ['a sua equipe.', 'g', 118]]},
  cta,
];

/* 9. Hub clínicas: cinco pedidos para um assistente de IA ajudar no conteúdo da clínica (os textos completos estão no carrossel 26) */
const pauta = [
  {d: 4 * P, obj: 'cartoes', linhas: [['Sua clínica', 'p'], ['sem pauta', 'm'], ['de novo?', 'g']]},
  {d: 3 * P, tema: 'frio', linhas: [['A IA ajuda', 'p'], ['a começar.', 'm']]},
  {d: 3 * P, tema: 'claro', linhas: [['Cinco pedidos', 'p'], ['para copiar.', 'g', 130]]},
  {d: 13 * P, lista: ['Ideias da semana.', 'Dúvida vira roteiro.', 'Legenda sem exagero.', 'Procedimento explicado.', 'Revisão final.'], check: true, passo: 2 * P, size: 58},
  {d: 4 * P, obj: 'anel', linhas: [['A IA', 'p'], ['rascunha.', 'g']]},
  {d: 4 * P, tema: 'claro', linhas: [['Quem assina', 'p'], ['é você.', 'g']]},
  cta,
];

/* 10. SEO local: o que o Google diz que olha (relevância, distância, destaque) e o que está no controle da empresa.
   Fonte: ajuda oficial do Perfil da Empresa no Google, "Dicas para melhorar a classificação local no Google". */
const seoLocal = [
  {d: 4 * P, obj: 'cartoes', linhas: [['Seu cliente', 'p'], ['buscou', 'm'], ['perto de mim.', 'g', 124]]},
  {d: 3 * P, tema: 'frio', linhas: [['O mapa mostrou', 'p'], ['algumas empresas.', 'm', 92]]},
  {d: 4 * P, tema: 'frio', vidro: true, linhas: [['Você', 'p'], ['apareceu?', 'g', 150]]},
  {d: 4 * P, tema: 'claro', linhas: [['O próprio Google', 'p'], ['diz o que olha.', 'm', 96]]},
  {d: 9 * P, lista: ['Relevância.', 'Distância.', 'Destaque.'], check: true, passo: 2 * P, size: 84},
  {d: 4 * P, tema: 'frio', linhas: [['Distância', 'p'], ['você não muda.', 'm', 96]]},
  {d: 3 * P, tema: 'claro', linhas: [['O resto,', 'p'], ['dá para cuidar.', 'g', 120]]},
  {d: 11 * P, lista: ['Perfil verificado e completo.', 'Horário sempre certo.', 'Fotos reais do lugar.', 'Avaliação respondida.'], check: true, passo: 2 * P, size: 56},
  {d: 4 * P, obj: 'anel', linhas: [['Não dá para', 'p'], ['pagar por', 'm'], ['posição no mapa.', 'm', 80]]},
  {d: 4 * P, tema: 'claro', vidro: true, linhas: [['Dá para', 'p'], ['merecer.', 'g']]},
  cta,
];

const total = (bs) => bs.reduce((s, b) => s + b.d, 0);
export const cineticos = [
  {id: 'Pagguro-cinetico-rotina', arquivo: '08-cinetico-rotina', batidas: rotina},
  {id: 'Pagguro-cinetico-crescer', arquivo: '09-cinetico-crescer-sem-inchar', batidas: crescer},
  {id: 'Pagguro-cinetico-prova', arquivo: '10-cinetico-prova', batidas: prova},
  {id: 'Pagguro-cinetico-repetir', arquivo: '15-cinetico-repita-o-que-funcionou', batidas: repetir},
  {id: 'Pagguro-cinetico-ia', arquivo: '17-cinetico-a-ia-indicou-a-sua-empresa', batidas: ia},
  {id: 'Pagguro-cinetico-agente-novo', arquivo: '19-cinetico-agente-de-ia-funcionario-novo', batidas: agenteNovo},
  {id: 'Pagguro-cinetico-delegar', arquivo: '20-cinetico-o-que-delegar-ao-agente', batidas: delegar},
  {id: 'Pagguro-cinetico-clinica', arquivo: '23-cinetico-a-clinica-fechou-as-mensagens-nao', batidas: clinica},
  {id: 'Pagguro-cinetico-pauta', arquivo: '25-cinetico-clinica-sem-pauta', batidas: pauta},
  {id: 'Pagguro-cinetico-seo-local', arquivo: '27-cinetico-seo-local-perto-de-mim', batidas: seoLocal},
].map((p) => ({...p, frames: total(p.batidas)}));

export const Cinetico = ({f, batidas}) => {
  let ini = 0;
  for (let i = 0; i < batidas.length; i++) {
    const b = batidas[i];
    if (f < ini + b.d || i === batidas.length - 1) return <AbsoluteFill><Batida b={b} f={f - ini} i={i} /><Grao o={.05} /></AbsoluteFill>;
    ini += b.d;
  }
  return null;
};
