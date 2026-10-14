import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {MPEGDecoder} from '../../historical-expansion/gunshots/tools/node_modules/mpg123-decoder/index.js';

const root=import.meta.dirname;
const source=(id,sound,user,roles,category,weaponIds,recordingKind,note)=>({id,sound,user,roles,category,weaponIds,recordingKind,note});
const rows=[
 source('grenade-detonation',67473,'qubodup',['detonate'],'hand-grenade',['rgd5'],'Authentic M67 fragmentation grenade detonation from US government footage.','Compatible hand-grenade class recording, not an archival recording of an RGD-5 or Chechnya.'),
 source('rocket-launch',67542,'qubodup',['launch'],'rocket',['rpg7','rpg18','rpoa','mroa','fagot'],'Authentic BGM-71 TOW missile launch from US military government footage.','Recorded rocket/guided launch class reconstruction. The TOW is not an RPG-7, RPG-18, RPO-A or Fagot; exact recordings of those models were not verified.'),
 source('rocket-impact',162265,'qubodup',['impact','detonate'],'rocket',['rpg7','rpg18','rpoa','mroa','fagot'],'Authentic explosive ordnance detonation from US government footage.','Recorded heavy explosive impact reconstruction; munition identity is not asserted.'),
 source('mortar-launch',854477,'qubodup',['launch'],'mortar',['sani'],'Authentic M120/Soltam K6 120 mm mortar firing from US government footage.','Same-caliber mortar-class reconstruction for 2S12; not an exact recording of a Russian 2B11 mortar.'),
 source('mortar-impact',426164,'Nanashi',['impact','detonate'],'mortar',['sani'],'Authentic M224 mortar impact recorded about 600 m from the source.','Mortar-class impact reconstruction. Recorded M224 is 60 mm, not the game Sani 120 mm system.'),
 source('grenade-launch',162401,'qubodup',['launch'],'grenade-launcher',['gp25','gp34','gm94','rg6'],'Authentic M203 grenade launcher firing from US government footage.','40 mm launcher-class reconstruction; M203 cartridge and firing mechanism differ from GP-25/34, GM-94 and RG-6.'),
 source('grenade-impact',162363,'qubodup',['impact','detonate'],'grenade-launcher',['gp25','gp34','gm94','rg6','ags17','ags30'],'Authentic distant propelled-grenade detonation on a training ground from US government footage.','Class reconstruction for explosive grenade rounds, not an exact VOG recording.'),
 source('automatic-grenade-shot',182792,'qubodup',['fire'],'automatic-grenade',['ags17','ags30'],'Authentic Mk 19 automatic grenade launcher recording from US government footage.','One real launch pulse extracted for accurate game shot count. Mk 19 is 40 mm; AGS-17/30 are 30 mm, so this is an explicitly disclosed class reconstruction.'),
 source('heavy-mg-shot',239138,'qubodup',['fire'],'heavy-machine-gun',['dshk','kpv'],'Authentic .50 caliber machine gun live-fire recording from US government footage.','One real discharge extracted. Heavy-machine-gun class reconstruction, not exact DShK 12.7x108 or KPV 14.5x114 recording.'),
 source('machine-gun-shot',854347,'qubodup',['fire'],'machine-gun',['rpk74','pkm','pkp'],'Authentic machine-gun shot excerpt from US Army footage, likely M240 per source author.','The source identifies M240 tentatively; class recording identity stays tentative. Not exact PKM or RPK audio.'),
 source('sniper-shot',855602,'qubodup',['fire'],'sniper',[],'Authentic GA Precision M40A6 rifle firing from US government footage.','Bolt-action precision-rifle class reconstruction, not exact Mosin, SVD, SV-98 or anti-materiel rifle recording.'),
 source('mp5-shot',201667,'Franki-01234',['fire'],'smg',['mp5a3','mp5k'],'Authentic MP5A3 firing blanks, recorded by the credited recordist for their own independent film.','Directly licensed original recording, not audio ripped from a film. MP5K uses the disclosed MP5-family blank-fire class reconstruction; live 9x19 firing differs.'),
 source('weapon-cycle',855598,'qubodup',['cycle'],'mechanical',[],'Authentic Barrett M82A1 charging handle pull and release from US government footage.','General firearm-cycle reconstruction, not an exact bolt/slide recording for every weapon. No firearm discharge in this clip.'),
 source('weapon-reload',100803,'Fr3yr',['reload'],'mechanical',[],'Authentic Glock 19 reload recorded by Fr3yr.','Represents physical firearm handling during internal-capacity reload. It does not require or create a separate inventory magazine.'),
 source('weapon-dryfire',758940,'NASTYUSHKA',['dryfire'],'mechanical',[],'Authentic Glock dry-fire recorded by NASTYUSHKA.','General empty-firearm mechanical reconstruction, not an exact firing-pin signature for every model.')
];
rows.push(source('ppsh-shot',338323,'Lubini',['fire'],'smg',[],'Authentic PPSh-41 live-fire recording by Lubini in the Ukrainian Carpathians.','A single real discharge excerpt from the already bundled source, preserving its CC BY 4.0 attribution. Not a claim of exact Bizon, Kedr or Uzi audio.'));
rows.push(source('m16-single-shot',238916,'qubodup',['fire'],'rifle',['m16a2','m4a1','colt723'],'Authentic M16 live-fire recording from US government footage.','A single real discharge excerpt from the already bundled source. Not an exact M4A1 or Colt 723 field recording.'));
await fs.mkdir(path.join(root,'source'),{recursive:true});
const decoder=new MPEGDecoder();await decoder.ready;
const analysis=[];
for(const row of rows){
 const html=await fs.readFile(path.join(root,'evidence',row.sound+'.html'),'utf8');
 const pageLicense=[...html.matchAll(/href="([^"]*creativecommons[^\"]+)"/g)].map(m=>m[1]).find(x=>/publicdomain\/zero|licenses\/by\//.test(x));
 if(!pageLicense)throw Error('No verified commercially redistributable primary-page license: '+row.id);
 row.source=`https://freesound.org/people/${row.user}/sounds/${row.sound}/`;
 row.creator=row.user==='qubodup'?'US government recording; excerpt prepared by Iwan Gabovitch / qubodup':row.user;
 row.performer=row.creator;
 row.title=html.match(/<title>Freesound - ([\s\S]*?) by [\s\S]*?<\/title>/)?.[1]?.replace(/&amp;/g,'&')||row.id;
 row.licenseUrl=pageLicense.replace('http:','https:');
 row.license=/publicdomain\/zero/.test(pageLicense)?'CC0-1.0':(/by\/4/.test(pageLicense)?'CC-BY-4.0':'CC-BY-3.0');
 row.permitsCommercial=true;row.type='combat';
 row.path='/audio/combat/'+row.id+'.wav';
 row.downloadUrl=html.match(/data-mp3="([^\"]+)"/)?.[1]?.replace('-lq.mp3','-hq.mp3');
 if(!row.downloadUrl)throw Error('No source audio rendition '+row.id);
 const local=path.join(root,'source',row.id+'.mp3');let bytes;
 try {bytes=await fs.readFile(local);}catch{
   const response=await fetch(row.downloadUrl);if(!response.ok)throw Error('Source download '+row.id+': '+response.status);
   bytes=Buffer.from(await response.arrayBuffer());await fs.writeFile(local,bytes);
 }
 row.sourceSha256=crypto.createHash('sha256').update(bytes).digest('hex');row.sourceBytes=bytes.length;
 row.licenseVerifiedDate='2026-10-13';row.evidenceFile='docs/media-market-expansion/combat-audio/evidence/'+row.sound+'.html';
 row.attribution=`${row.title}, by ${row.creator}. Source: ${row.source}. ${row.license} (${row.licenseUrl}). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.`;
 const decoded=decoder.decode(bytes);if(decoded.errors.length)throw Error('Decode failed '+row.id+': '+JSON.stringify(decoded.errors));
 const rate=decoded.sampleRate,n=decoded.samplesDecoded,mono=Float32Array.from({length:n},(_,i)=>decoded.channelData.reduce((sum,c)=>sum+c[i],0)/decoded.channelData.length);
 const bins=[];for(let j=0;j<n;j+=Math.round(rate*.01)){let peak=0;for(let i=j;i<Math.min(n,j+Math.round(rate*.01));i++)peak=Math.max(peak,Math.abs(mono[i]));bins.push({t:+(j/rate).toFixed(3),peak});}
 let peak=0;for(const x of mono)peak=Math.max(peak,Math.abs(x));
 const peaks=bins.filter((x,i)=>x.peak>peak*.3&&x.peak>=(bins[i-1]?.peak||0)&&x.peak>(bins[i+1]?.peak||0));
 analysis.push({id:row.id,duration:n/rate,rate,peak,peaks:peaks.slice(0,160)});
 await decoder.reset();
}
decoder.free();
await fs.writeFile(path.join(root,'source-manifest.json'),JSON.stringify(rows,null,2)+'\n');
await fs.writeFile(path.join(root,'source-analysis.json'),JSON.stringify(analysis,null,2)+'\n');
console.log(JSON.stringify(analysis,null,2));
