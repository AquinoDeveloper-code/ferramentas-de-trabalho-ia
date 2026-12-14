# Trilhas sintetizadas para os comerciais da Pagguro Tech. Apenas biblioteca padrão do Python.
import math,random,struct,wave
from pathlib import Path
sr=44100
def gerar(nome,passo,raiz,notas,duration=24):
 random.seed(11);buf=[0.0]*(sr*duration)
 def add(start,length,fn,gain=1):
  for i in range(int(length*sr)):
   at=int(start*sr)+i
   if 0<=at<len(buf):buf[at]+=fn(i/sr)*gain
 for hz,g in [(raiz,.09),(raiz*1.5,.06),(raiz*2,.04)]:
  add(0,duration,lambda x,hz=hz:math.sin(2*math.pi*hz*x)*min(1,x/.8),g)
 for beat in range(int(duration/passo)):
  t=beat*passo
  add(t,.25,lambda x:math.sin(2*math.pi*(50*x+7*(1-math.exp(-x*25))))*math.exp(-x*20),.3 if beat%2==0 else .1)
  add(t+passo/2,.04,lambda x:(random.random()*2-1)*math.exp(-x*110),.045)
  if beat%4==3:
   hz=notas[(beat//4)%len(notas)]
   add(t,.5,lambda x,hz=hz:math.sin(2*math.pi*hz*x)*math.exp(-x*8),.12)
 with wave.open(str(Path(__file__).parent/f'public/trilha-{nome}.wav'),'wb') as w:
  w.setparams((1,2,sr,0,'NONE','not compressed'))
  w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v))*min(1,(duration-i/sr)/.8)*26000)) for i,v in enumerate(buf)))
gerar('pagguro',.5,98,[294,370,392,440])
# Tipografia cinética: pulso de 0,4 s (12 quadros), o mesmo passo das batidas.
gerar('pagguro-cinetico',.4,110,[330,392,440,494],27)
# Comercial de 34 s (Pagguro-criativos).
gerar('pagguro-criativos',.5,98,[294,370,392,440,494,440],36)
