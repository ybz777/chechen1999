import {english,literal} from './messages';
import {itemById} from './data';
import type {State,Person,Stack} from './engine';
import gunshotManifest from './gunshot-manifest.json';
import effects from './combat-effects-manifest.json';
export type GunshotCategory='pistol'|'smg'|'rifle'|'sniper'|'machine-gun'|'heavy-machine-gun'|'shotgun'|'rocket'|'mortar'|'grenade-launcher'|'automatic-grenade'|'hand-grenade'|'mechanical';
export type SoundRole='fire'|'launch'|'impact'|'detonate'|'reload'|'cycle'|'dryfire';
export interface CombatSegment {weaponId:string;category:GunshotCategory;shooter:string;shots:number;role?:SoundRole;}
export interface CombatFireCue extends CombatSegment {id:number;turn:string;segments?:CombatSegment[];}
export interface CombatAudioState {combatAudioSerial?:number;combatFireCue?:CombatFireCue;}
export const gunshotTracks=gunshotManifest;
export const combatEffectTracks=effects;
export function gunshotCategory(role:string):GunshotCategory|null{
 if(['sidearm','pistol','revolver','machine-pistol'].includes(role))return 'pistol';
 if(role==='smg'||role==='submachine-gun')return 'smg';
 if(role==='heavy-machine-gun')return role;
 if(role.includes('machine-gun'))return 'machine-gun';
 if(role==='shotgun')return role;
 if(['precision','sniper','marksman','anti-materiel'].includes(role))return 'sniper';
 if(['rocket','guided'].includes(role))return 'rocket';
 if(['mortar','grenade-launcher','automatic-grenade'].includes(role))return role as GunshotCategory;
 if(['rifle','carbine','battle-rifle','assault-rifle'].includes(role))return 'rifle';return null;
}
function append(s:State&CombatAudioState,segment:CombatSegment){
 const c=s.combat,turn=c?(c.encounterId||c.title)+'|'+c.round+'|'+s.time:'handling|'+((s.combatAudioSerial||0)+1);
 if(s.combatFireCue?.turn===turn){const cue=s.combatFireCue;cue.segments ||= [{weaponId:cue.weaponId,category:cue.category,shooter:cue.shooter,shots:cue.shots,role:cue.role}];const last=cue.segments.at(-1)!;if(last.weaponId===segment.weaponId&&last.shooter===segment.shooter&&last.role===segment.role)last.shots+=segment.shots;else cue.segments.push(segment);cue.shots+=segment.shots;if(segment.shooter==='player'){cue.weaponId=segment.weaponId;cue.category=segment.category;cue.shooter=segment.shooter;}return;}
 s.combatAudioSerial=(s.combatAudioSerial||0)+1;s.combatFireCue={id:s.combatAudioSerial,turn,...segment,segments:[{...segment}]};
}
// Each segment is committed only after actual discharge. Reliability failures stay silent.
export function recordCombatFire(s:State&CombatAudioState,p:Person,x:Stack,shots:number){const category=gunshotCategory(itemById[x.id]?.role||'');if(!s.combat||!category||!Number.isInteger(shots)||shots<=0)return;append(s,{weaponId:x.id,category,shooter:p.id,shots,role:'fire'});}
export function recordCombatEffect(s:State&CombatAudioState,weaponId:string,category:GunshotCategory,role:SoundRole){append(s,{weaponId,category,shooter:'player',shots:1,role});}
export interface RecordingClip {src:string;volume:number;currentTime:number;playbackRate?:number;loop?:boolean;onended:((...args:any[])=>any)|null;onerror:((...args:any[])=>any)|null;play():Promise<void>|void;pause():void;remove?():void;}
export interface SoundRequest {cue:CombatFireCue;key:string;}
export interface AudioClock {later:(fn:()=>void,ms:number)=>unknown;cancel:(id:unknown)=>void;now?:()=>number;}
const clock:AudioClock={later:(fn,ms)=>setTimeout(fn,ms),cancel:id=>clearTimeout(id as ReturnType<typeof setTimeout>),now:()=>Date.now()};
export function recordingsFor(segment:CombatSegment,role:SoundRole){
 const category=segment.category,exact=effects.filter(t=>t.category===category&&t.roles.includes(role)&&t.weaponIds.includes(segment.weaponId));
 if(exact.length)return exact;
 const matching=effects.filter(t=>t.category===category&&t.roles.includes(role));if(category==='rifle'&&role==='fire')return [...gunshotManifest.filter(t=>t.id==='ak47-shot'),...matching];if(matching.length)return matching.some(t=>!t.weaponIds.length)?matching.filter(t=>!t.weaponIds.length):matching;
 // Only known single-discharge legacy assets remain in the firing pool.
 return role==='fire'?gunshotManifest.filter(t=>t.category===category&&!['smg','rifle','machine-gun'].includes(category)):[];
}
// State cues feed one bounded recorded-effects channel. Timers are playback only,
// never simulation events. Each actual shot uses one isolated recorded discharge.
export class CombatSoundPlayer {
 private seen=new Set<string>();private active=new Set<RecordingClip>();private timers=new Set<unknown>();private unlocked=false;private enabled=true;private volume=.25;private rotation=new Map<string,number>();private nextAt=0;
 constructor(private makeClip:(path:string,cue:CombatFireCue)=>RecordingClip,private reportError:(message:string)=>void=()=>{},private timing:AudioClock=clock){}
 unlock(){this.unlocked=true;}setEnabled(enabled:boolean){this.enabled=enabled;if(!enabled)this.stop();}
 setVolume(v:number){this.volume=Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;if(!this.volume)this.stop();else this.mixLevels();}
 consume(cue:CombatFireCue|undefined,campaignId:string){
  if(!cue||!Number.isInteger(cue.id)||cue.id<1||cue.shots<1)return false;const key=campaignId+'|'+cue.id;if(this.seen.has(key))return false;this.seen.add(key);while(this.seen.size>128)this.seen.delete(this.seen.values().next().value!);if(!this.enabled||!this.unlocked||!this.volume)return false;
  const now=this.timing.now?.()??Date.now();let offset=Math.max(0,this.nextAt-now);for(const segment of cue.segments||[cue]){if(!Number.isInteger(segment.shots)||segment.shots<1)continue;
   const role=segment.role||'fire',explosive=['rocket','mortar','grenade-launcher'].includes(segment.category);for(let n=0;n<segment.shots;n++){
    const launch=explosive&&role==='fire'?'launch':role;
    this.schedule({...cue,...segment},launch,offset);
    if(explosive||segment.category==='automatic-grenade')this.schedule({...cue,...segment,category:segment.category==='automatic-grenade'?'grenade-launcher':segment.category},'impact',offset+360);
    if(role==='fire'&&segment.category==='sniper'&&/bolt/i.test(itemById[segment.weaponId]?.mechanism||''))this.schedule({...cue,...segment,category:'mechanical'},'cycle',offset+380);
    offset+=role==='fire'?140:70;
   }
  }this.nextAt=now+offset;return true;
 }
 private schedule(cue:CombatFireCue,role:SoundRole,ms:number){if(!ms){this.play(cue,role);return;}const timer=this.timing.later(()=>{this.timers.delete(timer);if(this.enabled&&this.volume)this.play(cue,role);},ms);this.timers.add(timer);}
 private play(cue:CombatFireCue,role:SoundRole){const options=recordingsFor(cue,role);if(!options.length)return;const key=cue.category+'|'+role+'|'+cue.weaponId,n=this.rotation.get(key)||0,track=options[n%options.length];this.rotation.set(key,n+1);const clip=this.makeClip(track.path,cue);this.active.add(clip);this.mixLevels();clip.playbackRate=1+(n%3-1)*.015;
  const ended=()=>{clip.onended=null;clip.onerror=null;clip.pause();clip.remove?.();this.active.delete(clip);this.mixLevels();};clip.onended=ended;clip.onerror=()=>{this.reportError(english("phrase.6f6f00c45f0935"));ended();};try{clip.play()?.catch(()=>{this.reportError(english("phrase.a685128ecc857b"));this.stop();});}catch{this.reportError(english("phrase.6a347d857b3315"));this.stop();}
 }
 private mixLevels(){const gain=this.volume*.55/Math.max(1,this.active.size);for(const clip of this.active)clip.volume=gain;}
 stop(){this.nextAt=0;for(const timer of this.timers)this.timing.cancel(timer);this.timers.clear();for(const clip of this.active){clip.onended=null;clip.onerror=null;clip.pause();clip.remove?.();}this.active.clear();}
 resetHistory(){this.stop();this.seen.clear();}dispose(){this.stop();this.unlocked=false;}
}
