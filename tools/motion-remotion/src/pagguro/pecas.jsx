// Quatro comerciais da Pagguro Tech (24 s cada), no modelo "número de exemplo → conta → dor → saída → chamada".
// Todo texto de produto vem de https://paggurotech.github.io/. Contas e telas ilustrativas levam o selo EXEMPLO.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {ci, ease, pop} from '../marketing/comum';
import {C, T, M, Cena, Rotulo, Titulo, Texto, Cartao, Tag, Chip, Chamada, conta, milhar} from './comum';

// Conteúdo centrado na área segura (longe do topo e dos botões do Instagram).
const Bloco = ({children}) => <div style={{position: 'absolute', left: M, right: M, top: 250, bottom: 430, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}><div>{children}</div></div>;
const Grande = ({children, size = 150, cor = C.lar, style}) => <div style={{fontFamily: T, fontWeight: 700, fontSize: size, letterSpacing: -size * .03, lineHeight: 1, color: cor, ...style}}>{children}</div>;
const Campo = ({f, atraso, rotulo, valor}) => (
  <Cartao f={f} atraso={atraso} style={{padding: '26px 34px', marginBottom: 18, borderRadius: 22}}>
    <div style={{fontSize: 32, color: C.suave}}>{rotulo}</div>
    <div style={{fontFamily: T, fontWeight: 700, fontSize: 56, marginTop: 4}}>{valor}</div>
  </Cartao>
);
const Linha = ({f, atraso, titulo, sub, direita, n}) => {
  const p = ease(f, atraso, atraso + 14);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, background: C.card, border: `2px solid ${C.borda}`, borderRadius: 22, padding: '26px 30px', marginBottom: 16, opacity: p, transform: `translateX(${(1 - p) * 80}px)`}}>
      {n != null && <span style={{flex: 'none', fontFamily: T, fontWeight: 700, fontSize: 34, color: C.claro, width: 50}}>{n}</span>}
      <div style={{flex: 1}}>
        <div style={{fontFamily: T, fontWeight: 700, fontSize: 42, lineHeight: 1.15}}>{titulo}</div>
        {sub && <div style={{fontSize: 30, color: C.suave, marginTop: 6, lineHeight: 1.3}}>{sub}</div>}
      </div>
      {direita}
    </div>
  );
};

/* 1. Dor: a conta das horas */
const dor = [
  {dur: 150, R: ({f}) => <Bloco>
    <Rotulo f={f} atraso={0}>Horas em tarefa repetida</Rotulo>
    <Titulo f={f} atraso={4} linhas={['Quanto do mês', 'seu time gasta', '*repetindo tarefa?*']} style={{marginTop: 34}} />
    <Cartao f={f} atraso={30} style={{marginTop: 70}}>
      <Tag style={{position: 'absolute', top: 30, right: 30}}>Exemplo</Tag>
      <div style={{fontSize: 36, color: C.suave, width: 560, lineHeight: 1.3}}>5 pessoas, 6 horas por semana cada uma</div>
      <Grande style={{marginTop: 22}}>{conta(f, 40, 80, 120)} h<span style={{fontSize: 56, color: C.suave, letterSpacing: 0}}> /mês</span></Grande>
      <div style={{height: 6, borderRadius: 3, background: C.lar, width: `${ease(f, 40, 80) * 62}%`, margin: '18px 0 22px'}} />
      <div style={{fontSize: 34, color: C.suave, lineHeight: 1.35}}>em trabalho que se repete toda semana.</div>
    </Cartao>
  </Bloco>},
  {dur: 150, R: ({f}) => <Bloco>
    <Titulo f={f} atraso={2} linhas={['Parece muito?', '*Faça a conta.*']} />
    <div style={{marginTop: 60}}>
      <Campo f={f} atraso={18} rotulo="Pessoas no time" valor="5" />
      <Campo f={f} atraso={28} rotulo="Horas por semana em tarefa repetida" valor="6" />
      <Campo f={f} atraso={38} rotulo="Semanas no mês" valor="4" />
    </div>
    <Cartao f={f} atraso={54} style={{marginTop: 26, background: '#241A16', borderColor: C.escuro, textAlign: 'center'}}>
      <Tag style={{position: 'absolute', top: 26, right: 26}}>Exemplo</Tag>
      <div style={{fontSize: 34, color: C.suave, textAlign: 'left'}}>5 × 6 × 4</div>
      <Grande size={140} style={{marginTop: 10}}>{conta(f, 62, 100, 120)} h<span style={{fontSize: 52, color: C.suave, letterSpacing: 0}}> /mês</span></Grande>
    </Cartao>
  </Bloco>},
  {dur: 135, R: ({f}) => <Bloco top={340}>
    <Titulo f={f} atraso={2} linhas={['Não é culpa', 'do time.']} />
    <Rotulo f={f} atraso={24} style={{marginTop: 80, color: C.cinza, fontSize: 26}}>Exemplos de rotina</Rotulo>
    <div style={{marginTop: 24}}>
      {['Copiar dado de um sistema para outro', 'Montar o mesmo relatório toda semana', 'Responder a mesma pergunta de sempre'].map((t, i) => <Linha key={t} f={f} atraso={30 + i * 10} titulo={t} />)}
    </div>
    <Titulo f={f} atraso={78} size={80} linhas={['*É rotina.*']} style={{marginTop: 50}} />
  </Bloco>},
  {dur: 120, R: ({f}) => <Bloco top={340}>
    <Rotulo f={f}>Agentes de IA</Rotulo>
    <Titulo f={f} atraso={4} linhas={['E rotina, um', '*agente de IA*', 'executa.']} style={{marginTop: 34}} />
    <Texto f={f} atraso={30} style={{marginTop: 56}}>Agentes e robôs que executam rotinas em:</Texto>
    <div style={{marginTop: 34}}>{['SAP', 'TOTVS', 'Microsoft 365', 'Sistemas web'].map((t, i) => <Chip key={t} f={f} atraso={40 + i * 6}>{t}</Chip>)}</div>
  </Bloco>},
];

/* 2. Benefício: crescer sem inchar o time */
const Barra = ({f, rotulo, de, ate, cor}) => (
  <div style={{marginBottom: 34}}>
    <div style={{fontSize: 34, color: C.suave, marginBottom: 12}}>{rotulo}</div>
    <div style={{height: 64, borderRadius: 16, background: cor, width: `${de + (ate - de) * ease(f, 30, 90)}%`}} />
  </div>
);
const beneficio = [
  {dur: 120, R: ({f}) => <Bloco top={420}>
    <Rotulo f={f}>Tecnologia · IA · Conteúdo</Rotulo>
    <Titulo f={f} atraso={4} size={112} linhas={['Menos trabalho', 'manual.', '*Mais entrega.*']} style={{marginTop: 40}} />
  </Bloco>},
  {dur: 135, R: ({f}) => <Bloco top={340}>
    <Titulo f={f} atraso={2} size={104} linhas={['Crescer', '*sem inchar*', 'o time.']} />
    <Cartao f={f} atraso={22} style={{marginTop: 70, paddingBottom: 14}}>
      <Tag fundo={C.borda} cor={C.suave} style={{position: 'absolute', top: 26, right: 26}}>Ilustração</Tag>
      <Barra f={f} rotulo="Entrega" de={30} ate={100} cor={C.lar} />
      <Barra f={f} rotulo="Tamanho do time" de={30} ate={30} cor={C.cinza} />
    </Cartao>
    <Texto f={f} atraso={50} style={{marginTop: 44}}>Automação, IA e conteúdo para empresas que querem crescer.</Texto>
  </Bloco>},
  {dur: 165, R: ({f}) => <Bloco top={300}>
    <Rotulo f={f}>O que entregamos</Rotulo>
    <Titulo f={f} atraso={4} size={86} linhas={['Cinco eixos,', '*uma equipe só.*']} style={{marginTop: 30}} />
    <div style={{marginTop: 56}}>
      {['Assessoria digital', 'Soluções tecnológicas', 'Marketing digital', 'Criação de produtos digitais', 'Agentes de IA'].map((t, i) => <Linha key={t} f={f} atraso={24 + i * 9} n={`0${i + 1}`} titulo={t} />)}
    </div>
  </Bloco>},
  {dur: 120, R: ({f}) => <Bloco top={440}>
    <Titulo f={f} atraso={2} linhas={['Não sabe por', 'onde *começar?*']} />
    <Texto f={f} atraso={24} size={48} cor={C.papel} style={{marginTop: 60}}>Conte onde seu time perde tempo.</Texto>
    <Texto f={f} atraso={38} size={48} style={{marginTop: 26}}>A gente responde com o que dá para automatizar primeiro.</Texto>
  </Bloco>},
];

/* 3. Demonstração: a rotina passando para o agente */
const tarefas = [['Lançar pedido', 'SAP'], ['Conferir cadastro', 'TOTVS'], ['Enviar relatório', 'Microsoft 365'], ['Atualizar status', 'Sistema web']];
const Painel = ({f, titulo, feitoEm}) => (
  <Cartao f={f} atraso={24} style={{marginTop: 60, background: C.papel, borderColor: C.papel, color: C.bg, padding: 34}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 26}}>
      <span style={{fontFamily: T, fontWeight: 700, fontSize: 44}}>{titulo}</span>
      <Tag fundo="#E3DED2" cor="#4A4E57" style={{letterSpacing: 1, textTransform: 'none', fontSize: 24}}>Dados de demonstração</Tag>
    </div>
    {tarefas.map(([t, s], i) => {
      const entra = ease(f, 32 + i * 7, 46 + i * 7);
      const feito = feitoEm ? pop(f, feitoEm + i * 22) : 0;
      return (
        <div key={t} style={{display: 'flex', alignItems: 'center', gap: 22, background: '#FFFDF8', border: '2px solid #E3DED2', borderRadius: 18, padding: '22px 24px', marginBottom: 14, opacity: entra}}>
          <span style={{flex: 'none', width: 10, height: 70, borderRadius: 5, background: feito > .5 ? C.lar : '#C9C4B8'}} />
          <div style={{flex: 1}}>
            <div style={{fontFamily: T, fontWeight: 700, fontSize: 40}}>{t}</div>
            <div style={{fontSize: 30, color: '#4A4E57'}}>{s}</div>
          </div>
          {feito > .5
            ? <span style={{background: C.lar, color: C.bg, fontWeight: 600, fontSize: 28, padding: '10px 20px', borderRadius: 100, transform: `scale(${feito})`}}>✓ agente</span>
            : <span style={{border: '2px dashed #9A9FA8', color: '#4A4E57', fontWeight: 600, fontSize: 28, padding: '8px 18px', borderRadius: 100}}>na mão</span>}
        </div>
      );
    })}
  </Cartao>
);
const demo = [
  {dur: 150, R: ({f}) => <Bloco>
    <Rotulo f={f}>Agentes de IA</Rotulo>
    <Titulo f={f} atraso={4} linhas={['Seu time faz', 'isso *todo dia.*']} style={{marginTop: 34}} />
    <Painel f={f} titulo="Rotina do dia" />
  </Bloco>},
  {dur: 165, R: ({f}) => <Bloco>
    <Rotulo f={f}>Agentes de IA</Rotulo>
    <Titulo f={f} atraso={4} linhas={['Um agente', '*pode assumir.*']} style={{marginTop: 34}} />
    <Painel f={f} titulo="Rotina do dia" feitoEm={56} />
  </Bloco>},
  {dur: 120, R: ({f}) => <Bloco top={420}>
    <Titulo f={f} atraso={2} linhas={['E o time fica', 'com o que', '*pede gente.*']} />
    <Texto f={f} atraso={30} style={{marginTop: 60}}>Agentes e robôs que executam rotinas em SAP, TOTVS, Microsoft 365 e sistemas web.</Texto>
  </Bloco>},
  {dur: 120, R: ({f}) => <Bloco top={380}>
    <Rotulo f={f}>Soluções tecnológicas</Rotulo>
    <Titulo f={f} atraso={4} linhas={['Feito *sob medida*', 'para a sua', 'operação.']} style={{marginTop: 34}} />
    <div style={{marginTop: 60}}>{['Apps', 'Sistemas', 'Portais', 'Integrações', 'Dados', 'Bots de atendimento'].map((t, i) => <Chip key={t} f={f} atraso={30 + i * 5}>{t}</Chip>)}</div>
  </Bloco>},
];

/* 4. Prova e oferta: de onde viemos e como contratar */
const Numero = ({f, atraso, valor, texto}) => (
  <Cartao f={f} atraso={atraso} style={{marginBottom: 16, padding: '24px 38px', display: 'flex', alignItems: 'center', gap: 34}}>
    <Grande size={104} style={{flex: 'none', width: 380}}>{valor}</Grande>
    <div style={{fontSize: 33, color: C.suave, lineHeight: 1.3}}>{texto}</div>
  </Cartao>
);
// Logos do próprio site, na mesma ordem e com o mesmo tratamento (branco, sem distorção).
const logos = ['rbs.svg', 'atvos.svg', 'esfera.png', 'intercity.svg', 'jolimont.svg', 'safra.svg', 'brb.png', 'siemens.svg'];
const prova = [
  {dur: 105, R: ({f}) => <Bloco top={440}>
    <Rotulo f={f}>De onde viemos</Rotulo>
    <Titulo f={f} atraso={4} linhas={['Experiência de', 'projeto grande,', '*no seu negócio.*']} style={{marginTop: 40}} />
  </Bloco>},
  {dur: 210, R: ({f}) => <Bloco top={290}>
    <Rotulo f={f}>De onde viemos</Rotulo>
    <div style={{marginTop: 40}}>
      <Numero f={f} atraso={6} valor="9+" texto="anos em tecnologia, dados e IA" />
      <Numero f={f} atraso={30} valor={milhar(conta(f, 34, 70, 19751))} texto="matérias com vídeo migradas em um grupo de mídia, 96% sem falha" />
      <Numero f={f} atraso={60} valor={milhar(conta(f, 64, 100, 1519))} texto="fazendas em uma plataforma do agro integrada ao SAP" />
    </div>
    <Rotulo f={f} atraso={116} style={{marginTop: 44, color: C.cinza, fontSize: 26}}>Empresas atendidas</Rotulo>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px 36px', alignItems: 'center', marginTop: 34}}>
      {logos.map((l, i) => <Img key={l} src={staticFile(`pagguro/${l}`)} style={{height: 48, maxWidth: '100%', objectFit: 'contain', objectPosition: 'left', filter: 'brightness(0) invert(1)', opacity: ease(f, 122 + i * 4, 136 + i * 4) * .7}} />)}
    </div>
    <Texto f={f} atraso={150} size={28} cor={C.cinza} style={{marginTop: 34}}>Projetos em que Lucas Aquino, fundador da Pagguro Tech, atuou diretamente ou por meio de consultorias.</Texto>
  </Bloco>},
  {dur: 165, R: ({f}) => <Bloco top={300}>
    <Rotulo f={f}>Como contratar</Rotulo>
    <Titulo f={f} atraso={4} size={86} linhas={['Três formas de', 'trabalhar *com a gente.*']} style={{marginTop: 30}} />
    <div style={{marginTop: 56}}>
      <Linha f={f} atraso={24} n="01" titulo="Consultoria por encontros" sub="Nós orientamos, sua equipe executa." />
      <Linha f={f} atraso={36} n="02" titulo="Projeto de escopo fechado" sub="Escopo, prazo e entrega combinados antes de começar." />
      <Linha f={f} atraso={48} n="03" titulo="Squad alocado" sub="Um time da Pagguro Tech dentro da sua empresa." />
    </div>
  </Bloco>},
  {dur: 75, R: ({f}) => <Bloco top={520}>
    <Titulo f={f} atraso={2} size={104} linhas={['No *seu ritmo.*']} />
    <div style={{marginTop: 60}}>{['Semanal', 'Quinzenal', 'Mensal', 'Personalizado'].map((t, i) => <Chip key={t} f={f} atraso={14 + i * 5}>{t}</Chip>)}</div>
  </Bloco>},
];

export const FRAMES = 720;
export const pecas = [
  {id: 'Pagguro-dor', arquivo: '01-dor-a-conta-das-horas', cenas: dor},
  {id: 'Pagguro-beneficio', arquivo: '02-beneficio-crescer-sem-inchar', cenas: beneficio},
  {id: 'Pagguro-demo', arquivo: '03-demonstracao-agente-na-rotina', cenas: demo},
  {id: 'Pagguro-prova', arquivo: '04-prova-e-como-contratar', cenas: prova},
];

export const Roteiro = ({f, cenas}) => {
  let ini = 0;
  for (const c of cenas) {
    if (f < ini + c.dur) return <Cena f={f - ini} dur={c.dur}><c.R f={f - ini} /></Cena>;
    ini += c.dur;
  }
  return <Chamada f={f - ini} dur={FRAMES - ini} />;
};
