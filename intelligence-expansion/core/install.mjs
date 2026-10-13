import fs from 'node:fs';import path from 'node:path';
const source='C:/Users/aaron/OneDrive/Desktop/chechenwar new/intelligence-expansion/core';const target='C:/Users/aaron/OneDrive/Desktop/1999-1';
for(const dir of ['game','scripts','public/art','docs/intelligence-expansion','docs/intelligence-expansion/qa'])for(const name of fs.readdirSync(path.join(source,dir))){const from=path.join(source,dir,name);if(!fs.statSync(from).isFile())continue;const to=path.join(target,dir,name);fs.mkdirSync(path.dirname(to),{recursive:true});fs.copyFileSync(from,to);}console.log('Installed staged Intelligence source and assets.');
fs.copyFileSync(path.join(source,'package.json'),path.join(target,'package.json'));
