import fs from 'node:fs';import path from 'node:path';
const root='C:/Users/aaron/OneDrive/Desktop/1999-1',stage=path.dirname(decodeURIComponent(new URL(import.meta.url).pathname).replace(/^\/(\w:)/,'$1')),before=root+'/docs/coherent/before';fs.mkdirSync(before,{recursive:true});
for(const f of fs.readdirSync(stage).filter(f=>/\.(ts|tsx|css)$/.test(f))){const dest=root+'/game/'+f;if(fs.existsSync(dest)&&!fs.existsSync(before+'/'+f))fs.copyFileSync(dest,before+'/'+f);fs.copyFileSync(stage+'/'+f,dest);}
for(const f of fs.readdirSync(stage).filter(f=>f.endsWith('.test.mjs'))){const dest=root+'/scripts/'+f;if(fs.existsSync(dest)&&!fs.existsSync(before+'/'+f))fs.copyFileSync(dest,before+'/'+f);fs.copyFileSync(stage+'/'+f,dest);}
if(!fs.existsSync(before+'/package.json'))fs.copyFileSync(root+'/package.json',before+'/package.json');fs.copyFileSync(stage+'/package-new.json',root+'/package.json');console.log('Installed this scoped update with original source and test backups.');
