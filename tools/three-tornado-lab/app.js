import * as THREE from './vendor/three.module.js';
const canvas=document.querySelector('#scene');
const status=document.querySelector('#status');
const play=document.querySelector('#play');
const slider=document.querySelector('#time');
const DURATION=6;
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true,alpha:false});}
catch{status.textContent='WebGL indisponível. Ative a aceleração gráfica ou teste outro navegador. Veja o MP4 de demonstração na coleção.';document.querySelectorAll('button,input').forEach(el=>el.disabled=true);throw new Error('WebGL indisponível');}
const params=new URLSearchParams(location.search);
const size=(key,fallback)=>{const n=Number(params.get(key));return Number.isFinite(n)&&n>=180&&n<=1080?Math.round(n):fallback;};
const width=size('width',540),height=size('height',960);
renderer.setPixelRatio(1);renderer.setSize(width,height,false);renderer.setClearColor('#142e39');
renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();scene.fog=new THREE.Fog('#142e39',11,24);
const camera=new THREE.PerspectiveCamera(42,width/height,.1,60);
camera.position.set(7,5,11);camera.lookAt(0,2.6,0);
scene.add(new THREE.AmbientLight('#d3eee0',2));
const sun=new THREE.DirectionalLight('#fff0d1',3);sun.position.set(4,8,3);scene.add(sun);
const ground=new THREE.Mesh(new THREE.CylinderGeometry(4,4,.12,64),new THREE.MeshStandardMaterial({color:'#476959',roughness:1}));ground.position.y=-.1;scene.add(ground);
const grid=new THREE.GridHelper(7,14,'#608979','#3c5f54');grid.position.y=-.02;scene.add(grid);
for(let i=0;i<8;i++){const hill=new THREE.Mesh(new THREE.ConeGeometry(.5+(i%3)*.15,.6+(i%2)*.5,5),new THREE.MeshStandardMaterial({color:i%2?'#68836a':'#4e715e',roughness:1}));const a=i*Math.PI/4;hill.position.set(Math.cos(a)*3,.25,Math.sin(a)*3);scene.add(hill);}
const vortex=new THREE.Group();scene.add(vortex);
const cone=new THREE.Mesh(new THREE.ConeGeometry(1.7,5,40,1,true),new THREE.MeshBasicMaterial({color:'#90e8d2',transparent:true,opacity:.06,side:THREE.DoubleSide,depthWrite:false}));cone.rotation.z=Math.PI;cone.position.y=2.5;vortex.add(cone);
const rings=[];
for(let i=0;i<18;i++){const u=i/17;const radius=.18+Math.pow(u,1.25)*1.55;const points=[];for(let j=0;j<=80;j++){const a=j/80*Math.PI*2;points.push(new THREE.Vector3(Math.cos(a)*radius,u*5,Math.sin(a)*radius));}const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:i%3?'#8edcc9':'#def5b8',transparent:true,opacity:.24}));rings.push(line);vortex.add(line);}
const COUNT=420;
const positions=new Float32Array(COUNT*3);
const colors=new Float32Array(COUNT*3);
let seed=307;
const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const seeds=Array.from({length:COUNT},()=>({u:rand(),a:rand()*Math.PI*2,r:rand(),speed:.6+rand()*.7}));
for(let i=0;i<COUNT;i++){const color=new THREE.Color(i%7===0?'#f1dc9c':'#a5e8d4');colors.set([color.r,color.g,color.b],i*3);}
const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
const particles=new THREE.Points(geometry,new THREE.PointsMaterial({size:.045,vertexColors:true,transparent:true,opacity:.9,depthWrite:false}));vortex.add(particles);
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!params.has('still');
let elapsed=0,last=performance.now();
function renderAt(seconds){
 const t=THREE.MathUtils.clamp(Number(seconds)||0,0,DURATION);elapsed=t;
 for(let i=0;i<COUNT;i++){const s=seeds[i];const u=(s.u+t*.1*s.speed)%1;const y=u*5;const radius=(.18+Math.pow(u,1.25)*1.55)*(.7+s.r*.3);const angle=s.a+t*2.4*s.speed+u*7;positions[i*3]=Math.cos(angle)*radius+Math.sin(y*.8+t*.6)*.12;positions[i*3+1]=y;positions[i*3+2]=Math.sin(angle)*radius;}
 geometry.attributes.position.needsUpdate=true;
 rings.forEach((ring,i)=>{ring.rotation.y=t*.25+i*.1;ring.position.x=Math.sin(i/17*4+t*.6)*.12;});
 vortex.rotation.y=Math.sin(t*.5)*.2;
 renderer.render(scene,camera);slider.value=String(t);document.querySelector('#clock').textContent=t.toFixed(2)+' s';
 return t;
}
function sync(){play.textContent=playing?'Pausar':'Reproduzir';play.setAttribute('aria-pressed',String(playing));}
play.addEventListener('click',()=>{playing=!playing;last=performance.now();sync();});
slider.addEventListener('input',()=>{playing=false;renderAt(slider.value);sync();});
document.querySelector('#reset').addEventListener('click',()=>{renderAt(0);last=performance.now();});
document.querySelector('#png').addEventListener('click',()=>{canvas.toBlob(blob=>{if(!blob){status.textContent='Não foi possível exportar este quadro.';return;}const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='tornado-original.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='PNG da cena preparado. Os textos da interface não fazem parte do canvas.';},'image/png');});
function tick(now){if(playing){const dt=Math.min((now-last)/1000,.1);renderAt((elapsed+dt)%DURATION);}last=now;requestAnimationFrame(tick);}
window.__tornadoLab={renderAt,setPlaying(value){playing=Boolean(value);last=performance.now();sync();},canvas,duration:DURATION};
renderAt(0);sync();status.textContent='Cena pronta. Pausa e controle de tempo disponíveis.';requestAnimationFrame(tick);
