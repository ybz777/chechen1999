import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const base=path.dirname(fileURLToPath(import.meta.url));
const read=file=>JSON.parse(fs.readFileSync(path.join(base,file),'utf8'));
const write=(file,value)=>fs.writeFileSync(path.join(base,file),JSON.stringify(value,null,2)+'\n');
const items=read('items.json'),prompts=read('prompts.json'),research=read('research-sources.json');
const outputs={
 'vehicle-lada2106':'C:/Users/aaron/.codex/generated_images/01a13438-9c0c-7f90-95b3-4a5e66fcde32/exec-cce88540-0706-4454-bcc5-323736c93af4.png',
 'vehicle-uaz469':'C:/Users/aaron/.codex/generated_images/01a13438-9c0c-7f90-95b3-4a5e66fcde32/exec-627b63f5-5146-499e-ac01-d1d14f4e325a.png',
 'vehicle-gaz69':'C:/Users/aaron/.codex/generated_images/01a13438-9c0c-7f90-95b3-4a5e66fcde32/exec-2731cdeb-c289-4230-9fe9-bc2816b48bae.png'
};
const qa={
 'vehicle-lada2106':'Viewed actual selected PNG: entire four-door sedan, paired round headlights, quarter lights, steel wheels and chrome bumper visible; clear headlights replace modified yellow reference lamps; no text/logos/people; military olive canvas backdrop.',
 'vehicle-uaz469':'Viewed actual selected PNG after final correction: original soft-top four-door geared-axle silhouette, split screen/top wipers, correct horizontal grille openings and rear spare visible. Tiny first-generation badge removed; final upper mesh is plain. No text/logos/people; military olive canvas backdrop.',
 'vehicle-gaz69':'Viewed actual selected PNG: two-door short utility silhouette, left-side spare, vertical grille, separate rounded fenders, split screen/top wipers and khaki canvas cover visible. Modern sticker and extra spotlight omitted. No text/logos/people; military olive canvas backdrop.'
};
const correction='Edit upper grille insert only: remove the tiny silver wing/circle emblem at approximately x=1233,y=480, rebuilding the entire upper opening as uniformly dark matte black diamond mesh with no badge, circle, wing, letter or logo. Preserve surrounding steel and every other vehicle feature, angle, military olive canvas backdrop/floor and 1536x1024 image.';
const records=items.map(item=>{
 const bytes=fs.readFileSync(path.join(base,'public',item.image));
 const model=research.models.find(x=>x.itemId===item.id);
 return {itemId:item.id,name:item.name,path:item.image,exists:true,sha256:crypto.createHash('sha256').update(bytes).digest('hex'),width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),bytes:bytes.length,source:'Built-in OpenAI ImageGen, real photograph-guided new generation',sourceReference:model.referencePhotos.map(x=>x.url),imageType:'Reference-guided catalog illustration, not archival photograph',license:'Generated artwork with conservative CC BY-SA 4.0 reference attribution/adaptation notice; see LICENSE-ART.md',referenceAuthors:model.referencePhotos.map(x=>x.author),referenceLicenses:model.referencePhotos.map(x=>x.license),technicalReferences:model.technicalSources.map(x=>x.url),generatedOutput:outputs[item.id],visualQA:qa[item.id],rendering:'Use contain; preserve 3:2 aspect ratio. Root verifies runtime panels.',missing:false};
});
write('item-image-manifest.json',records);
write('art-jobs.json',items.map(item=>{const job=prompts.find(x=>x.id===item.id);return{id:`item-${item.id}`,itemId:item.id,category:'item',path:item.image,prompt:job.prompt,referenceFiles:job.referenceFiles,referenceURLs:research.models.find(x=>x.itemId===item.id).referencePhotos.map(x=>x.url),provider:'Built-in OpenAI ImageGen',generated:true,selected:true,...(item.id==='vehicle-uaz469'?{correctionPrompt:correction,correctionAttempts:2}:{}),generatedOutput:outputs[item.id],dimensions:'1536x1024',background:'Military olive woven canvas studio backdrop and floor'};}));
console.log(JSON.stringify({items:items.length,images:records.length,uniqueHashes:new Set(records.map(x=>x.sha256)).size,files:records.map(x=>({id:x.itemId,width:x.width,height:x.height,sha256:x.sha256}))},null,2));
