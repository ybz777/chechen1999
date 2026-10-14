import {t as tr,view,money,userText,text,useI18n,LanguageProvider,LanguageSelector} from './I18n';
import {useEffect,useRef,useState} from 'react';
import type {Campaign} from './campaign';
import {VehicleSoundPlayer,vehicleAudioSnapshot} from './vehicleAudio';
export function useVehicleSounds(state:Campaign|null,screen:string,volume:number,onError:(message:string)=>void){
 const holder=useRef<HTMLDivElement|null>(null),report=useRef(onError),player=useRef<VehicleSoundPlayer|null>(null),[suspended,setSuspended]=useState(document.visibilityState==='hidden');report.current=onError;
 if(!player.current)player.current=new VehicleSoundPlayer((path,role,model)=>{const clip=new Audio(path);clip.dataset.audio='vehicle';clip.dataset.role=role;clip.dataset.model=model;clip.dataset.status='starting';clip.onplaying=()=>{clip.dataset.status='playing';};holder.current?.appendChild(clip);return clip;},message=>report.current(message));
 useEffect(()=>{const container=document.createElement('div');container.hidden=true;container.dataset.vehicleAudioContainer='';document.body.appendChild(container);holder.current=container;const unlock=()=>player.current?.unlock(),visibility=()=>setSuspended(document.visibilityState==='hidden'),hide=()=>{setSuspended(true);player.current?.stop(true);};document.addEventListener('pointerdown',unlock,true);document.addEventListener('keydown',unlock,true);document.addEventListener('visibilitychange',visibility);window.addEventListener('pagehide',hide);return()=>{document.removeEventListener('pointerdown',unlock,true);document.removeEventListener('keydown',unlock,true);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',hide);player.current?.dispose();container.remove();holder.current=null;};},[]);
 useEffect(()=>{player.current?.setVolume(volume);},[volume]);
 useEffect(()=>{player.current?.sync(vehicleAudioSnapshot(state,screen,suspended));});
}
