import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const base=path.dirname(fileURLToPath(import.meta.url));
const read=file=>JSON.parse(fs.readFileSync(path.join(base,file),'utf8'));
const items=read('items.json'),images=read('item-image-manifest.json'),jobs=read('art-jobs.json'),sources=read('research-sources.json');
const ids=['vehicle-lada2106','vehicle-uaz469','vehicle-gaz69'];
assert.deepEqual(items.map(x=>x.id).sort(),ids.sort());
assert.equal(new Set(items.map(x=>x.id)).size,3);
assert.equal(images.length,3);assert.equal(jobs.length,3);assert.equal(sources.models.length,3);
assert.equal(new Set(images.map(x=>x.path)).size,3);assert.equal(new Set(images.map(x=>x.sha256)).size,3);
for(const item of items){
 assert.equal(item.category,'Vehicle');assert.equal(item.nonportable,true);assert.equal(item.weight,0);assert.equal(item.year,1999);assert.equal(item.startEligible,false);assert.equal(item.lootEligible,false);assert.equal(item.slot,undefined);
 const s=item.vehicleSpec;assert.equal(s.fuelId,'fuel');assert(s.fuelCapacity>0&&s.litresPerKm>0&&s.roadSpeed>0&&s.roadSpeed<s.maxRoadSpeed);assert(s.passengers>=1&&s.cargoKg>=0&&s.curbKg>0);assert(s.dimensions.includes('mm'));
 assert.deepEqual(Object.keys(s.terrain).sort(),['urban','plain','village','camp','forest','mountain'].sort());for(const t of Object.values(s.terrain))assert(t>=0&&t<=1);
 const image=images.find(x=>x.itemId===item.id);assert(image);assert.equal(image.path,item.image);
 const b=fs.readFileSync(path.join(base,'public',image.path));assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(b.readUInt32BE(16),1536);assert.equal(b.readUInt32BE(20),1024);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),image.sha256);assert(image.visualQA.length>50);
 const source=sources.models.find(x=>x.itemId===item.id);assert(source.referencePhotos.every(x=>x.inspectedBeforeGeneration&&x.license==='CC BY-SA 4.0'));
 assert(jobs.find(x=>x.itemId===item.id).prompt.length>500);
}
assert.equal(items.find(x=>x.id==='vehicle-lada2106').vehicleSpec.fuelCapacity,39);
assert.equal(items.find(x=>x.id==='vehicle-uaz469').vehicleSpec.fuelCapacity,78);
assert.equal(items.find(x=>x.id==='vehicle-gaz69').vehicleSpec.fuelCapacity,75);
console.log('PASS: 3 canonical nonportable vehicles; unique valid 1536x1024 PNGs and matching hashes; existing petrol reused; conservative speed/capacity values; source/rights/generation evidence complete.');
