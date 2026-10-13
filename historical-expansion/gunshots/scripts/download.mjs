import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const rows=[
 {id:'pistol-9mm',title:'9mm pistol shot',performer:'michorvath',freesound:427592,source:'https://freesound.org/people/michorvath/sounds/427592/',license:'CC0-1.0',category:'pistol',description:'Creator describes a 9mm pistol being fired.',recordingDate:'Unknown; published 2018-05-06'},
 {id:'ppsh-burst',title:'PPSh-41 — Soviet Submachine Gun',performer:'Lubini',freesound:338323,source:'https://freesound.org/people/Lubini/sounds/338323/',license:'CC-BY-4.0',category:'smg',description:'Field recording made in the Ukrainian Carpathian mountains, Kamyanka, Lviv, Ukraine.',recordingDate:'Unknown; published 2016-03-01'},
 {id:'ak47-shot',title:'AK47 shooting-range recording',performer:'Félix Blume (felix.blume)',freesound:136399,source:'https://freesound.org/people/felix.blume/sounds/136399/',license:'CC0-1.0',category:'rifle',description:'California outdoor shooting range, Schoeps CCM41/CCM8 microphones and Sound Devices 552/744T recorder; wind present.',recordingDate:'2011-11'},
 {id:'m16-shot',title:'Rifle Shooting',performer:'US government recording; excerpt prepared by qubodup / Iwan Gabovitch',freesound:238916,source:'https://freesound.org/people/qubodup/sounds/238916/',license:'CC0-1.0',category:'rifle',description:'Real automatic M16 firing extracted from US government video, declared public domain by source uploader.',recordingDate:'Unknown; published 2014-05-29',originalSource:'https://www.youtube.com/watch?v=PKcsCpT2TTU'},
 {id:'heavy-mg-burst',title:'.50 Cal MG',performer:'US government recording; excerpt prepared by qubodup / Iwan Gabovitch',freesound:239138,source:'https://freesound.org/people/qubodup/sounds/239138/',license:'CC0-1.0',category:'machine-gun',description:'Actual machine-gun firing extracted from ArmyVideoTube government footage; source uploader declares public domain.',recordingDate:'Unknown; published 2014-05-30',originalSource:'https://www.youtube.com/user/ArmyVideoTube'},
 {id:'shotgun-shot',title:'Shotgun at a clay pigeon shoot (Rifle: Shot #1)',performer:'Joseph SARDIN / BigSoundBank',source:'https://bigsoundbank.com/rifle-shot-1-s2853.html',license:'CC0-1.0',category:'shotgun',description:'Shotgun firing outdoors during a clay pigeon shoot; Tascam DR-40 recording.',recordingDate:'Not stated'},
];
for(const row of rows){
 const html=await (await fetch(row.source)).text();
 await fs.writeFile(path.join(root,'evidence',row.id+'.html'),html);
 const url=row.freesound?html.match(/data-static-file-url="([^"]+-hq\.mp3)"/)?.[1]:html.match(/https?:[^"' <>]+\/[^"' <>]+\.mp3/)?.[0];
 if(!url)throw Error('No publicly exposed recording download: '+row.id);
 const response=await fetch(url);if(!response.ok)throw Error(response.status+' '+url);
 const bytes=Buffer.from(await response.arrayBuffer());
 if(bytes.length<2000)throw Error('Invalid recording '+row.id);
 await fs.writeFile(path.join(root,'evidence',row.id+'-source.mp3'),bytes);
 row.downloadUrl=url;row.sourceBytes=bytes.length;
 row.path='/audio/combat/'+row.id+'.wav';row.type='combat';
 row.licenseUrl=row.license==='CC-BY-4.0'?'https://creativecommons.org/licenses/by/4.0/':'https://creativecommons.org/publicdomain/zero/1.0/';
 row.attribution=row.license==='CC-BY-4.0'?'PPSh-41 — Soviet Submachine Gun, by Lubini, https://freesound.org/people/Lubini/sounds/338323/, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Excerpted, trimmed, level-adjusted, edge-faded and converted to PCM WAV.':'Attribution is optional under CC0; source and creator are credited here.';
 row.recordingKind='Authentic firearm recording; not synthesis and not Chechnya field audio.';
 console.log(row.id,bytes.length,url);
}
await fs.writeFile(path.join(root,'game','gunshot-manifest.json'),JSON.stringify(rows,null,2)+'\n');
