import {knownTraders,traderById,traderStatus} from './economy';
import {ambushExclusive,log,stock} from './engine';
import type {Campaign} from './campaign';
// Every entry point resolves the canonical seller and the same availability gate.
export function openTrader(s:Campaign,id:string,temporary=false){
 const fail=(message:string)=>{s.tradeNotice=message;log(s,message);return false;};
 if(s.dead||s.ending||ambushExclusive(s)||s.pending||s.combat||s.outcome||s.target||s.lootOpen||s.roamingPopup||s.intelligence?.pendingCall)return fail('Resolve the current encounter before opening trade.');
 if(s.activity&&s.speed>0)return fail('Pause the current activity before opening trade.');
 const t=traderById[id];if(!t)return fail('This seller is unavailable.');
 if(temporary){if(t.type!=='roaming'||!t.route?.includes(s.location))return fail('This seller has moved on from this location.');}
 else if(!knownTraders(s).some(t=>t.id===id))return fail(t.type==='roaming'?'This temporary seller visit has expired. Explore for another visit.':'This seller is unavailable at your current location.');
 const status=traderStatus(s,t);if(!status.accessible)return fail(t.name+': '+status.message+'.');
 if(temporary&&!(s.roamingVisit?.id===id&&s.roamingVisit.city===s.location&&s.roamingVisit.expires>s.time))s.roamingVisit={id,city:s.location,accepted:true,expires:s.time+120};
 if(s.tradeOpen&&s.merchantId===id)return true;
 s.merchantId=id;s.tradeOpen=true;s.speed=0;if(s.activity)s.activity.interrupted=true;delete s.tradeResult;delete s.tradeNotice;stock(s);return true;
}
