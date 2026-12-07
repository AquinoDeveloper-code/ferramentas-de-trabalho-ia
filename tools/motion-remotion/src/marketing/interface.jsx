// Vídeo 4 — "do storyboard ao motion de interface" (guia 27): cartões de storyboard à esquerda,
// interface fictícia à direita, cursor que chega ao alvo antes do clique e tela que responde depois.
// O app "Roda" e as pessoas são fictícios. Técnicas do guia 16: pullback (escala 1.35 → 1) e wipe.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ci, ease, pop, mix, marcar, Mascara, Wipe, Pilula, Grao, fonte} from './comum';

const FUNDO = '#F4F2EC', TINTA = '#1B1B1F', ROXO = '#6C4DF6', BRANCO = '#FFFFFF', DUR = 90;
const PASSOS = [
  ['Receba cada pessoa *pelo nome*.', [330, 150]],
  ['Crie um *ritual* que se repete.', [560, 205]],
  ['Dê palco para *quem participa*.', [556, 300]],
  ['*Conecte* as pessoas entre si.', [330, 610]],
];
const CLIQUE = 34;

const Cursor = ({x, y, f}) => <g transform={`translate(${x} ${y})`}>
  {f >= CLIQUE && f < CLIQUE + 14 && <circle r={ci(f, CLIQUE, CLIQUE + 14, 6, 60)} fill="none" stroke={ROXO} strokeWidth="5" opacity={ci(f, CLIQUE, CLIQUE + 14, 1, 0)} />}
  <path d="M0 0 L0 44 L12 33 L21 52 L30 48 L21 30 L36 30 Z" fill={TINTA} stroke={BRANCO} strokeWidth="3" transform={`scale(${f >= CLIQUE && f < CLIQUE + 5 ? .85 : 1})`} />
</g>;
const Tx = ({x, y, s = 28, fill = TINTA, a = 'start', o = 1, children}) => <text x={x} y={y} fontSize={s} fill={fill} textAnchor={a} opacity={o}>{children}</text>;
const Avatar = ({x, y, r = 34, cor = ROXO, letra}) => <g><circle cx={x} cy={y} r={r} fill={cor} /><Tx x={x} y={y + r * .32} s={r * .9} fill={BRANCO} a="middle">{letra}</Tx></g>;

// Cada painel é desenhado em 660 x 760; "d" é o tempo depois do clique.
function Painel({passo, f}) {
  const d = f - CLIQUE, on = d > 0;
  if (passo === 0) return <>
    <Tx x={40} y={70} s={30} o={.6}>NOVA PESSOA ENTROU</Tx>
    <rect x={40} y={100} width={420} height={96} rx={48} fill={on ? ROXO : BRANCO} stroke={ROXO} strokeWidth="5" />
    <Tx x={250} y={160} s={32} fill={on ? BRANCO : ROXO} a="middle">Dar boas-vindas</Tx>
    <g opacity={pop(d, 6)} transform={`translate(0 ${(1 - pop(d, 6)) * 60})`}>
      <Avatar x={74} y={330} letra="V" cor={TINTA} />
      <rect x={130} y={270} width={490} height={170} rx={30} fill={ROXO} />
      <Tx x={162} y={332} s={34} fill={BRANCO}>Bem-vinda, Ana!</Tx><Tx x={162} y={384} s={28} fill={BRANCO} o={.9}>O que te trouxe aqui?</Tx>
    </g>
    <g opacity={pop(d, 30)} transform={`translate(0 ${(1 - pop(d, 30)) * 60})`}>
      <rect x={40} y={490} width={440} height={110} rx={30} fill="#1B1B1F12" /><Tx x={72} y={556} s={28}>Quero aprender a vender</Tx><Avatar x={556} y={545} letra="A" />
    </g>
  </>;
  if (passo === 1) return <>
    <Tx x={40} y={70} s={30} o={.6}>RITUAIS DA COMUNIDADE</Tx>
    <rect x={40} y={110} width={580} height={190} rx={30} fill={BRANCO} stroke={on ? ROXO : '#1B1B1F22'} strokeWidth="5" />
    <Tx x={76} y={186} s={38}>Dúvida da semana</Tx><Tx x={76} y={240} s={28} o={.6}>toda quinta-feira</Tx>
    <rect x={470} y={170} width={116} height={64} rx={32} fill={on ? ROXO : '#1B1B1F33'} /><circle cx={mix(502, 554, ease(d, 0, 10))} cy={202} r={24} fill={BRANCO} />
    {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((dia, i) => { const lig = on && i === 3, p = pop(d, 14); return <g key={i}>
      <rect x={40 + i * 84} y={360} width={70} height={mix(70, lig ? 130 : 70, p)} rx={18} fill={lig ? ROXO : '#1B1B1F12'} /><Tx x={75 + i * 84} y={406} s={26} a="middle" fill={lig ? BRANCO : TINTA}>{dia}</Tx></g>; })}
    <Tx x={40} y={580} s={30} fill={ROXO} o={pop(d, 26)}>As pessoas passam a esperar.</Tx>
  </>;
  if (passo === 2) return <>
    <Tx x={40} y={70} s={30} o={.6}>PUBLICAÇÕES DOS MEMBROS</Tx>
    <rect x={40} y={110} width={580} height={300} rx={30} fill={BRANCO} stroke={on ? ROXO : '#1B1B1F22'} strokeWidth="5" />
    <Avatar x={100} y={176} letra="L" cor={TINTA} /><Tx x={152} y={170} s={32}>Lia</Tx><Tx x={152} y={206} s={24} o={.55}>membro</Tx>
    <Tx x={76} y={284} s={30}>Testei a ideia de ontem</Tx><Tx x={76} y={326} s={30}>e deu certo. Veja:</Tx>
    <path d="M556 262 l12 26 28 4 -20 20 5 28 -25 -13 -25 13 5 -28 -20 -20 28 -4 z" fill={on ? ROXO : 'none'} stroke={ROXO} strokeWidth="5" transform={`translate(556 300) scale(${on ? 1 + .25 * Math.max(0, 1 - d / 10) : 1}) translate(-556 -300)`} />
    <g opacity={pop(d, 8)}><rect x={330} y={132} width={260} height={56} rx={28} fill={ROXO} /><Tx x={460} y={170} s={24} fill={BRANCO} a="middle">EM DESTAQUE</Tx></g>
    <Tx x={40} y={500} s={30} fill={ROXO} o={pop(d, 24)}>Quem é visto, volta a participar.</Tx>
  </>;
  const pts = [[130, 150], [530, 150], [130, 470], [530, 470]], letras = ['A', 'L', 'R', 'M'];
  return <>
    <Tx x={40} y={70} s={30} o={.6}>MEMBROS COM O MESMO OBJETIVO</Tx>
    {[[0, 1], [0, 2], [1, 3], [2, 3], [0, 3]].map(([a, b], i) => { const p = ease(d, 4 + i * 6, 22 + i * 6); return <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={mix(pts[a][0], pts[b][0], p)} y2={mix(pts[a][1], pts[b][1], p)} stroke={ROXO} strokeWidth="6" strokeLinecap="round" opacity={on ? 1 : 0} />; })}
    {pts.map(([x, y], i) => <Avatar key={i} x={x} y={y} r={54} letra={letras[i]} cor={i % 3 ? TINTA : ROXO} />)}
    <rect x={160} y={560} width={340} height={96} rx={48} fill={on ? ROXO : BRANCO} stroke={ROXO} strokeWidth="5" /><Tx x={330} y={620} s={32} fill={on ? BRANCO : ROXO} a="middle">Apresentar</Tx>
  </>;
}

function App({f}) {
  const passo = Math.min(3, Math.floor(f / DUR)), lf = f - passo * DUR;
  const alvo = PASSOS[passo][1], de = passo === 0 ? [600, 720] : PASSOS[passo - 1][1], p = ease(lf, 6, 30);
  const zoom = mix(1.35, 1, ease(f, 0, 30));
  return <AbsoluteFill style={{background: FUNDO, color: TINTA}}>
    <div style={{position: 'absolute', top: 170, left: 64, fontSize: 26, letterSpacing: 4, opacity: .6}}>COMO CRIAR UMA COMUNIDADE · {passo + 1}/4</div>
    <div key={passo} style={{position: 'absolute', top: 240, left: 64, right: 64, fontSize: 74, lineHeight: 1.1, letterSpacing: -3, opacity: ci(lf, 0, 10, 0, 1), transform: `translateY(${(1 - ease(lf, 0, 16)) * 30}px)`}}>{marcar(PASSOS[passo][0], ROXO)}</div>
    <div style={{position: 'absolute', top: 520, left: 50, width: 980, height: 920, borderRadius: 40, background: BRANCO, boxShadow: '0 30px 80px #1B1B1F26', transform: `scale(${zoom})`, transformOrigin: '70% 30%', overflow: 'hidden'}}>
      <div style={{height: 84, borderBottom: '3px solid #1B1B1F14', display: 'flex', alignItems: 'center', gap: 16, padding: '0 34px', fontSize: 28}}>
        <span style={{width: 26, height: 26, borderRadius: 26, background: ROXO}} />Roda · comunidade<span style={{marginLeft: 'auto', fontSize: 20, opacity: .45, letterSpacing: 2}}>APP FICTÍCIO</span></div>
      <div style={{position: 'absolute', top: 110, left: 30, width: 230}}>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{height: 176, marginBottom: 20, borderRadius: 22, border: `4px solid ${i === passo ? ROXO : '#1B1B1F1F'}`, background: i === passo ? '#6C4DF614' : 'transparent', boxSizing: 'border-box', padding: 18, opacity: i <= passo ? 1 : .45}}>
          <div style={{fontSize: 22, letterSpacing: 2, color: i === passo ? ROXO : TINTA}}>CENA {i + 1}</div>
          <div style={{marginTop: 16, height: 14, width: 150, borderRadius: 7, background: '#1B1B1F26'}} /><div style={{marginTop: 12, height: 14, width: 100, borderRadius: 7, background: '#1B1B1F26'}} />
          {i < passo && <div style={{marginTop: 18, fontSize: 30, color: ROXO}}>✓</div>}
        </div>)}
      </div>
      <svg width="660" height="760" viewBox="0 0 660 760" style={{position: 'absolute', top: 110, left: 290, fontFamily: fonte, overflow: 'visible'}}>
        <g opacity={ci(lf, 0, 8, 0, 1)}><Painel passo={passo} f={lf} /></g>
        <Cursor x={mix(de[0], alvo[0], p)} y={mix(de[1], alvo[1], p)} f={lf} />
      </svg>
    </div>
  </AbsoluteFill>;
}

const Abre = ({f}) => <AbsoluteFill style={{background: ROXO, color: BRANCO}}>
  <div style={{position: 'absolute', top: 470, left: 64, fontSize: 132, lineHeight: 1.02, letterSpacing: -6}}>
    <Mascara f={f} atraso={2}>Comunidade</Mascara><Mascara f={f} atraso={8}>se constrói</Mascara><Mascara f={f} atraso={14} style={{color: TINTA}}>em 4 gestos.</Mascara></div>
  <div style={{position: 'absolute', top: 1010, left: 64, fontSize: 44, opacity: ci(f, 30, 42, 0, 1)}}>Nenhum deles depende de alcance.</div>
</AbsoluteFill>;
const Fecha = ({f}) => <AbsoluteFill style={{background: TINTA, color: BRANCO}}>
  <div style={{position: 'absolute', top: 480, left: 64, fontSize: 110, lineHeight: 1.06, letterSpacing: -5}}>
    <Mascara f={f} atraso={10}>Seguidor</Mascara><Mascara f={f} atraso={16}>assiste.</Mascara><Mascara f={f} atraso={28} style={{color: '#A996FF'}}>Comunidade</Mascara><Mascara f={f} atraso={34} style={{color: '#A996FF'}}>conversa.</Mascara></div>
  <div style={{position: 'absolute', top: 1260, left: 64}}><Pilula f={f} atraso={48} fundo={ROXO} cor={BRANCO}>ENVIE PARA QUEM CUIDA DO GRUPO ↗</Pilula></div>
</AbsoluteFill>;

export const Interface = ({f}) => <AbsoluteFill style={{fontFamily: fonte}}>
  {f < DUR + 12 && <Abre f={f} />}
  {f >= DUR && f < DUR * 5 + 12 && <Wipe f={f - DUR} de="baixo"><App f={Math.min(f - DUR, DUR * 4 - 1)} /></Wipe>}
  {f >= DUR * 5 && <Wipe f={f - DUR * 5} de="esquerda"><Fecha f={f - DUR * 5} /></Wipe>}
  <Grao o={.025} />
</AbsoluteFill>;
