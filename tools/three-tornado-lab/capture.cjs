// Run the local server first. Development dependency: Playwright. Encoder: FFmpeg.
const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
(async()=>{
 const source=process.env.TORNADO_URL||'http://127.0.0.1:8766/';
 const url=new URL(source);
 url.searchParams.set('still','1');url.searchParams.set('width','270');url.searchParams.set('height','480');
 const output=path.join(__dirname,'output','render-'+Date.now());
 const frames=path.join(output,'frames');fs.mkdirSync(frames,{recursive:true});
 const args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'];
 if(process.env.TORNADO_NO_SANDBOX==='1')args.push('--no-sandbox');
 const browser=await chromium.launch({headless:true,args,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 try{
  const page=await browser.newPage();await page.goto(url.href);
  await page.waitForFunction(()=>Boolean(window.__tornadoLab),{timeout:30000});
  await page.evaluate(()=>window.__tornadoLab.setPlaying(false));
  for(let i=0;i<144;i++){
   const data=await page.evaluate(t=>{window.__tornadoLab.renderAt(t);return window.__tornadoLab.canvas.toDataURL('image/png').split(',')[1];},i/24);
   fs.writeFileSync(path.join(frames,String(i).padStart(4,'0')+'.png'),Buffer.from(data,'base64'));
  }
 }finally{await browser.close();}
 const video=path.join(output,'demo.mp4');
 execFileSync('ffmpeg',['-v','error','-framerate','24','-i',path.join(frames,'%04d.png'),'-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart',video],{stdio:'inherit'});
 console.log(video);
})().catch(e=>{console.error(e.message);process.exitCode=1;});
