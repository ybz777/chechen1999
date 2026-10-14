import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {MPEGDecoder} from '../../historical-expansion/gunshots/tools/node_modules/mpg123-decoder/index.js';
const root=import.meta.dirname;
const rows=JSON.parse(await fs.readFile(path.join(root,'source-manifest.json'),'utf8'));
const crops={
 'grenade-detonation':[0,.5596], 'rocket-launch':[0,1.6375], 'rocket-impact':[0,1.5],
 'mortar-launch':[0,2.3], 'mortar-impact':[0,1.50], 'grenade-launch':[0,.4870], 'grenade-impact':[0,.6011],
 'automatic-grenade-shot':[.676,.196], 'heavy-mg-shot':[0,.102], 'machine-gun-shot':[0,.0642],
 'sniper-shot':[0,1.55], 'mp5-shot':[1.108,.90], 'weapon-cycle':[.06,.75],
 'weapon-reload':[.95,1.50], 'weapon-dryfire':[.30,.45], 'ppsh-shot':[1.60,.90], 'm16-single-shot':[0,.24]
};
const decoder=new MPEGDecoder();await decoder.ready;
const validations=[];
for(const row of rows){
 const source=await fs.readFile(path.join(root,'source',row.id+'.mp3'));
 const decoded=decoder.decode(source);if(decoded.errors.length)throw Error('Decode failure '+row.id);
 const rate=decoded.sampleRate,n=decoded.samplesDecoded,mono=Float32Array.from({length:n},(_,i)=>decoded.channelData.reduce((sum,c)=>sum+c[i],0)/decoded.channelData.length);
 const [startSeconds,duration]=crops[row.id],start=Math.round(startSeconds*rate),length=Math.min(n-start,Math.round(duration*rate));
 if(length<=0)throw Error('Empty crop '+row.id);
 const clip=mono.slice(start,start+length);let peak=0,sum=0;for(const value of clip){peak=Math.max(peak,Math.abs(value));sum+=value*value;}
 if(peak<.01)throw Error('Inaudible recording '+row.id);
 const gain=Math.min(.5/peak,10**(-22/20)/Math.sqrt(sum/length));
 const fadeIn=Math.max(1,Math.min(Math.round(rate*.001),Math.round(length*.01)));
 const fadeOut=Math.max(1,Math.min(Math.round(rate*.03),Math.round(length*.08)));
 const wav=Buffer.alloc(44+length*2);wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(length*2,40);
 let max=0,rmsSum=0,clipped=0;
 for(let i=0;i<length;i++){
  const fade=Math.min(1,i/fadeIn,(length-1-i)/fadeOut),value=clip[i]*gain*fade;
  const quantized=Math.round(Math.max(-1,Math.min(1,value))*32767);
  if(Math.abs(quantized)>=32767)clipped++;
  max=Math.max(max,Math.abs(quantized)/32767);rmsSum+=(quantized/32767)**2;
  wav.writeInt16LE(quantized,44+i*2);
 }
 await fs.mkdir(path.join(root,'public/audio/combat'),{recursive:true});await fs.writeFile(path.join(root,'public',row.path),wav);
 row.excerptStartSeconds=start/rate;row.durationSeconds=length/rate;row.sourceCrop={startSeconds:row.excerptStartSeconds,durationSeconds:row.durationSeconds};
 row.sampleRate=rate;row.channels=1;row.bitsPerSample=16;row.peakDBFS=20*Math.log10(max);row.rmsDBFS=20*Math.log10(Math.sqrt(rmsSum/length));
 row.bytes=wav.length;row.sha256=crypto.createHash('sha256').update(wav).digest('hex');row.sourceDurationSeconds=n/rate;row.sourceClippedSamples=mono.reduce((sum,value)=>sum+(Math.abs(value)>=1?1:0),0);row.clippedSamples=clipped;
 row.adaptation='A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset.';
 if(row.roles.includes('fire'))row.shotsInClip=1;
 if(['mp5-shot','automatic-grenade-shot','heavy-mg-shot','ppsh-shot','m16-single-shot'].includes(row.id))row.singleShotNote='Single discharge isolated from a recorded firing sequence using the source waveform; no synthesized shot. Residual environmental reflections may remain.';
 const validation={id:row.id,durationSeconds:row.durationSeconds,sampleRate:rate,bytes:wav.length,sha256:row.sha256,peakDBFS:row.peakDBFS,rmsDBFS:row.rmsDBFS,clippedSamples:clipped,sourceClippedSamples:row.sourceClippedSamples,sourceCrop:row.sourceCrop};
 if(clipped||row.peakDBFS> -6||row.rmsDBFS> -21.99)throw Error('Normalization failed '+row.id);
 validations.push(validation);await decoder.reset();
}
decoder.free();
if(new Set(rows.map(x=>x.sha256)).size!==rows.length)throw Error('Duplicate generated excerpt hashes');
await fs.writeFile(path.join(root,'combat-effects-manifest.json'),JSON.stringify(rows,null,2)+'\n');
await fs.writeFile(path.join(root,'public/audio/combat/effects-manifest.json'),JSON.stringify(rows,null,2)+'\n');
await fs.writeFile(path.join(root,'asset-validation.json'),JSON.stringify({checkedAt:'2026-10-13',assets:validations.length,passed:validations.length,errors:[],validation:validations},null,2)+'\n');
console.log(JSON.stringify(validations.map(({id,durationSeconds,peakDBFS,clippedSamples})=>({id,durationSeconds,peakDBFS:+peakDBFS.toFixed(2),clippedSamples})),null,2));
