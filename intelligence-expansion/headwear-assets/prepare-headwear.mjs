import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const selected=JSON.parse(await fs.readFile(path.join(root,'selected-images.json'),'utf8'));
const items=JSON.parse(await fs.readFile(path.join(root,'items.json'),'utf8'));
const prompts=JSON.parse(await fs.readFile(path.join(root,'prompts.json'),'utf8'));
const reviews={
 'tsh4m-l':'Inspected full 1536×1024: black soft summer canvas, six longitudinal padded ribs, forehead band, side earphone pockets, extended flaps, snaps and cable visible; no person/hard shell/winter fleece. Connector reproduced as an illustrative period-style detail, not a technical wiring reference.',
 'sssh94-sfera-s':'Inspected full 1536×1024: olive textile cover, distinct panel seams, rounded segmented outline, webbing and chin cup; no single-piece modern shell/visor/rails. Inner steel elements are concealed; material identity comes from the source/model description, not visible certification markings.',
 'kiver-m':'Inspected full 1536×1024 against the identified Kiver-M photo on security reference page 2: deep ear/nape profile, covered round composite dome, wide visor band/side fasteners, no visor or modern rails. Small source photo limits finer hardware certainty; generated reconstruction and historical uncertainty explicitly disclosed.',
 'pilotka-olive':'Inspected full 1536×1024: narrow folded wedge, divided crown crease and cotton twill construction retained; badge removed; complete item with no labels/people.',
 'cap-flora':'Inspected full 1536×1024 against original surplus photo: short curved brim, horizontal organic Flora pattern, two side vents, lower seam and folded flap retained; no EMR pixels/logo.',
 'ushanka-military-grey':'Inspected full 1536×1024: one grey wool-cloth/blue-grey short-pile fur hat, squared front flap and tied ear flaps, no cockade, no modern camouflage; complete item.',
 'beanie-charcoal':'Inspected full 1536×1024: heavy broad rib knit, charcoal grey and thick cuff; rounded shaped crown, no branding; complete item.',
 'beanie-surplus-olive':'Inspected full 1536×1024: olive stockinette dome, narrow rib edge, no folded cuff; visibly different knit/construction from cuffed charcoal beanie; complete item.'
};
const notes={
 'tsh4m-l':'Manufacturer reference photograph from Luch; specifications from Unicont modern intercom manual. Late-Soviet family chronology supports conservative campaign gate; exact subvariant adoption unverified.',
 'sssh94-sfera-s':'Direct inspection/reference specimen photographs distinguish segmented STEEL SSSh94 from titanium STSh81. Sources give mid-1990s introduction and assembled mass around3.2–3.5kg. Game tier is not a certification.',
 'kiver-m':'Security-provider reference PDF identifies Kiver-M separately from Kiver4 and lists1.6kg/Twaron. Manufacturer website inaccessible; exact adoption/rating not independently verified. Catalog-only exclusion is required.',
 'pilotka-olive':'Museum photo provides real cotton side-cap geometry; older Soviet surplus representation with removable badge absent.',
 'cap-flora':'Period pattern chronology checked against original photographed collection and original surplus photo; acquired photo is only reference, not packaged game media.',
 'ushanka-military-grey':'Primary Soviet GOST text documents wool-pile artificial fur/cloth insulated construction. Original photographed surplus examples provide visual reference.',
 'beanie-charcoal':'Generic garment reconstruction: IWM merchandise photo is reference for rib-knit construction, not period provenance or a named exact item.',
 'beanie-surplus-olive':'Generic period-compatible utility knitwear, not official-issue model claim; modern photograph only guides knit mechanics. No asserted adoption year.'
};
const records=[];
for(const row of selected){
 const dest=path.join(root,row.file);await fs.mkdir(path.dirname(dest),{recursive:true});await fs.copyFile(row.source,dest);
 const b=await fs.readFile(dest);const i=items.find(x=>x.id===row.id),j=prompts.find(x=>x.id===row.id);
 if(b.toString('ascii',1,4)!=='PNG')throw new Error('Not PNG: '+row.id);
 records.push({id:i.id,itemId:i.id,name:i.name,file:row.file,runtimePath:i.image,path:i.image,exists:true,missing:false,width:b.readUInt32BE(16),height:b.readUInt32BE(20),bytes:b.length,sha256:createHash('sha256').update(b).digest('hex'),imageType:'generated',mediaType:'original photorealistic generated reconstruction',source:'OpenAI image_gen built-in reference-guided generation',sourceReference:'docs/intelligence-expansion/headwear-prompts.json#'+i.id,license:'Original AI-generated game artwork; reference photographs are not redistributed',generated:true,toolMode:'built-in image_gen',creator:'OpenAI image_gen',referenceUrls:i.references,referenceFiles:[j.reference],researchNote:notes[i.id],modelFeatures:j.prompt,visualQA:reviews[i.id],attribution:'Generated reconstruction; model-reference URLs retained in research notes.',changes:'New generated asset; external photographs consulted as object/construction reference only.',promptId:i.id,generatedSource:row.source});
}
if(new Set(records.map(x=>x.sha256)).size!==records.length)throw new Error('Duplicate asset hash');
if(records.some(x=>x.width!==1536||x.height!==1024))throw new Error('Unexpected size');
await fs.writeFile(path.join(root,'headwear-image-manifest.json'),JSON.stringify({schemaVersion:1,checkedAt:'2026-10-13',itemCount:records.length,records},null,2)+'\n');
await fs.writeFile(path.join(root,'item-image-manifest-rows.json'),JSON.stringify(records.map(({itemId,name,path,exists,sha256,source,sourceReference,imageType,license,visualQA,missing,creator,attribution,changes})=>({itemId,name,path,exists,sha256,source,sourceReference,imageType,license,visualQA,missing,creator,attribution,changes})),null,2)+'\n');
console.log(JSON.stringify({items:items.length,images:records.length,uniqueHashes:new Set(records.map(x=>x.sha256)).size,dimensions:'1536x1024',manifest:path.join(root,'headwear-image-manifest.json')}));
