import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fresh,defaultProfile} from 'file:///C:/Users/aaron/OneDrive/Desktop/1999-1/build-test/campaign.mjs';
import {traffic} from 'file:///C:/Users/aaron/OneDrive/Desktop/1999-1/build-test/traffic.mjs';
import {encounterLoot} from 'file:///C:/Users/aaron/OneDrive/Desktop/1999-1/build-test/ambush.mjs';
import {itemById} from 'file:///C:/Users/aaron/OneDrive/Desktop/1999-1/build-test/data.mjs';
const records=[];
for(const t of traffic)for(const year of [1999,2000,2003,2006]){
 const samples=[];for(let seed=1;seed<=12;seed++){
  const s=fresh(defaultProfile(),year,seed*917431),count=Math.max(1,t.count+seed%3-1),people=Array.from({length:count},(_,n)=>({id:'enemy-'+n,health:55,status:'hostile',injured:false}));s.target={id:t.id,count,personnel:people};
  const loot=encounterLoot(s,t.id,(seed-1)%5,people),weapons=loot.filter(x=>itemById[x.id].category==='Weapon'&&itemById[x.id].slot==='primary').reduce((n,x)=>n+x.qty,0);
  assert.ok(loot.every(x=>itemById[x.id].year<=year));assert.equal(new Set(loot.map(x=>x.uid)).size,loot.length);if(t.faction!=='civilian')assert.equal(weapons,count);
  samples.push({seed,count,primaryWeapons:weapons,stacks:loot.length,cash:people.reduce((n,p)=>n+(p.cash||0),0),composition:loot.map(x=>x.id+':'+x.qty+':'+x.loaded).join('|')});
 }
 records.push({target:t.id,year,faction:t.faction,minPersonnel:Math.min(...samples.map(x=>x.count)),maxPersonnel:Math.max(...samples.map(x=>x.count)),minPrimaryWeapons:Math.min(...samples.map(x=>x.primaryWeapons)),maxPrimaryWeapons:Math.max(...samples.map(x=>x.primaryWeapons)),minStacks:Math.min(...samples.map(x=>x.stacks)),maxStacks:Math.max(...samples.map(x=>x.stacks)),minPersonalCash:Math.min(...samples.map(x=>x.cash)),maxPersonalCash:Math.max(...samples.map(x=>x.cash)),distinctCompositions:new Set(samples.map(x=>x.composition)).size});
}
const report={definitions:traffic.length,normalSpawn:traffic.filter(t=>t.spawn!==false).length,chapters:[1999,2000,2003,2006],samples:traffic.length*4*12,errors:[],records};await fs.writeFile('C:/Users/aaron/OneDrive/Desktop/1999-1/docs/squad-expansion/loot-audit.json',JSON.stringify(report,null,2));console.log('Audited '+report.samples+' manifests across all '+traffic.length+' definitions; no count, date or identity errors.');
