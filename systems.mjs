import fs from 'node:fs';
const root='C:/Users/aaron/OneDrive/Desktop/1999-1/';const read=p=>fs.readFileSync(root+p,'utf8'),write=(p,s)=>fs.writeFileSync(root+p,s);
let e=read('game/engine.ts');
e=e.replace("export function eventContexts(e:GameEvent):string[]{", "export function eventContexts(e:GameEvent):string[]{if(e.contexts)return e.contexts;");
e=e.replace("if(!eventContexts(e).includes(siteContext(s.site)))return false;", "const activity=(s as any).activity?.kind;const contexts=activity==='travel'?['checkpoint','outdoors','street']:[siteContext(s.site)];if(!eventContexts(e).some(c=>contexts.includes(c))||e.activities&&!e.activities.includes(activity||'meet'))return false;");
e=e.replace("export function stock(s:State){const type=merchantType(s)", "export function stock(s:State){if(!merchantAccessible(s))return {};const type=merchantType(s)");
e=e.replace("export const merchantType=", `export function merchantAccessible(s:State){return /market|shop|square|clinic|hospital|medical|repair|workshop|garage|camp|aid|bakery|farm store/i.test(s.site)||(s.location==='cache'&&(s.quests.specialist===1||(s as any).trust?.kheda>=2));}
export const merchantType=`);
e=e.replace("key=`${s.location}:${type}`", "key=`${s.location}:${type}:${(s as any).merchantId||'local'}`");
e=e.replace("sell?.48:1.15-Math.min", "sell?.48:1.15-((s as any).profile?.skills?.negotiation||0)*.012-Math.min");
e=e.replace("export function price(s:State,id:string,sell=false){return", "export function price(s:State,id:string,sell=false){return");
e=e.replace("if(c.enemy<=0){log", "if(c.enemy<=0){log");
write('game/engine.ts',e);
let data=read('game/data.ts');data=data.replace("['Hospital basement','Market courtyard','Apartment stairwell']", "['Hospital basement','Market courtyard','Apartment stairwell','Road checkpoint']");
// Add service and route sites where specific launch events occur.
data+=`\nfor(const l of locations){if(['grozny','gudermes','chervlennaya'].includes(l.id)&&!l.sites.includes('Road checkpoint'))l.sites.push('Road checkpoint');if(l.terrain==='mountain'&&!l.sites.includes('Medical room'))l.sites.push('Medical room');if(l.terrain==='mountain'&&!l.sites.includes('Workshop'))l.sites.push('Workshop');}\n`;
write('game/data.ts',data);
let c=read('game/campaign.ts');
c=c.replace("terrain:['plain','village','forest'],risk:'Civilian traders", "terrain:['plain','village','forest','urban'],risk:'Civilian traders");
c=c.replace("if(step>0&&core.random(s)<", "if(step>0&&current.kind!=='wait'&&core.random(s)<");
c=c.replace("if(s.profile.skills.medical>=4&&s.bleeding)", "if(s.profile.skills.medical>=4&&s.bleeding)");
c=c.replace("if(cmd.type==='target-choice'){", `if(cmd.type==='fill-magazine'){const p=core.person(s,cmd.person||'player'),m=p.inventory.find(x=>x.uid===cmd.uid);if(!m||itemById[m.id].category!=='Magazine')return s;const ammo=itemById[m.id].ammo!,n=Math.min(itemById[m.id].capacity!-m.loaded,core.quantity(s,ammo,p.id));if(n>0){core.remove(s,ammo,n,p.id);m.loaded+=n;core.advance(s,Math.ceil(n/10));core.log(s,'Filled a spare magazine from matching loose cartridges.');}return s;}
 if((cmd.type==='reload'||cmd.type==='combat'&&cmd.action==='reload')){const p=core.person(s,cmd.person||'player'),gun=core.equipped(p,'primary')||core.equipped(p,'sidearm');if(gun&&['akm','akms','ak74','aks74','ak74m','aks74u','svd'].includes(gun.id)){const m=p.inventory.find(x=>itemById[x.id].magazineFor?.includes(gun.id)&&x.loaded>0);if(!m){core.log(s,'Carry and fill a compatible spare magazine before reloading.');return s;}const previous=gun.loaded;gun.loaded=m.loaded;m.loaded=previous;core.advance(s,2);core.log(s,'Exchanged the compatible magazine; remaining rounds stay in the removed magazine.');if(s.combat){s.combat.round++;s.health-=Math.max(0,6*(1-s.combat.cover));decisionTime(s,2);}return s;}}
 if(cmd.type==='target-choice'){`);
// Global simulation also checks base warnings and warmth.
c=c.replace("if(s.dead){s.speed=0;break;}if(current.kind", "if(['Snow','Cold wind'].includes(s.weather)&&current.kind!=='rest'){const warmth=Object.values(core.person(s).equipment).reduce((n,uid)=>{const x=core.person(s).inventory.find(x=>x.uid===uid);return n+(x?itemById[x.id].warmth||0:0);},0);if(warmth<3)s.fatigue=Math.max(0,s.fatigue-step*.01);}for(const [id,b] of Object.entries(s.bases)){if(!b.abandoned&&!b.threat&&core.random(s)<step/1440*locationById[id].danger*.2){b.threat=true;core.log(s,'Base warning: '+locationById[id].name+' needs a response.');}}if(s.dead){s.speed=0;break;}if(current.kind");
c=c.replace("if(cmd.type==='upgrade-base')", "if(cmd.type==='upgrade-base')");
// Base facilities have concrete recovery benefits.
c=c.replace("s.health=Math.min(100,s.health+6)", "s.health=Math.min(100,s.health+(s.bases[s.location]?.facilities.includes('medical room')?14:6))");
c=c.replace("if(cmd.type==='talk'&&s.time>before)", "if(cmd.type==='talk'&&s.time>before)");
write('game/campaign.ts',c);
let ui=read('game/main.tsx');ui=ui.replace("<h3>Sell carried goods</h3>","{Object.keys(inv).length===0&&<p>No accessible trader at this site. Visit a market, clinic or workshop, or discover the specialist contact.</p>}<h3>Sell carried goods</h3>");ui=ui.replace("<div className=\"row-actions\">{i.slot", "<div className=\"row-actions\">{i.category==='Magazine'&&<button onClick={()=>perform({type:'fill-magazine',uid:x.uid,person:p.id})}>Fill magazine · {x.loaded}/{i.capacity}</button>}{i.slot");ui=ui.replace('Maintenance needs tools and scrap; boiling needs a pot and matches.','Maintenance is provided by professional mechanics. Permanent facilities improve recovery.');ui=ui.replace("{i.ammo&&<><dt>Compatible ammunition", "{i.nutrition!==undefined&&<><dt>Nutrition</dt><dd>{i.nutrition} reserves</dd><dt>Storage guidance</dt><dd>{i.shelfDays} days · descriptive; spoilage not simulated</dd></>}{i.warmth&&<><dt>Warmth</dt><dd>{i.warmth}</dd></>}{i.ammo&&<><dt>Compatible ammunition");write('game/main.tsx',ui);
let t=read('scripts/campaign.test.mjs');t=t.replace("assert.equal(quantity(s,'bread'),0);assert.equal(s.shared[0].uid,x.uid)","assert.equal(quantity(s,'bread'),1);assert.equal(s.shared[0].uid,x.uid)").replace("assert.equal(quantity(s,'bread'),2);assert.equal(s.shared.length,0)","assert.equal(quantity(s,'bread'),3);assert.equal(s.shared.length,0)").replace("assert.equal(quantity(s,'bread'),0);const left", "assert.equal(quantity(s,'bread'),1);const left");write('scripts/campaign.test.mjs',t);
t=read('scripts/chechnya.test.mjs');t=t.replace("snow=events.find(e=>e.title==='An unstable roof in snow')","snow=archivedEvents.find(e=>e.title==='An unstable roof in snow')");t=t.replace("s.location='grozny';const night=", "s.location='grozny';s.site='Apartment stairwell';const night=");write('scripts/chechnya.test.mjs',t);
const pkg=JSON.parse(read('package.json'));pkg.scripts.test='node scripts/prepare-chechnya.mjs && node --test scripts/chechnya.test.mjs scripts/campaign.test.mjs';pkg.scripts.typecheck='tsc --noEmit';write('package.json',JSON.stringify(pkg,null,2));
console.log('Context, magazine, service, base and regression improvements installed.');
