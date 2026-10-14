import source from './locales/en.json';
import content from './content-bindings.json';
export interface Message {key:string;params?:Record<string,MessageValue>;}
export type MessageValue=string|number|boolean|null|undefined|{literal:string};
export type MessageIndex=Record<string,Message>;
type Entry=string|{ref:string}|Record<string,string>;
const entries=source as Record<string,Entry>;
const registry=new Map<string,Message>();
const canonical=new Map<string,string>();
for(const [key,value] of Object.entries(content))if(!canonical.has(value))canonical.set(value,key);
for(const [key,value] of Object.entries(entries))if(typeof value==='string'&&!/\{\w+\}/.test(value)&&!canonical.has(value))canonical.set(value,key);
export const literal=(value:unknown):MessageValue=>({literal:String(value??'')});
export const canonicalValue=(value:MessageValue)=>value&&typeof value==='object'?value.literal:String(value??'');
export function sourceText(key:string):string {const value=entries[key];return typeof value==='string'?value:value&&'ref' in value?sourceText(value.ref):value?.other||key;}
export function english(key:string,params?:Record<string,MessageValue>):string {
 const result=sourceText(key).replace(/\{(\w+)\}/g,(_,name)=>canonicalValue(params?.[name]));
 registry.set(result,{key,...(params?{params}: {})});return result;
}
export function knownMessage(text:string):Message|undefined {return registry.get(text)||(canonical.has(text)?{key:canonical.get(text)!}:undefined);}
export function restoreMessages(state:{localizedMessages?:MessageIndex}) {for(const [text,message] of Object.entries(state.localizedMessages||{}))if(typeof text==='string'&&message&&entries[message.key])registry.set(text,message);}
/** Store descriptors only for messages actually present in this snapshot. No
 * interface language or translated text enters the campaign's state. */
export function captureMessages<T extends {localizedMessages?:MessageIndex}>(state:T):T {
 const index:MessageIndex={};const seen=new WeakSet<object>();
 function visit(value:unknown,field=''){if(field==='localizedMessages')return;if(typeof value==='string'){const m=knownMessage(value);if(m&&m.params)index[value]=m;const history=/^\d{4}-\d\d-\d\d \d\d:\d\d · (.*)$/s.exec(value);if(history)visit(history[1]);return;}if(value&&typeof value==='object'&&!seen.has(value)){seen.add(value);for(const [key,v] of Object.entries(value))visit(v,key);}}
 visit(state);state.localizedMessages=index;return state;
}
