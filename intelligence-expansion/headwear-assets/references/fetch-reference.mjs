import fs from 'node:fs/promises';
import path from 'node:path';
const [url,out,mode='file']=process.argv.slice(2);
const r=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0','Referer':new URL(url).origin+'/'}});if(!r.ok)throw new Error(`${r.status} ${url}`);
const b=Buffer.from(await r.arrayBuffer());await fs.mkdir(path.dirname(out),{recursive:true});await fs.writeFile(out,b);
if(mode==='html') {const s=b.toString('utf8');console.log([...s.matchAll(/(?:href|src)=["']([^"']+)["']/g)].map(x=>x[1]).filter(x=>/\.(?:png|jpg|jpeg|webp)|product.*item/i.test(x)).map(x=>new URL(x,url).href).join('\n'));}
else console.log(JSON.stringify({url,out,bytes:b.length}));
