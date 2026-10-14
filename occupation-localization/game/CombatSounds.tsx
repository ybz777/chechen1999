import {t as tr,view,money,userText,text,useI18n,LanguageProvider,LanguageSelector} from './I18n';
import {useEffect,useRef} from 'react';
import type {Campaign} from './campaign';
import {CombatSoundPlayer,type CombatAudioState} from './combatAudio';

export function useCombatSounds(state:Campaign|null,enabled:boolean,volume:number,onError:(message:string)=>void){
 const player=useRef<CombatSoundPlayer|null>(null),container=useRef<HTMLDivElement|null>(null),identity=useRef(''),last=useRef<number|undefined>(undefined),report=useRef(onError);
 report.current=onError;const liveEnabled=useRef(enabled);liveEnabled.current=enabled;
 if(!player.current)player.current=new CombatSoundPlayer((path,cue)=>{
  const clip=new Audio(path);clip.dataset.audio='combat';clip.dataset.category=cue.category;clip.dataset.cue=String(cue.id);clip.dataset.status='starting';clip.setAttribute('aria-hidden','true');
  clip.onplaying=()=>{clip.dataset.status='playing';};
  container.current?.appendChild(clip);
  return clip;
 },message=>report.current(message));
 const cue=(state as (Campaign&CombatAudioState)|null)?.combatFireCue;
 useEffect(()=>{
  const holder=document.createElement('div');holder.hidden=true;holder.setAttribute('aria-hidden','true');holder.dataset.combatAudioContainer='';document.body.appendChild(holder);container.current=holder;
  const unlock=()=>player.current?.unlock(),visibility=()=>player.current?.setEnabled(liveEnabled.current&&document.visibilityState!=='hidden');
  document.addEventListener('pointerdown',unlock,true);document.addEventListener('keydown',unlock,true);document.addEventListener('visibilitychange',visibility);
  return()=>{document.removeEventListener('pointerdown',unlock,true);document.removeEventListener('keydown',unlock,true);document.removeEventListener('visibilitychange',visibility);player.current?.dispose();holder.remove();if(container.current===holder)container.current=null;};
 },[]);
 useEffect(()=>{player.current?.setEnabled(enabled);},[enabled]);
 useEffect(()=>{player.current?.setVolume(volume);},[volume]);
 useEffect(()=>{
  const campaignId=state?.campaignId||'';
  // Loading a save, starting a survivor or mounting audio never replays a saved cue.
  if(campaignId!==identity.current){identity.current=campaignId;last.current=cue?.id;player.current?.resetHistory();return;}
  if(cue?.id===last.current)return;
  if(!cue||last.current!==undefined&&cue.id<last.current){last.current=cue?.id;player.current?.resetHistory();return;}
  last.current=cue?.id;
  player.current?.consume(cue,campaignId);
 },[state?.campaignId,cue?.id]);
}
