# Trilha sintetizada dos shorts de nichos (20 s). Apenas biblioteca padrão do Python.
import math,random,struct,wave
from pathlib import Path
sr=44100;duration=20;random.seed(7);buf=[0.0]*(sr*duration)
def add(start,length,fn,gain=1):
 for i in range(int(length*sr)):
  at=int(start*sr)+i
  if 0<=at<len(buf):buf[at]+=fn(i/sr)*gain
for hz,g in [(98,.09),(146.83,.06),(196,.04)]:
 add(0,duration,lambda x,hz=hz:math.sin(2*math.pi*hz*x)*min(1,x/.8),g)
for beat in range(40):
 t=beat*.5
 add(t,.25,lambda x:math.sin(2*math.pi*(50*x+7*(1-math.exp(-x*25))))*math.exp(-x*20),.3 if beat%2==0 else .12)
 add(t+.25,.04,lambda x:(random.random()*2-1)*math.exp(-x*110),.04)
# marca a troca de cada bloco: gancho, quatro explicações e fecho
for n,t in enumerate([0,3,6.5,10,13.5,17]):
 hz=[220,261.63,293.66,329.63,392,440][n]
 add(t,.6,lambda x,hz=hz:(math.sin(2*math.pi*hz*x)+.5*math.sin(2*math.pi*hz*1.5*x))*math.exp(-x*7),.14)
with wave.open(str(Path(__file__).parent/'public/trilha-nichos.wav'),'wb') as w:
 w.setparams((1,2,sr,0,'NONE','not compressed'))
 w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v))*min(1,(duration-i/sr)/.8)*26000)) for i,v in enumerate(buf)))
