import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const stage=path.dirname(fileURLToPath(import.meta.url));
const target='C:/Users/aaron/OneDrive/Desktop/1999-1';
const report=target+'/docs/squad-expansion';await fs.mkdir(report+'/before',{recursive:true});
const changed=[];
for(const name of await fs.readdir(stage)){
 let dest;if(name==='vite.config.ts')dest=target+'/'+name;else if(/\.(ts|tsx|css)$/.test(name)||['catalog-art.json','expansion-art.json','item-image-manifest.json'].includes(name))dest=target+'/game/'+name;
 else if(name==='package.json')dest=target+'/'+name;
 else if(name.endsWith('.test.mjs')||['prepare-chechnya.mjs','validate-chechnya.mjs'].includes(name))dest=target+'/scripts/'+name;
 else continue;
 const next=await fs.readFile(stage+'/'+name),old=await fs.readFile(dest).catch(()=>null);if(old?.equals(next))continue;
 const backup=report+'/before/'+path.relative(target,dest);await fs.mkdir(path.dirname(backup),{recursive:true});if(old)await fs.writeFile(backup,old,{flag:'wx'}).catch(e=>{if(e.code!=='EEXIST')throw e;});await fs.writeFile(dest,next);changed.push(path.relative(target,dest));
}
for(const name of await fs.readdir(stage+'/assets')){const dest=target+'/public/art/'+name,old=await fs.readFile(dest).catch(()=>null),next=await fs.readFile(stage+'/assets/'+name);if(old?.equals(next))continue;const backup=report+'/before/public/art/'+name;await fs.mkdir(path.dirname(backup),{recursive:true});if(old)await fs.writeFile(backup,old,{flag:'wx'}).catch(e=>{if(e.code!=='EEXIST')throw e;});await fs.writeFile(dest,next);changed.push('public/art/'+name);}
const obsolete=target+'/game/Squad.tsx';if(path.resolve(obsolete).startsWith(path.resolve(target)+path.sep)){await fs.unlink(obsolete).catch(e=>{if(e.code!=='ENOENT')throw e;});}
await fs.copyFile(stage+'/image-prompts.json',report+'/image-prompts.json');
await fs.writeFile(report+'/changed-files.json',JSON.stringify(changed,null,2));console.log('Installed '+changed.length+' changed files with originals retained.');
