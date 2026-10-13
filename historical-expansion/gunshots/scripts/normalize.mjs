import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {MPEGDecoder} from '../tools/node_modules/mpg123-decoder/index.js';
const root=path.resolve(import.meta.dirname,'..'),manifest=JSON.parse(await fs.readFile(path.join(root,'game/gunshot-manifest.json'),'utf8'));
const lengths={'pistol-9mm':1.35,'ppsh-burst':1.45,'ak47-shot':1.35,'m16-shot':1.1,'heavy-mg-burst':1.45,'shotgun-shot':1.65};
const decoder=new MPEGDecoder();await decoder.ready;
for(const row of manifest){
 const source=await fs.readFile(path.join(root,'evidence',row.id+'-source.mp3'));
 const decoded=decoder.decode(source);if(decoded.errors.length)throw Error(row.id+' MP3 decoding failed: '+JSON.stringify(decoded.errors));
 const mono=Float32Array.from({length:decoded.samplesDecoded},(_,i)=>decoded.channelData.reduce((n,c)=>n+c[i],0)/decoded.channelData.length);
 const rate=decoded.sampleRate;let peak=0;for(const x of mono)peak=Math.max(peak,Math.abs(x));
 if(peak<.01)throw Error('Inaudible source '+row.id);
 const onset=mono.findIndex(x=>Math.abs(x)>peak*.6),start=Math.max(0,onset-Math.floor(rate*.025)),length=Math.min(mono.length-start,Math.floor(lengths[row.id]*rate));
 const clip=mono.slice(start,start+length);let clipPeak=0;for(const x of clip)clipPeak=Math.max(clipPeak,Math.abs(x));
 const initialGain=.5/clipPeak,initialRms=Math.sqrt(clip.reduce((n,x)=>n+x*x,0)/length)*initialGain;
 const gain=initialGain*Math.min(1,10**(-22/20)/initialRms),fadeIn=Math.floor(rate*.002),fadeOut=Math.floor(rate*.06),wav=Buffer.alloc(44+length*2);
 wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(length*2,40);
 let sum=0,max=0;
 for(let i=0;i<length;i++){const fade=Math.min(1,i/fadeIn,(length-1-i)/fadeOut),value=Math.max(-.5,Math.min(.5,clip[i]*gain*fade));max=Math.max(max,Math.abs(value));sum+=value*value;wav.writeInt16LE(Math.round(value*32767),44+i*2);}
 await fs.writeFile(path.join(root,'public',row.path),wav);
 row.adaptation='One short actual firing excerpt; stereo averaged to mono when applicable; peak limited to -6.02 dBFS and RMS limited to -22 dBFS, 2 ms entrance fade, 60 ms tail fade, converted to 16-bit PCM WAV. No synthesis, pitch shifting or artificial shots added.';
 row.excerptStartSeconds=+(start/rate).toFixed(6);row.durationSeconds=+(length/rate).toFixed(6);row.sampleRate=rate;row.channels=1;row.sourceSha256=crypto.createHash('sha256').update(source).digest('hex');row.sha256=crypto.createHash('sha256').update(wav).digest('hex');row.bytes=wav.length;row.peakDBFS=+(20*Math.log10(max)).toFixed(2);row.rmsDBFS=+(20*Math.log10(Math.sqrt(sum/length))).toFixed(2);row.licenseVerifiedDate='2026-10-13';row.evidenceFile='docs/historical-expansion/audio-evidence/'+row.id+'.html';
 console.log(row.id,JSON.stringify({sourceDuration:mono.length/rate,onset:onset/rate,start:row.excerptStartSeconds,duration:row.durationSeconds,peak:row.peakDBFS,rms:row.rmsDBFS,bytes:wav.length}));
 await decoder.reset();
}
decoder.free();
await fs.writeFile(path.join(root,'game/gunshot-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
await fs.writeFile(path.join(root,'public/audio/combat/manifest.json'),JSON.stringify(manifest,null,2)+'\n');
