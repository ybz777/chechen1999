import {itemById} from './data';
import type {State,Person,Stack} from './engine';
import gunshotManifest from './gunshot-manifest.json';

export type GunshotCategory='pistol'|'smg'|'rifle'|'machine-gun'|'shotgun';
export interface CombatFireCue {id:number;turn:string;weaponId:string;category:GunshotCategory;shooter:string;shots:number;}
export interface CombatAudioState {combatAudioSerial?:number;combatFireCue?:CombatFireCue;}
export const gunshotTracks=gunshotManifest;

export function gunshotCategory(role:string):GunshotCategory|null {
 if(role==='sidearm'||role==='pistol'||role==='revolver'||role==='machine-pistol')return 'pistol';
 if(role==='smg')return 'smg';
 if(role.includes('machine-gun'))return 'machine-gun';
 if(role==='shotgun')return 'shotgun';
 if(['rifle','precision','sniper','marksman','anti-materiel','carbine','battle-rifle','assault-rifle'].includes(role))return 'rifle';
 return null;
}

// Called only after the engine resolves actual firearm discharge. A spent round
// caused by a reliability failure is intentionally silent, as are explosives.
export function recordCombatFire(s:State&CombatAudioState,p:Person,x:Stack,shots:number){
 const combat=s.combat,category=gunshotCategory(itemById[x.id]?.role||'rifle');
 if(!combat||!category||!Number.isInteger(shots)||shots<=0)return;
 const turn=(combat.encounterId||combat.title)+'|'+combat.round+'|'+s.time;
 const cue=s.combatFireCue;
 if(cue?.turn===turn){
  cue.shots+=shots;
  // One cue per resolved round keeps a large squad from creating an audio pileup.
  // When the player fires, their weapon takes precedence over support fire.
  if(p.id==='player'){cue.weaponId=x.id;cue.category=category;cue.shooter=p.id;}
  return;
 }
 s.combatAudioSerial=(s.combatAudioSerial||0)+1;
 s.combatFireCue={id:s.combatAudioSerial,turn,weaponId:x.id,category,shooter:p.id,shots};
}

export interface RecordingClip {
 src:string;volume:number;currentTime:number;
 onended:((...args:any[])=>any)|null;onerror:((...args:any[])=>any)|null;
 play():Promise<void>|void;pause():void;remove?():void;
}
export interface SoundRequest {cue:CombatFireCue;key:string;}

// Single independent media channel: no reference to the music player, no delayed
// stale sounds after mute, and at most two pending rounds behind the active clip.
export class CombatSoundPlayer {
 private seen=new Set<string>();
 private queue:SoundRequest[]=[];
 private active:RecordingClip|null=null;
 private unlocked=false;
 private enabled=true;
 private volume=.25;
 private rotation=new Map<GunshotCategory,number>();
 constructor(private makeClip:(path:string,cue:CombatFireCue)=>RecordingClip,private reportError:(message:string)=>void=()=>{}){}
 unlock(){this.unlocked=true;}
 setEnabled(enabled:boolean){this.enabled=enabled;if(!enabled)this.stop();}
 setVolume(volume:number){this.volume=Number.isFinite(volume)?Math.max(0,Math.min(1,volume)):0;if(!this.volume)this.stop();else if(this.active)this.active.volume=this.volume*.75;}
 consume(cue:CombatFireCue|undefined,campaignId:string){
  if(!cue||!Number.isInteger(cue.id)||cue.id<1||cue.shots<1||!gunshotTracks.some(t=>t.category===cue.category))return false;
  const key=campaignId+'|'+cue.id;
  if(this.seen.has(key))return false;
  this.seen.add(key);while(this.seen.size>128)this.seen.delete(this.seen.values().next().value!);
  if(!this.enabled||!this.unlocked||this.volume<=0)return false;
  if(this.active){this.queue.push({cue,key});if(this.queue.length>2)this.queue.shift();return true;}
  this.start({cue,key});return true;
 }
 private start(request:SoundRequest){
  const options=gunshotTracks.filter(t=>t.category===request.cue.category);
  if(!options.length||!this.enabled||!this.volume)return;
  const next=this.rotation.get(request.cue.category)||0,track=options[next%options.length];
  this.rotation.set(request.cue.category,next+1);
  const clip=this.makeClip(track.path,request.cue);this.active=clip;clip.volume=this.volume*.75;
  const ended=()=>{if(this.active!==clip)return;clip.onended=null;clip.onerror=null;clip.pause();clip.remove?.();this.active=null;const next=this.queue.shift();if(next)this.start(next);};
  clip.onended=ended;
  clip.onerror=()=>{this.reportError('A combat recording could not load.');ended();};
  try {const result=clip.play();result?.catch(()=>{if(this.active!==clip)return;this.queue=[];this.reportError('Press an audio control to allow combat recordings in this browser.');ended();});}
  catch {this.queue=[];this.reportError('Combat recording playback is unavailable.');ended();}
 }
 stop(){this.queue=[];if(this.active){this.active.onended=null;this.active.onerror=null;this.active.pause();this.active.remove?.();this.active=null;}}
 resetHistory(){this.stop();this.seen.clear();}
 dispose(){this.stop();this.unlocked=false;}
}
