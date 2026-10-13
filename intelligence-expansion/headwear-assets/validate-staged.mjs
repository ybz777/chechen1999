import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const stage=path.dirname(fileURLToPath(import.meta.url));
const actual='C:/Users/aaron/OneDrive/Desktop/1999-1';
const s=await fs.readFile(actual+'/game/data.ts','utf8');
const initial=s.indexOf('items.push(...[')+14;
const stop=s.indexOf('] as Item[]',initial);
const inline=JSON.parse(s.slice(initial,stop>=0?stop+1:s.indexOf(']);',initial)+1));
const existing=[...s.matchAll(/item\('([^']+)'/g)].map(x=>x[1]);
existing.push(...inline.map(x=>x.id));
for(const file of ['equipment-additions.json','historical-equipment.json'])existing.push(...JSON.parse(await fs.readFile(actual+'/game/'+file,'utf8')).map(x=>x.id));
const items=JSON.parse(await fs.readFile(stage+'/items.json','utf8'));
const manifest=JSON.parse(await fs.readFile(stage+'/headwear-image-manifest.json','utf8'));
if(new Set(items.map(x=>x.id)).size!==8)throw Error('Duplicate/missing staged ID');
for(const i of items){
 if(existing.includes(i.id))throw Error('Existing duplicate: '+i.id);
 if(i.slot!=='head')throw Error('Bad head slot');
 if(!['sssh94-sfera-s','kiver-m'].includes(i.id)&&(i.protection!==0||i.coverage.length))throw Error('Soft armor leakage');
 if(!manifest.records.some(x=>x.itemId===i.id&&x.path===i.image))throw Error('Image mapping mismatch');
 if(i.id==='kiver-m'&&(i.lootEligible!==false||i.startEligible!==false||i.acquisitionProfile!=='historical-unverified'||i.introductionYear!==undefined))throw Error('Unverified model acquisition leakage');
}
const result={checkedAt:'2026-10-13',newItems:items.length,uniqueIds:8,noExistingDuplicates:true,allSlots:'head',softBallisticCoverage:false,unverifiedAcquisitionDisabled:true,validImageMappings:8,uniqueImages:new Set(manifest.records.map(x=>x.sha256)).size};
await fs.writeFile(stage+'/staging-validation.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
