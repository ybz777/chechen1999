import type {Campaign} from './campaign';
import * as core from './engine';
export function enforceRules(s:Campaign){if(!s.debug)return s;s.cash=100000;s.health=100;s.hunger=100;s.thirst=100;s.fatigue=100;s.bleeding=0;s.injuries=[];s.dead=false;for(const p of s.party)p.health=100;return s;}
export function advanceWorld(s:Campaign,minutes:number){enforceRules(s);core.advance(s,minutes);enforceRules(s);}
