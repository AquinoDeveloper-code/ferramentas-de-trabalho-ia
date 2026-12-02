# Trilha sintetizada para este MVP. Apenas biblioteca padrão do Python.
import math,random,struct,wave
from pathlib import Path
sr=44100;duration=15;random.seed(42);buf=[0.0]*(sr*duration)
def add(start,length,fn,gain=1):
 for i in range(int(length*sr)):
  at=int(start*sr)+i
  if at<len(buf):buf[at]+=fn(i/sr)*gain
for beat in range(30):
 t=beat*.5
 add(t,.28,lambda x:math.sin(2*math.pi*(48*x+8*(1-math.exp(-x*25))))*math.exp(-x*19),.38)
 if beat%2:add(t,.13,lambda x:(random.random()*2-1)*math.exp(-x*35),.12)
 add(t+.25,.045,lambda x:(random.random()*2-1)*math.exp(-x*100),.055)
for t in [0,2.5,5,8,11.5]:
 add(t,.5,lambda x:math.sin(2*math.pi*(220*x-100*x*x))*math.exp(-x*10),.16)
for i,t in enumerate([.5,1,2,3,3.5,4,5.5,6,6.5,7,8.5,9,9.5,10,10.5,11.5,12,12.5,13,13.5,14]):
 hz=[220,261.63,329.63,440][i%4]
 add(t,.2,lambda x,hz=hz:math.sin(2*math.pi*hz*x)*math.exp(-x*22),.12)
path=Path(__file__).parent/'public/trilha.wav'
with wave.open(str(path),'wb') as w:
 w.setparams((1,2,sr,0,'NONE','not compressed'))
 w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v))*min(1,(duration-i/sr)/.5)*26000)) for i,v in enumerate(buf)))
