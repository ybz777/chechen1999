import {encode,decode,type Campaign} from './campaign';
export const SAVE_PREFIX='stranded-chechnya-v1-';
export interface StoragePort {length:number;key(index:number):string|null;getItem(key:string):string|null;setItem(key:string,value:string):void;removeItem(key:string):void;}
export function persistCampaign(storage:StoragePort,s:Campaign,slot='auto'){
 if(s.dead){const keys=Array.from({length:storage.length},(_,i)=>storage.key(i)).filter((k):k is string=>!!k&&k.startsWith(SAVE_PREFIX));for(const key of keys){try{const saved=JSON.parse(storage.getItem(key)||'null');if(saved?.state?.campaignId===s.campaignId)storage.removeItem(key);}catch{/* Preserve unrelated or incompatible user data. */}}
 const ledgerKey=SAVE_PREFIX+'death-ledger';let ledger:Array<Record<string,unknown>>=[];try{ledger=JSON.parse(storage.getItem(ledgerKey)||'[]');if(!Array.isArray(ledger))ledger=[];}catch{}
 if(!ledger.some(x=>x.id===s.campaignId))ledger.push({id:s.campaignId,name:s.profile.name,background:s.profile.background,date:s.time,location:s.location,fallen:s.fallen,debug:s.debugUsed,rep:s.rep,cash:s.cash,injuries:s.injuries,entries:s.history.slice(0,20)});storage.setItem(ledgerKey,JSON.stringify(ledger));return;
 }
 const value=encode(s);storage.setItem(SAVE_PREFIX+'campaign-'+s.campaignId+'-'+slot,value);storage.setItem(SAVE_PREFIX+(s.debugUsed?'debug-':'')+slot,value);
}

export function restoreCampaign(storage:StoragePort,raw:string){const s=decode(raw);let ledger:Array<{id:string}>=[];try{ledger=JSON.parse(storage.getItem(SAVE_PREFIX+'death-ledger')||'[]');}catch{}if(Array.isArray(ledger)&&ledger.some(entry=>entry.id===s.campaignId))throw new Error('This campaign has ended permanently. Its death record prevents restoring an earlier snapshot.');return s;}
