import {english,literal} from './messages';
import profiles from './vehicle-audio-profiles.json';
import recordings from './vehicle-audio-manifest.json';
import type {Campaign} from './campaign';
import type {RecordingClip,AudioClock} from './combatAudio';
export const vehicleAudioProfiles=profiles;
export const vehicleRecordings=recordings;
export interface VehicleAudioSnapshot {campaign:string;trip:string;model:string;condition:number;speed:number;moving:boolean;initiated:boolean;}
export function vehicleAudioSnapshot(s:Campaign|null,screen='game',suspended=false):VehicleAudioSnapshot|null{
 const a=s?.activity;if(!s)return null;if(a?.kind!=='travel'||!a.vehicle||!['owned','ride'].includes(a.mode||''))return {campaign:s.campaignId,trip:'',model:'',condition:100,speed:0,moving:false,initiated:false};
 const v=s.ownedVehicles?.find(v=>v.uid===a.vehicleId),model=a.mode==='ride'?a.rideModel||'vehicle-uaz452':v?.id||'';
 const usable=a.mode==='ride'||!!v&&v.control!==false&&v.fuel>0&&v.condition>=30&&!['abandoned','stolen','destroyed'].includes(v.status||'');
 const clear=screen==='game'&&!suspended&&!s.dead&&!s.ending&&!s.pending&&!s.combat&&!s.outcome&&!s.target&&!s.hunt&&!s.personnelDialogue&&!s.roamingPopup&&!s.tradeOpen&&!s.lootOpen&&!s.intelligence?.pendingCall&&!a.obstacle&&usable;
 return {campaign:s.campaignId,trip:a.id,model,condition:v?.condition??75,speed:s.speed,moving:clear&&s.speed>0&&!a.interrupted&&a.travelStatus==='travelling',initiated:clear};
}
const clock:AudioClock={later:(f,ms)=>setTimeout(f,ms),cancel:id=>clearTimeout(id as ReturnType<typeof setTimeout>)};
const hash=(text:string)=>[...text].reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,7);
// A channel owned by useRecordedAudio. No simulation timer or vehicle mutation.
export class VehicleSoundPlayer {
 private campaign='';private trips=new Set<string>();private prior:VehicleAudioSnapshot|null=null;private unlocked=false;private enabled=true;private volume=.25;private loop:RecordingClip|null=null;private clips=new Set<RecordingClip>();private timers=new Set<unknown>();private fades=new Map<RecordingClip,unknown>();private generation=0;
 constructor(private makeClip:(path:string,role:string,model:string)=>RecordingClip,private error:(s:string)=>void=()=>{},private timing:AudioClock=clock){}
 unlock(){this.unlocked=true;this.sync(this.prior);}setVolume(v:number){this.volume=Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;if(!this.volume)this.stop(true);else this.sync(this.prior);}setEnabled(v:boolean){this.enabled=v;if(!v)this.stop(true);else this.sync(this.prior);}
 sync(next:VehicleAudioSnapshot|null){
  if(next&&next.campaign!==this.campaign){this.stop(true);this.trips.clear();this.campaign=next.campaign;if(next.trip)this.trips.add(next.trip);this.prior=null;}
  const before=this.prior;this.prior=next;const first=!!next?.initiated&&!this.trips.has(next.trip);if(first)this.trips.add(next!.trip);
  if(!next||!this.enabled||!this.unlocked||!this.volume){this.stop(true);return;}
  const model=profiles.models.find(m=>m.id===next.model),p=model&&(profiles.profiles as any)[model.profile];if(!p){this.stop(true);return;}
  const gain=this.volume*p.gain*(.88+next.condition/100*.12),pitch=Math.max(.9,Math.min(1.08,p.basePitch*model!.pitch*(.98+Math.min(next.speed,10)*.004)*(next.condition<40?.97:1)));
  if(first){this.one(p.start,'start',next.model,gain,pitch);}
  if(!next.moving){if(before?.moving||this.loop)this.stop(false);return;}
  if(!before?.moving||before.trip!==next.trip||before.model!==next.model||!this.loop){if(this.loop||before?.moving)this.stop(true);if(!before?.moving)this.one(p.acceleration,'acceleration',next.model,gain*.85,pitch);const track=p.cruise[hash(next.trip+'|'+next.model)%p.cruise.length];const clip=this.create(track,'cruise',next.model);this.loop=clip;clip.loop=true;clip.volume=0;clip.playbackRate=pitch;this.play(clip);this.fade(clip,gain,false);}else{this.loop.playbackRate=pitch;this.fade(this.loop,gain,false);}
 }
 private create(id:string,role:string,model:string){const track=recordings.find(r=>r.id===id);if(!track)throw new Error(english("phrase.c1a844cfe52e4a",{p0:id}));const clip=this.makeClip(track.path,role,model);this.clips.add(clip);clip.onended=()=>{if(!clip.loop)this.release(clip);};clip.onerror=()=>{this.error(english("phrase.4b502528b91153"));this.release(clip);};return clip;}
 private play(clip:RecordingClip){const generation=this.generation;try{clip.play()?.catch(()=>{if(generation!==this.generation)return;this.error(english("phrase.48c77cd9583bca"));this.release(clip);});}catch{this.error(english("phrase.aab93ea7d4ed6f"));this.release(clip);}}
 private one(id:string,role:string,model:string,gain:number,pitch:number){const clip=this.create(id,role,model);clip.volume=gain*.8;clip.playbackRate=pitch;this.play(clip);}
 private release(clip:RecordingClip){const t=this.fades.get(clip);if(t!==undefined){this.timing.cancel(t);this.timers.delete(t);this.fades.delete(clip);}clip.onended=null;clip.onerror=null;clip.pause();clip.remove?.();this.clips.delete(clip);if(this.loop===clip)this.loop=null;}
 private fade(clip:RecordingClip,target:number,remove:boolean){const old=this.fades.get(clip);if(old!==undefined){this.timing.cancel(old);this.timers.delete(old);}const from=clip.volume;let n=0;const step=()=>{if(!this.clips.has(clip))return;clip.volume=Math.max(0,Math.min(1,from+(target-from)*(++n/10)));if(n===10){this.fades.delete(clip);if(remove)this.release(clip);return;}const t=this.timing.later(()=>{this.timers.delete(t);step();},40);this.timers.add(t);this.fades.set(clip,t);};step();}
 stop(immediate=false){this.generation++;this.loop=null;for(const clip of [...this.clips])if(immediate)this.release(clip);else this.fade(clip,0,true);}
 dispose(){this.stop(true);for(const t of this.timers)this.timing.cancel(t);this.timers.clear();this.trips.clear();this.prior=null;this.unlocked=false;}
}
