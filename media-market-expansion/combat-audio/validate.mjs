import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
const root=import.meta.dirname;
const manifest=JSON.parse(await fs.readFile(path.join(root,'combat-effects-manifest.json'),'utf8'));
const hashes=new Set(),paths=new Set(),ids=new Set();
for(const row of manifest){
 const bytes=await fs.readFile(path.join(root,'public',row.path));
 if(ids.has(row.id)||paths.has(row.path))throw Error('Duplicate ID/path '+row.id);
 ids.add(row.id);paths.add(row.path);
 if(bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WAVE'||bytes.toString('ascii',36,40)!=='data'||bytes.readUInt16LE(20)!==1||bytes.readUInt16LE(22)!==1||bytes.readUInt16LE(34)!==16||bytes.readUInt32LE(40)!==bytes.length-44)throw Error('Not canonical PCM WAV '+row.id);
 const hash=crypto.createHash('sha256').update(bytes).digest('hex');if(hash!==row.sha256||hashes.has(hash))throw Error('Checksum/uniqueness '+row.id);hashes.add(hash);
 const rate=bytes.readUInt32LE(24),samples=(bytes.length-44)/2,duration=samples/rate;
 if(Math.abs(duration-row.durationSeconds)>1e-6||Math.abs(rate-row.sampleRate)>0||duration<=0||duration>3)throw Error('Invalid duration '+row.id);
 let peak=0,sum=0,clip=0;for(let i=44;i<bytes.length;i+=2){const n=bytes.readInt16LE(i);peak=Math.max(peak,Math.abs(n));sum+=(n/32767)**2;if(Math.abs(n)>=32767)clip++;}
 if(clip||peak>16384||peak<100||20*Math.log10(Math.sqrt(sum/samples))> -21.99)throw Error('Inaudible/clipping/level error '+row.id);
 if(!['CC0-1.0','CC-BY-3.0','CC-BY-4.0'].includes(row.license)||!row.permitsCommercial||!row.source||!row.creator||!row.attribution||!row.licenseUrl||!row.sourceCrop||!row.sourceSha256)throw Error('Missing redistribution rights/provenance '+row.id);
 const evidence=await fs.readFile(path.join(root,'evidence',row.sound+'.html'),'utf8');
 if(!evidence.includes(row.licenseUrl)&&!evidence.includes(row.licenseUrl.replace('https:','http:')))throw Error('License missing from primary page '+row.id);
 if(row.roles.includes('fire')&&row.shotsInClip!==1)throw Error('Fire clip must be a single recorded shot '+row.id);
}
console.log(`${manifest.length} authentic combat excerpts validated: unique IDs, paths and hashes; PCM decoding, duration, peak, RMS, zero output clipping; captured primary-page commercial licenses and source crops.`);
