import fs from 'node:fs';
const root='C:/Users/aaron/OneDrive/Desktop/1999-1/';const read=p=>fs.readFileSync(root+p,'utf8'),write=(p,s)=>fs.writeFileSync(root+p,s);
let s=read('game/campaign.ts');
s=s.replace("if(blocked(s)||s.speed===0)return s;","if(blocked(s)||s.speed===0||minutes<=0)return original;");
s=s.replace("s.activity.remaining=Math.max(0,s.activity.remaining-elapsed);s.activity.legRemaining=Math.max(0,s.activity.legRemaining-elapsed);", "if(s.activity.kind!=='travel'){s.activity.remaining=Math.max(0,s.activity.remaining-elapsed);s.activity.legRemaining=Math.max(0,s.activity.legRemaining-elapsed);}");
s=s.replace("s.activity=null;s.speed=0;core.log(s,`${a.kind} completed.`);", "s.activity=null;if(a.kind!=='idle')s.speed=0;core.log(s,`${a.kind} completed.`);");
s=s.replace("if(cmd.type==='cancel'){", "if(s.dead||s.ending)return s;if(cmd.type==='cancel'){");
s=s.replace("if(s.activity&&!s.activity.interrupted", "if(s.activity");
s=s.replace("if(cmd.type==='claim-loot'){", "if(cmd.type==='claim-loot'){");
// Guard campaign-specific terminal states and scope keys outside the reducer.
s=s.replace("if(cmd.type==='debug'){if(blocked(s)||s.activity)return s;", "if(cmd.type==='debug'){if(blocked(s)||s.activity)return s;");
s=s.replace("if(cmd.type==='talk')s.trust[cmd.npc]=(s.trust[cmd.npc]||0)+1;", "if(cmd.type==='talk'&&s.time>before)s.trust[cmd.npc]=(s.trust[cmd.npc]||0)+1;");
write('game/campaign.ts',s);
let ui=read('game/main.tsx');
ui=ui.replace("const perform=(cmd:any)=>{if(state){const next=command(state,cmd);if(next.location!==state.location)setLocalArt(0);else if(cmd.type==='site')setLocalArt(siteArtwork[cmd.site]||0);setState(next);}};", "const perform=(cmd:any)=>{setState(current=>{if(!current)return current;const next=command(current,cmd);return next;});if(cmd.type==='site')setLocalArt(siteArtwork[cmd.site]||0);if(cmd.type==='travel')setLocalArt(0);};");
ui=ui.replace("localStorage.setItem(KEY+key,encode(state));", "localStorage.setItem(KEY+(state.debugUsed?'debug-':'')+key,encode(state));localStorage.setItem(KEY+'campaign-'+state.campaignId+'-'+key,encode(state));");
ui=ui.replace("const raw=localStorage.getItem(KEY+key);if(!raw)return 'Empty';", "const raw=localStorage.getItem(KEY+(state?.debugUsed?'debug-':'')+key);if(!raw)return 'Empty';");
ui=ui.replace("const raw=localStorage.getItem(KEY+key);if(!raw)throw", "const raw=localStorage.getItem(KEY+(state?.debugUsed&&screen==='game'?'debug-':'')+key);if(!raw)throw");
ui=ui.replace("<h2>Campaign saves</h2>",`<h2>Campaign saves</h2><h3>Independent campaign autosaves</h3>{Object.keys(localStorage).filter(k=>k.startsWith(KEY+'campaign-')&&k.endsWith('-auto')).map(k=><div className="save-row" key={k}><span>{(()=>{try{const s=decode(localStorage.getItem(k)!);return s.profile.name+' · '+locationById[s.location].name+(s.debugUsed?' · DEBUG':'');}catch{return 'Ended or incompatible campaign';}})()}</span><button onClick={()=>{try{setState(decode(localStorage.getItem(k)!));setScreen('game');}catch(e){setNotice((e as Error).message);}}}>Open campaign</button></div>)}`);
ui=ui.replace("{state.activity?state.activity.kind", "{state.activity&&state.activity.kind!=='idle'?state.activity.kind");
ui=ui.replace("const next=command(current,cmd);return next;", "const next=command(current,cmd);return next;");
// Opening a local conversation must pause activity simulation.
ui=ui.replace("setDialogue(n.id)", "perform({type:'speed',speed:0});setDialogue(n.id)");
write('game/main.tsx',ui);
let map=read('game/SatelliteMap.tsx');map=map.replace("width:256,height:256,left:t.x*256-c.x+450,top:t.y*256-c.y+250", "width:'28.444444%',height:'51.2%',left:(t.x*256-c.x+450)/900*100+'%',top:(t.y*256-c.y+250)/500*100+'%'");write('game/SatelliteMap.tsx',map);
let test=read('scripts/chechnya.test.mjs');test=test.replace("import {events}","import {events,archivedEvents}");test=test.replace('armor reduces average injury and degrades on impact','armor coverage and insufficient rating limit rifle protection').replace('assert.ok(armored<bare*.85)','assert.ok(armored<bare);assert.ok(armored>bare*.65)');test=test.replace('100+ unique narrative events','60–70 unique narrative events').replace('events.length>=100','events.length>=60&&events.length<=70');test=test.replace("events.find(e=>e.title==='Whiteout on the ridge')","archivedEvents.find(e=>e.title==='Whiteout on the ridge')").replace("events.find(e=>e.title==='A night without lights')","archivedEvents.find(e=>e.title==='A night without lights')").replace("events.find(e=>e.title==='The partisan messenger')","archivedEvents.find(e=>e.title==='The partisan messenger')");test=test.replace("s.location='shatoy';","s.location='shatoy';s.site='Ridge path';");write('scripts/chechnya.test.mjs',test);
console.log('Clock, atomic UI updates, save isolation and requested regression expectations corrected.');
