import fs from 'node:fs/promises';
import path from 'node:path';
const target='C:/Users/aaron/OneDrive/Desktop/1999-1/game/engine.ts',out=path.resolve(import.meta.dirname,'../game/engine.ts');
let text=await fs.readFile(target,'utf8');
function replace(from,to){if(!text.includes(from))throw Error('Missing engine anchor '+from);text=text.replace(from,to);}
replace("import {syncWallet,creditRubles} from './currency';","import {recordCombatFire,type CombatAudioState} from './combatAudio';\nimport {syncWallet,creditRubles} from './currency';");
replace('export interface State {debug?:boolean;','export interface State extends CombatAudioState {debug?:boolean;');
replace("c.log.push(p.name+': reliability failure; ammunition spent.');continue;}if(s.debug||random(s)<v.aimedHitChance)","c.log.push(p.name+': reliability failure; ammunition spent.');continue;}recordCombatFire(s,p,x,1);if(s.debug||random(s)<v.aimedHitChance)");
replace("if(action==='suppress'){gun!.loaded-=3;const v=weaponPerformance(s,p,gun!);","if(action==='suppress'){gun!.loaded-=3;recordCombatFire(s,p,gun!,3);const v=weaponPerformance(s,p,gun!);");
await fs.writeFile(out,text);
console.log('Staged only explicit successful firearm discharge integration.');
