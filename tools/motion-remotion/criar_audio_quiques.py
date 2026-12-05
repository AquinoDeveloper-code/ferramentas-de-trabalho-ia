# Trilha sintetizada do reel de quiques: base suave + um toque a cada quique.
# Lê os mesmos arcos do vídeo (src/quiques.data.json). Apenas biblioteca padrão.
import json,math,struct,wave
from pathlib import Path
raiz=Path(__file__).parent
d=json.loads((raiz/'src/quiques.data.json').read_text())
sr=44100;duration=d['duracaoFrames']/d['fps'];buf=[0.0]*int(sr*duration)
def add(start,length,fn,gain=1):
 for i in range(int(length*sr)):
  at=int(start*sr)+i
  if 0<=at<len(buf):buf[at]+=fn(i/sr)*gain
def tempo(x):
 f=d['inicioFrame']+(x-d['x0'])/(d['x1']-d['x0'])*(d['fimFrame']-d['inicioFrame'])
 return f/d['fps']
# base: acorde longo e discreto
for hz,g in [(110,.10),(164.81,.07),(220,.05)]:
 add(0,duration,lambda x,hz=hz:math.sin(2*math.pi*hz*x)*min(1,x/.6),g)
# quiques: nota mais aguda e mais forte quanto mais alto o arco
for n,t in enumerate(d['trilhas']):
 x=d['x0']
 for w,h in t['arcos']:
  if h>0:
   hz=[220,277.18,329.63][n]*(1+h/330)
   add(tempo(x),.22,lambda s,hz=hz:math.sin(2*math.pi*hz*s)*math.exp(-s*24),.05+.12*min(1,h/330))
  x+=w
# impulsos: batida grave
for x in d['trilhas'][0]['impulsos']:
 add(tempo(x),.35,lambda s:math.sin(2*math.pi*(55*s+6*(1-math.exp(-s*25))))*math.exp(-s*14),.4)
with wave.open(str(raiz/'public/trilha-quiques.wav'),'wb') as w:
 w.setparams((1,2,sr,0,'NONE','not compressed'))
 w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v))*min(1,(duration-i/sr)/.6)*26000)) for i,v in enumerate(buf)))
