// Comercial "O que eu posto hoje?" (com narração, em versão normal e acelerada): a dona de um negócio sem saber que criativo fazer, e a consultoria
// entregando ideias, Stories em três telas e cronograma. Conteúdo com base nos guias 33 (Stories em três telas),
// 17 (só sai o que foi aprovado) e 39 (briefing sem fato inventado). A personagem é fictícia e leva selo na tela.
import React from 'react';
import {ci, ease, pop} from '../marketing/comum';
import {C, T, M, Cena, Rotulo, Titulo, Texto, Cartao, Tag, Logo, Marca} from './comum';

const PELE = '#D9A07E', PELE2 = '#BE8263', CABELO = '#2B1D1A', OLHO = '#1E1512';

// Personagem ilustrada. pensa=1 (mão no queixo, olhar para cima) até pensa=0 (sorrindo, mãos no notebook).
const Mulher = ({f, pensa = 1, w = 600}) => {
  const pisca = (f % 96) > 91 ? .12 : 1;
  const incl = pensa * (4 + Math.sin(f / 22) * 2.2);
  const sobe = Math.sin(f / 30) * 3;
  const olhoY = 238 - pensa * 5, olhoX = pensa * 4;
  return (
    <svg width={w} height={w * 640 / 600} viewBox="0 0 600 640" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g transform={`translate(0 ${sobe})`}>
        <path d="M150 640C150 452 212 388 300 388s150 64 150 252z" fill={C.lar} />
        <path d="M262 390q38 34 76 0" stroke={C.escuro} strokeWidth="8" />
        <g transform={`rotate(${incl} 300 340)`}>
          <path d="M194 262C176 128 246 66 302 66s126 62 106 196l10 124q-116 40-234 0z" fill={CABELO} />
          <rect x="274" y="296" width="52" height="96" rx="22" fill={PELE2} />
          <ellipse cx="300" cy="228" rx="78" ry="90" fill={PELE} />
          <path d="M220 222c-2-76 42-108 88-104 52 4 78 44 74 104-18-34-50-58-90-64-30 10-56 34-72 64z" fill={CABELO} />
          <ellipse cx={270 + olhoX} cy={olhoY} rx="7.5" ry={10 * pisca} fill={OLHO} />
          <ellipse cx={330 + olhoX} cy={olhoY} rx="7.5" ry={10 * pisca} fill={OLHO} />
          <path d={`M254 ${214 - pensa * 4}q16-9 32-2`} stroke={CABELO} strokeWidth="6" />
          <path d={`M314 ${212 - pensa * 12}q16-9 32 0`} stroke={CABELO} strokeWidth="6" />
          <circle cx="246" cy="268" r="15" fill={C.lar} opacity=".22" />
          <circle cx="354" cy="268" r="15" fill={C.lar} opacity=".22" />
          <path d={`M${280 + pensa * 8} ${280 + pensa * 4}q${22 - pensa * 8} ${20 - pensa * 24} ${44 - pensa * 16} 0`} stroke={C.escuro} strokeWidth="7" />
        </g>
      </g>
      <rect x="150" y="452" width="300" height="176" rx="18" fill="#2A2F38" stroke={C.borda} strokeWidth="4" />
      <circle cx="300" cy="540" r="20" fill={C.lar} />
      <path d="M94 630h412" stroke={C.borda} strokeWidth="8" />
      {pensa > .5 && <g transform={`translate(0 ${sobe})`}>
        <path d="M470 626L352 356" stroke="#E55F33" strokeWidth="58" />
        <circle cx="338" cy="328" r="30" fill={PELE} />
      </g>}
    </svg>
  );
};

// Balão de pensamento: entra com mola e fica flutuando.
const Balao = ({f, atraso, x, y, children, giro = 0}) => {
  const p = pop(f, atraso);
  return (
    <div style={{position: 'absolute', left: x, top: y + Math.sin((f + atraso * 7) / 18) * 10, transform: `scale(${p}) rotate(${giro}deg)`, background: C.papel, color: C.bg, fontFamily: T, fontWeight: 700, fontSize: 44, padding: '22px 34px', borderRadius: 44, whiteSpace: 'nowrap', boxShadow: '0 14px 40px rgba(0,0,0,.35)'}}>{children}</div>
  );
};
const Bolha = ({f, atraso, x, y, r}) => <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: C.papel, transform: `scale(${pop(f, atraso)})`}} />;
const Selo = ({f, atraso = 20, children, style}) => <div style={{position: 'absolute', opacity: ease(f, atraso, atraso + 12), ...style}}><Tag fundo={C.card} cor={C.cinza} style={{border: `2px solid ${C.borda}`}}>{children}</Tag></div>;
const Topo = ({children, top = 270}) => <div style={{position: 'absolute', left: M, right: M, top}}>{children}</div>;

/* 1. A pergunta de toda semana */
const Pergunta = ({f}) => <>
  <Topo>
    <Rotulo f={f}>Toda semana, a mesma pergunta</Rotulo>
    <Titulo f={f} atraso={4} size={112} linhas={['O que eu', '*posto hoje?*']} style={{marginTop: 30}} />
  </Topo>
  <div style={{position: 'absolute', left: 220, top: 810, opacity: ease(f, 6, 22), transform: `translateY(${(1 - ease(f, 6, 26)) * 80}px)`}}><Mulher f={f} w={640} /></div>
  <Bolha f={f} atraso={36} x={452} y={872} r={11} /><Bolha f={f} atraso={40} x={410} y={826} r={17} />
  <Balao f={f} atraso={46} x={84} y={690} giro={-4}>Story ou Reels?</Balao>
  <Balao f={f} atraso={66} x={610} y={730} giro={3}>Que legenda?</Balao>
  <Balao f={f} atraso={86} x={50} y={960} giro={3}>Que dia?</Balao>
  <Balao f={f} atraso={104} x={790} y={930} giro={-3}>Que hora?</Balao>
  <Selo f={f} atraso={30} style={{left: M, top: 600}}>Ilustração · personagem fictícia</Selo>
</>;

/* 2. Sem rotina, o perfil fica parado */
const dias = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
const Parado = ({f}) => <>
  <Topo>
    <Titulo f={f} atraso={2} size={100} linhas={['Ideia solta', '*não vira rotina.*']} />
    <Cartao f={f} atraso={20} style={{marginTop: 64, padding: 44}}>
      <Tag style={{position: 'absolute', top: 34, right: 34}}>Exemplo</Tag>
      <div style={{fontFamily: T, fontWeight: 700, fontSize: 46}}>Seu mês de conteúdo</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 14, marginTop: 34}}>
        {dias.map((d, i) => <div key={i} style={{textAlign: 'center', fontSize: 28, color: C.cinza, fontWeight: 600}}>{d}</div>)}
        {Array.from({length: 28}, (_, i) => {
          const posto = [2, 11, 19].includes(i), p = ease(f, 28 + i, 40 + i);
          return <div key={i} style={{height: 96, borderRadius: 16, border: `2px ${posto ? 'solid' : 'dashed'} ${posto ? C.lar : C.borda}`, background: posto ? '#241A16' : 'transparent', opacity: p, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {posto && <span style={{width: 26, height: 26, borderRadius: 26, background: C.lar, transform: `scale(${pop(f, 46 + i)})`}} />}
          </div>;
        })}
      </div>
    </Cartao>
    <Texto f={f} atraso={84} size={48} cor={C.papel} style={{marginTop: 54, fontWeight: 600}}>Posta quando dá.</Texto>
    <Texto f={f} atraso={96} size={48} style={{marginTop: 8}}>Some quando a semana aperta.</Texto>
  </Topo>
</>;

/* 3. Virada: a consultoria */
const Virada = ({f}) => <div style={{position: 'absolute', left: M, right: M, top: 250, bottom: 430, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
  <div style={{transform: `scale(${pop(f, 0)})`, transformOrigin: 'left center'}}><Logo size={260} /></div>
  <Rotulo f={f} atraso={8} style={{marginTop: 50}}>Consultoria Pagguro Tech</Rotulo>
  <Titulo f={f} atraso={12} size={108} linhas={['A gente monta', 'isso *com você.*']} style={{marginTop: 30}} />
  <Texto f={f} atraso={34} size={44} style={{marginTop: 44}}>Posicionamento, calendário de conteúdo e produção de vídeos e posts.</Texto>
</div>;

/* 4. O que você recebe */
const Passo = ({f, n, nome, linhas, children}) => <Topo top={330}>
  <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: ease(f, 0, 12)}}>
    <span style={{fontFamily: T, fontWeight: 700, fontSize: 40, color: C.bg, background: C.lar, borderRadius: 100, width: 84, height: 84, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</span>
    <span style={{fontSize: 34, fontWeight: 600, letterSpacing: 6, textTransform: 'uppercase', color: C.claro}}>{nome}</span>
    <span style={{flex: 1, height: 4, borderRadius: 4, background: C.borda, position: 'relative', overflow: 'hidden'}}><span style={{position: 'absolute', inset: 0, background: C.lar, width: `${n / 3 * 100}%`}} /></span>
  </div>
  <Titulo f={f} atraso={4} size={96} linhas={linhas} style={{marginTop: 44}} />
  {children}
</Topo>;

const ideias = [['Dúvida', 'A pergunta que o cliente sempre faz'], ['Bastidor', 'Como o seu serviço é feito'], ['Prova', 'O antes e depois de uma entrega'], ['Convite', 'O próximo passo para quem gostou']];
const Ideias = ({f}) => <Passo f={f} n={1} nome="Ideias" linhas={['Pautas que saem', '*do seu negócio.*']}>
  <div style={{marginTop: 56}}>
    {ideias.map(([tipo, texto], i) => {
      const p = ease(f, 20 + i * 9, 34 + i * 9);
      return <div key={tipo} style={{display: 'flex', alignItems: 'center', gap: 28, background: C.card, border: `2px solid ${C.borda}`, borderRadius: 24, padding: '30px 34px', marginBottom: 18, opacity: p, transform: `translateX(${(1 - p) * 90}px)`}}>
        <span style={{flex: 'none', width: 190, fontFamily: T, fontWeight: 700, fontSize: 40, color: C.claro}}>{tipo}</span>
        <span style={{fontSize: 38, lineHeight: 1.25}}>{texto}</span>
      </div>;
    })}
  </div>
  <Selo f={f} atraso={56} style={{position: 'relative', marginTop: 14}}>Exemplos de pauta</Selo>
</Passo>;

const telas = [['Abertura', 'Abre a pergunta', C.lar, C.bg], ['Meio', 'Entrega a ideia', C.papel, C.bg], ['Convite', 'Chama para a conversa', '#241A16', C.papel]];
const Stories = ({f}) => <Passo f={f} n={2} nome="Story Maker" linhas={['Stories prontos,', '*em três telas.*']}>
  <div style={{display: 'flex', gap: 24, marginTop: 60}}>
    {telas.map(([nome, sub, fundo, cor], i) => {
      const p = pop(f, 20 + i * 10);
      return <div key={nome} style={{flex: 1, height: 520, borderRadius: 36, background: fundo, color: cor, border: `3px solid ${i === 2 ? C.lar : 'transparent'}`, padding: 26, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transform: `translateY(${(1 - p) * 160}px) rotate(${(i - 1) * 2.5 * p}deg)`, opacity: Math.min(1, p * 1.4)}}>
        <div style={{display: 'flex', gap: 6}}>{[0, 1, 2].map((k) => <span key={k} style={{flex: 1, height: 6, borderRadius: 6, background: cor, opacity: k <= i ? .9 : .25}} />)}</div>
        <div>
          <div style={{fontSize: 24, fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', opacity: .7}}>Tela {i + 1}</div>
          <div style={{fontFamily: T, fontWeight: 700, fontSize: 50, lineHeight: 1.05, marginTop: 8}}>{nome}</div>
          <div style={{fontSize: 30, lineHeight: 1.25, marginTop: 14}}>{sub}</div>
        </div>
      </div>;
    })}
  </div>
  <Selo f={f} atraso={50} style={{position: 'relative', marginTop: 36}}>Telas ilustrativas</Selo>
</Passo>;

const agenda = [['Seg', 'Stories', '09:00'], ['Qua', 'Reels', '12:00'], ['Sex', 'Carrossel', '18:30']];
const Cronograma = ({f}) => <Passo f={f} n={3} nome="Cronograma" linhas={['Cada peça com', '*dia e hora.*']}>
  <Cartao f={f} atraso={18} style={{marginTop: 56, padding: '20px 38px'}}>
    {agenda.map(([dia, peca, hora], i) => {
      const p = ease(f, 26 + i * 10, 40 + i * 10), ok = pop(f, 48 + i * 10);
      return <div key={dia} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '30px 0', borderTop: i ? `2px solid ${C.borda}` : 0, opacity: p}}>
        <span style={{flex: 'none', width: 110, fontFamily: T, fontWeight: 700, fontSize: 44, color: C.claro}}>{dia}</span>
        <span style={{flex: 1, fontFamily: T, fontWeight: 700, fontSize: 48}}>{peca}</span>
        <span style={{fontSize: 40, color: C.suave}}>{hora}</span>
        <span style={{flex: 'none', width: 60, height: 60, borderRadius: 60, background: C.lar, color: C.bg, fontSize: 38, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok})`}}>✓</span>
      </div>;
    })}
  </Cartao>
  <Texto f={f} atraso={62} size={44} cor={C.papel} style={{marginTop: 44, fontWeight: 600}}>Você revisa. Só sai o que foi aprovado.</Texto>
  <Selo f={f} atraso={50} style={{position: 'relative', marginTop: 30}}>Exemplo de semana</Selo>
</Passo>;

/* 5. Chamada: mesma oferta das outras peças (Diagnóstico Parcial gratuito) */
const Final = ({f}) => {
  const palavra = 'DIAGNÓSTICO PARCIAL';
  const n = Math.floor(ci(f, 44, 44 + palavra.length * 2, 0, palavra.length));
  return <>
    <div style={{position: 'absolute', left: M, top: 250, opacity: ease(f, 0, 14)}}><Mulher f={f} pensa={0} w={330} /></div>
    <div style={{position: 'absolute', left: 450, top: 330}}>
      {['Ideias', 'Stories', 'Cronograma'].map((t, i) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 22, transform: `scale(${pop(f, 8 + i * 7)})`, transformOrigin: 'left center'}}>
        <span style={{width: 56, height: 56, borderRadius: 56, background: C.lar, color: C.bg, fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</span>
        <span style={{fontFamily: T, fontWeight: 700, fontSize: 54}}>{t}</span>
      </div>)}
    </div>
    <Topo top={660}>
      <Titulo f={f} atraso={16} size={92} linhas={['Seu conteúdo', '*com rotina.*']} />
      <Texto f={f} atraso={34} size={46} cor={C.papel} style={{marginTop: 50, fontWeight: 600}}>Manda no WhatsApp:</Texto>
      <div style={{marginTop: 24, display: 'flex', justifyContent: 'flex-end', opacity: ease(f, 38, 48)}}>
        <div style={{background: C.lar, color: C.bg, fontFamily: T, fontWeight: 700, fontSize: 64, letterSpacing: -1, padding: '32px 40px', borderRadius: '36px 36px 8px 36px', minWidth: 300, minHeight: 146, whiteSpace: 'nowrap', boxSizing: 'border-box'}}>
          {palavra.slice(0, n)}<span style={{opacity: Math.floor(f / 12) % 2 ? 0 : 1}}>|</span>
        </div>
      </div>
      <Texto f={f} atraso={88} size={38} style={{marginTop: 30}}>Gratuito. O botão do WhatsApp está no site.</Texto>
      <Marca f={f} atraso={100} style={{marginTop: 64}} />
    </Topo>
  </>;
};

// As durações de cada versão (normal e acelerada) ficam em criativos.tempos.json, medidas pela narração.
const cenas = [Pergunta, Parado, Virada, Ideias, Stories, Cronograma, Final];
export const Criativos = ({f, dur: tempos}) => {
  let ini = 0;
  for (const [i, R] of cenas.entries()) {
    const dur = tempos[i];
    const ultima = R === Final;
    if (f < ini + dur || ultima) return <Cena f={f - ini} dur={ultima ? dur + 40 : dur}><R f={f - ini} /></Cena>;
    ini += dur;
  }
  return null;
};
