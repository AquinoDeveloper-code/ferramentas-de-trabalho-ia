const fs=require('node:fs');const path=require('node:path');const {execFileSync}=require('node:child_process');const root=path.resolve(__dirname,'..');let failures=[];
execFileSync('python3',['-m','unittest','discover','-s','tools/ollama-video-lab','-p','test_*.py'],{cwd:root,stdio:'inherit'});
execFileSync('python3',['-m','unittest','discover','-s','tools/verification-store','-p','test_*.py'],{cwd:root,stdio:'inherit'});
execFileSync('python3',['-m','unittest','discover','-s','tools/processing-queue','-p','test_*.py'],{cwd:root,stdio:'inherit'});
execFileSync('python3',['-m','unittest','discover','-s','tools/url-research-lab','-p','test_*.py'],{cwd:root,stdio:'inherit'});
execFileSync('python3',['-m','unittest','discover','-s','tools/mac-agent-bridge','-p','test_*.py'],{cwd:root,stdio:'inherit'});
execFileSync('python3',['-m','unittest','discover','-s','tools/context-data-bridge/mac','-p','test_*.py'],{cwd:root,stdio:'inherit'});
execFileSync('python3',['-m','unittest','discover','-s','tools/context-data-bridge/client','-p','test_*.py'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/context-data-bridge/cloud/test-worker.mjs'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/npc-memory-lab/test-engine.cjs'],{cwd:root,stdio:'inherit'});
for(const f of ['tools/three-tornado-lab/app.js','tools/three-tornado-lab/capture.cjs','tools/ui-polish-lab/app.js','tools/ui-polish-lab/test-browser.cjs','tools/editor-de-capas/app.js','tools/npc-memory-lab/app.js','tools/npc-memory-lab/engine.js'])execFileSync(process.execPath,['--check',f],{cwd:root,stdio:'inherit'});
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).filter(x=>!['.git','node_modules','downloads','.cache'].includes(x.name)).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)]);}
execFileSync('python3',['scripts/audit_journal.py','check'],{cwd:root,stdio:'inherit'});
execFileSync('python3',['-m','unittest','discover','-s','scripts','-p','test_audit_*.py'],{cwd:root,stdio:'inherit'});
execFileSync('python3',['scripts/channel_index.py','--check'],{cwd:root,stdio:'inherit'});
execFileSync('python3',['scripts/orca_context.py','--check'],{cwd:root,stdio:'inherit'});
const files=walk(root);const secret=/\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|sk-[A-Za-z0-9_-]{40,})\b/;
for(const f of files){const ext=path.extname(f);if(!['.md','.txt','.js','.cjs','.jsx','.json','.html','.yml','.sh','.py','.mjs','.sql','.jsonc',''].includes(ext))continue;const s=fs.readFileSync(f,'utf8');if(secret.test(s))failures.push('Possível credencial em '+path.relative(root,f));if(ext!=='.md')continue;
for(const m of s.matchAll(/\]\(([^)]+)\)/g)){let link=m[1].replace(/^<|>$/g,'').split('#')[0];if(!link||/^[a-z]+:/i.test(link))continue;let target;try{target=path.resolve(path.dirname(f),decodeURIComponent(link));}catch{failures.push('Link inválido em '+f);continue;}if(!fs.existsSync(target))failures.push(path.relative(root,f)+': link ausente '+link);}}
for(const f of files){if(fs.statSync(f).size>50*1024*1024)failures.push('Arquivo muito grande: '+path.relative(root,f));}
if(failures.length){console.error(failures.join('\n'));process.exit(1);}console.log('OK: sintaxe, links Markdown locais, tamanho de arquivos e padrões de credenciais.');
