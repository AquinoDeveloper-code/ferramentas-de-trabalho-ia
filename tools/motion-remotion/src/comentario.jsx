// Reel de comentário (formato "rosto + demonstração"): tela do sistema em cima, câmera embaixo, legenda na emenda.
// Sem public/comentario/rosto.mp4, a parte de baixo mostra um quadro provisório da marca com a narração gerada.
// Com rosto.mp4 (o Lucas gravando o roteiro), passe --props='{"rosto":true}' e a câmera entra no lugar.
// Render: npx remotion render src/comentario.jsx Comentario-robo-whatsapp saida.mp4
import React from 'react';
import {AbsoluteFill, Audio, Composition, OffthreadVideo, Sequence, Still, registerRoot, staticFile, useCurrentFrame, interpolate, spring, Easing, delayRender, continueRender} from 'remotion';

const FPS = 30;
const C = {bg: '#0E1014', lar: '#F0683A', papel: '#F4EFE6', suave: '#B9B5AA', verde: '#1E6F5C', fundoZap: '#EFE7DD', bolha: '#D9FDD3'};
const T = '"Space Grotesk", sans-serif', B = 'Inter, sans-serif';
const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const ease = (f, a, b) => interpolate(f, [a, b], [0, 1], {...lim, easing: Easing.bezier(.22, 1, .36, 1)});
const CORTE = 1000; // altura da metade de cima

// Uma cena por fala. tipo: cheio (só câmera + cartão), bot (conversa desenhada), tela (trecho de um Reel já gravado), fecho.
// Em "tela": reel, início no vídeo de origem (s), centro vertical do conteúdo na tela original (px) e velocidade.
const CENAS = [
  {tipo: 'cheio'},
  {tipo: 'bot', passo: 1},
  {tipo: 'bot', passo: 2},
  {tipo: 'tela', reel: 'medico-nota-do-reembolso', de: 8.8, centro: 700, vel: 1},
  {tipo: 'tela', reel: 'medico-painel-do-consultorio', de: 18.2, centro: 800, vel: 1, escala: .6},
  {tipo: 'tela', reel: 'medico-remarca-de-novo', de: 14.9, centro: 700, vel: 1.45},
  {tipo: 'tela', reel: 'medico-nota-do-reembolso', de: 23.2, centro: 700, vel: 1},
  {tipo: 'tela', reel: 'medico-painel-do-consultorio', de: 27.8, centro: 700, vel: 1},
  {tipo: 'fecho'},
];

if (typeof document !== 'undefined') {
  const h = delayRender('Fontes');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=Space+Grotesk:wght@500;700&display=swap';
  const fim = () => continueRender(h);
  link.onload = () => Promise.all(['700 20px "Space Grotesk"', '600 20px Inter', '700 20px Inter'].map((x) => document.fonts.load(x, 'ação'))).then(fim, fim);
  link.onerror = fim;
  document.head.appendChild(link);
}

const Logo = ({size = 90}) => (
  <svg width={size} height={size * 220 / 240} viewBox="0 0 240 220"><g fill="none" strokeLinecap="round" strokeLinejoin="round"><g stroke="#B8431B" strokeWidth="5"><path d="M150 46V26"/><path d="M166 56l14-16h16"/><path d="M180 72l14-14h18"/><circle cx="150" cy="19" r="6"/><circle cx="203" cy="40" r="6"/><circle cx="219" cy="58" r="6"/></g><circle cx="128" cy="104" r="64" fill="#F0683A"/><path d="M118 104a10 10 0 0 1 20 0a20 20 0 0 1-40 0a30 30 0 0 1 60 0a40 40 0 0 1-80 0a50 50 0 0 1 100 0" stroke="#14171C" strokeWidth="9"/><g stroke="#B8431B" strokeWidth="10"><path d="M84 152q-26 6-38 30"/><path d="M104 164q-14 14-14 38"/><path d="M128 168q-2 18 8 36"/><path d="M152 164q8 14 24 22"/></g><g stroke="#B8431B" strokeWidth="6"><path d="M72 84q-14-10-14-28"/><path d="M84 70q-6-12-2-26"/></g><circle cx="58" cy="48" r="8" fill="#F0683A" stroke="#B8431B" strokeWidth="5"/><circle cx="82" cy="36" r="8" fill="#F0683A" stroke="#B8431B" strokeWidth="5"/></g></svg>
);

// Quadro provisório no lugar da câmera: pulsa enquanto há fala.
const Camera = ({rosto, t, linhas, altura}) => {
  if (rosto) return <OffthreadVideo src={staticFile('comentario/rosto.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />;
  const falando = linhas.some(([a, , d]) => t >= a && t <= a + d);
  const pulso = falando ? 1 + .05 * Math.abs(Math.sin(t * 9)) + .03 * Math.abs(Math.sin(t * 23)) : 1;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #2A1A14, ${C.bg} 70%)`, alignItems: 'center', justifyContent: 'center'}}>
      {[0, 1, 2].map((k) => {
        const fase = ((t * .8 + k / 3) % 1);
        return <div key={k} style={{position: 'absolute', width: 320, height: 320, borderRadius: 400, border: `3px solid ${C.lar}`, opacity: falando ? (1 - fase) * .5 : .08, transform: `scale(${1 + fase * .9})`}} />;
      })}
      <div style={{width: 300, height: 300, borderRadius: 300, background: '#1A1D23', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pulso})`, boxShadow: `0 0 60px ${C.lar}44`}}><Logo size={190} /></div>
      {altura < 1200 && <div style={{position: 'absolute', left: 60, bottom: 70, fontFamily: T, color: C.papel}}>
        <div style={{fontSize: 40, fontWeight: 700}}>Lucas Aquino</div>
        <div style={{fontSize: 28, fontWeight: 500, color: C.suave}}>Pagguro Tech</div>
      </div>}
      <div style={{position: 'absolute', right: 40, bottom: 40, fontFamily: B, fontWeight: 600, fontSize: 20, letterSpacing: 2, color: '#8E8A80', border: '1px solid #3A3D44', borderRadius: 30, padding: '8px 16px'}}>PRÉVIA · AQUI ENTRA A CÂMERA</div>
    </AbsoluteFill>
  );
};

// Conversa desenhada: o robô responde, mas não sabe da nota nem da agenda.
const Bot = ({passo, f}) => {
  const msgs = [
    ['in', 'Oi! A nota da minha consulta de ontem já saiu?', 0],
    ['out', 'Olá! Bem-vindo ao Consultório Exemplo. Atendemos de segunda a sexta, das 8h às 18h. Como posso ajudar?', 14],
    ['in', 'Queria a nota para o reembolso. E tem horário na quinta?', passo === 2 ? 0 : 999],
    ['out', 'Para essa solicitação, aguarde o retorno da secretária.', passo === 2 ? 40 : 999],
  ];
  const visiveis = passo === 1 ? msgs.slice(0, 2) : msgs;
  return (
    <AbsoluteFill style={{background: C.papel, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', top: 40, left: 0, right: 0, textAlign: 'center', fontFamily: B, fontWeight: 700, fontSize: 18, letterSpacing: 3, color: '#B05A33'}}>VISUALIZAÇÃO DEMONSTRATIVA · DADOS ILUSTRATIVOS</div>
      <div style={{width: 760, height: 820, marginTop: 50, borderRadius: 36, overflow: 'hidden', background: C.fundoZap, boxShadow: '0 24px 60px rgba(0,0,0,.18)', border: '10px solid #14171C'}}>
        <div style={{background: C.verde, color: '#fff', padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 16, fontFamily: B}}>
          <div style={{width: 56, height: 56, borderRadius: 56, background: '#2E8B74', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 22}}>CE</div>
          <div><div style={{fontWeight: 700, fontSize: 28}}>Consultório Exemplo</div><div style={{fontSize: 20, opacity: .8}}>resposta automática</div></div>
        </div>
        <div style={{padding: 26, display: 'flex', flexDirection: 'column', gap: 18}}>
          {visiveis.map(([lado, txt, a], i) => {
            const p = ease(f, a, a + 8);
            if (p <= 0) return null;
            const robo = lado === 'out';
            return (
              <div key={i} style={{alignSelf: robo ? 'flex-end' : 'flex-start', maxWidth: '78%', background: robo ? C.bolha : '#fff', borderRadius: 18, padding: '16px 20px', fontFamily: B, fontSize: 27, lineHeight: 1.35, color: '#14171C', opacity: p, transform: `translateY(${(1 - p) * 20}px)`, boxShadow: '0 1px 2px rgba(0,0,0,.12)'}}>
                {robo && <div style={{fontSize: 18, fontWeight: 700, color: C.verde, marginBottom: 4}}>Robô</div>}{txt}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Trecho de um Reel já gravado, reduzido e centrado no conteúdo.
const Tela = ({cena}) => {
  const s = cena.escala || .78, w = 1080 * s, h = 1920 * s;
  return (
    <AbsoluteFill style={{background: C.papel, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: (1080 - w) / 2, top: CORTE / 2 - cena.centro * s, width: w, height: h}}>
        <OffthreadVideo src={staticFile(`consultorio/${cena.reel}/tela.mp4`)} startFrom={Math.round(cena.de * FPS)} playbackRate={cena.vel} muted style={{width: w, height: h}} />
      </div>
    </AbsoluteFill>
  );
};

const Legenda = ({t, linhas, topo}) => {
  let k = -1;
  for (let n = 0; n < linhas.length; n++) if (t >= linhas[n][0] - .05) k = n;
  if (k < 0) return null;
  const [ini, texto, dur] = linhas[k];
  if (t > ini + dur + .6) return null;
  const palavras = texto.split(' ');
  const total = palavras.reduce((s, p) => s + p.length + 1, 0);
  let acc = 0;
  const atual = palavras.findIndex((p) => { acc += p.length + 1; return ini + dur * (acc / total) > t; });
  // Mostra no máximo 6 palavras por vez, a janela anda com a fala.
  const ini6 = Math.max(0, Math.min(palavras.length - 6, (atual < 0 ? palavras.length : atual) - 2));
  const janela = palavras.slice(ini6, ini6 + 6);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: topo, display: 'flex', justifyContent: 'center', transform: 'translateY(-50%)'}}>
      <div style={{background: C.bg, borderRadius: 18, padding: '14px 26px', fontFamily: B, fontWeight: 700, fontSize: 46, lineHeight: 1.2, color: C.papel, textAlign: 'center', boxShadow: `0 0 0 3px ${C.lar}, 0 14px 30px rgba(0,0,0,.35)`}}>
        {janela.map((p, i) => <span key={i} style={{color: ini6 + i === atual ? C.lar : C.papel}}>{p}{i < janela.length - 1 ? ' ' : ''}</span>)}
      </div>
    </div>
  );
};

const Cartao = ({f}) => {
  const s = spring({frame: f - 6, fps: FPS, config: {damping: 13, stiffness: 140}});
  return (
    <div style={{position: 'absolute', left: 120, right: 120, top: 1160, transform: `rotate(-3deg) scale(${.6 + .4 * s})`, opacity: Math.min(1, s * 1.5)}}>
      <div style={{background: C.verde, borderRadius: 28, padding: '34px 38px', boxShadow: '0 30px 60px rgba(0,0,0,.45)', border: '4px solid #fff'}}>
        <div style={{display: 'flex', gap: 12, marginBottom: 18}}>
          <div style={{background: '#fff', borderRadius: 16, padding: '10px 16px', fontFamily: B, fontSize: 24}}>Oi, a minha nota saiu?</div>
        </div>
        <div style={{display: 'flex', justifyContent: 'flex-end', marginBottom: 22}}>
          <div style={{background: C.bolha, borderRadius: 16, padding: '10px 16px', fontFamily: B, fontSize: 24}}>Olá! Bem-vindo! Como posso ajudar?</div>
        </div>
        <div style={{fontFamily: T, fontWeight: 700, fontSize: 64, lineHeight: 1, color: '#fff', letterSpacing: -2}}>Robô de WhatsApp</div>
      </div>
    </div>
  );
};

const Fecho = ({f}) => (
  <AbsoluteFill style={{background: C.bg, alignItems: 'center', justifyContent: 'center', opacity: ease(f, 0, 10)}}>
    <Logo size={170} />
    <div style={{marginTop: 30, fontFamily: T, fontWeight: 700, fontSize: 70, lineHeight: 1.05, color: C.papel, textAlign: 'center', letterSpacing: -2}}>WhatsApp, agenda<br />e contador <span style={{color: C.lar}}>ligados</span></div>
    <div style={{marginTop: 34, fontFamily: B, fontWeight: 600, fontSize: 36, color: '#D9D5CA', textAlign: 'center'}}>Peça o <b style={{color: C.papel}}>Diagnóstico Parcial</b>.<br />Link na bio.</div>
    <div style={{marginTop: 34, background: C.lar, color: '#fff', fontFamily: B, fontWeight: 700, fontSize: 30, padding: '16px 34px', borderRadius: 40}}>Gratuito · pelo WhatsApp</div>
    <div style={{marginTop: 40, fontFamily: T, fontWeight: 700, fontSize: 32, color: C.suave}}>@paggurotech</div>
  </AbsoluteFill>
);

const Reel = ({linhas, dur, rosto}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const L = linhas.map((l) => l[0]);
  const ini = (i) => (i === 0 ? 0 : L[i] - .25);
  let k = 0;
  for (let i = 0; i < CENAS.length; i++) if (t >= ini(i)) k = i;
  const cena = CENAS[k];
  const fc = Math.round((t - ini(k)) * FPS);
  const entra = ease(fc, 0, 9);
  const cheio = cena.tipo === 'cheio';
  return (
    <AbsoluteFill style={{background: C.bg}}>
      {cena.tipo === 'fecho' ? <Fecho f={fc} /> : (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: cheio ? 0 : CORTE, bottom: 0, overflow: 'hidden'}}>
            <Camera rosto={rosto} t={t} linhas={linhas} altura={cheio ? 1920 : 920} />
          </div>
          {!cheio && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: CORTE, overflow: 'hidden', transform: `translateY(${(1 - entra) * -40}px)`, opacity: entra}}>
              <Sequence from={Math.round(ini(k) * FPS)} layout="none">
                {cena.tipo === 'bot' ? <Bot passo={cena.passo} f={fc} /> : <Tela cena={cena} />}
              </Sequence>
            </div>
          )}
          {cheio && (
            <>
              <div style={{position: 'absolute', left: 70, right: 70, top: 230, fontFamily: T, fontWeight: 700, fontSize: 92, lineHeight: 1.02, letterSpacing: -3, color: C.papel, opacity: ease(fc, 2, 12)}}>
                O robô de WhatsApp<br /><span style={{color: C.lar}}>tem um grande problema</span>
              </div>
              <Cartao f={fc} />
            </>
          )}
          <Legenda t={t} linhas={linhas} topo={cheio ? 1640 : CORTE} />
        </>
      )}
      <div style={{position: 'absolute', left: 0, top: 0, height: 8, width: `${Math.min(100, t / dur * 100)}%`, background: C.lar}} />
      {!rosto && <Audio src={staticFile('comentario/mix.wav')} />}
    </AbsoluteFill>
  );
};

const Capa = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <Camera rosto={false} t={0} linhas={[]} altura={1920} />
    <div style={{position: 'absolute', left: 70, right: 70, top: 260, fontFamily: T, fontWeight: 700, fontSize: 104, lineHeight: 1.02, letterSpacing: -3, color: C.papel}}>
      O robô de WhatsApp<br /><span style={{color: C.lar}}>tem um grande problema</span>
    </div>
    <Cartao f={60} />
  </AbsoluteFill>
);

const meta = async ({props}) => {
  const j = await (await fetch(staticFile('comentario/narracao.json'))).json();
  return {durationInFrames: Math.round(j.dur * FPS), props: {...props, linhas: j.linhas, dur: j.dur}};
};

registerRoot(() => (
  <>
    <Composition id="Comentario-robo-whatsapp" component={Reel} width={1080} height={1920} fps={FPS} durationInFrames={900} defaultProps={{linhas: [], dur: 30, rosto: false}} calculateMetadata={meta} />
    <Still id="Capa-robo-whatsapp" component={Capa} width={1080} height={1920} />
  </>
));
