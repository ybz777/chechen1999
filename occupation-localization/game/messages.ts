import source from './locales/en.json';
import content from './content-bindings.json';
export interface Message {key:string;params?:Record<string,MessageValue>;}
export type MessageValue=string|number|boolean|null|undefined|{literal:string}|{message:Message};
export type MessageIndex=Record<string,Message>;
type Entry=string|{ref:string}|Record<string,string>;
const entries=source as Record<string,Entry>;
const registry=new Map<string,Message>();
const canonical=new Map<string,string>();
for(const [key,value] of Object.entries(content))if(!canonical.has(value))canonical.set(value,key);
for(const [key,value] of Object.entries(entries))if(typeof value==='string'&&!/\{\w+\}/.test(value)&&!canonical.has(value))canonical.set(value,key);
export const literal=(value:unknown):MessageValue=>({literal:String(value??'')});
export const canonicalValue=(value:unknown):string=>value&&typeof value==='object'&&'literal' in value?String(value.literal):value&&typeof value==='object'&&'message' in value?sourceMessage(value.message as Message):String(value);
function sourceMessage(message:Message):string{return sourceText(message.key).replace(/\{(\w+)\}/g,(_,name)=>canonicalValue(message.params?.[name]));}
export function sourceText(key:string):string {const value=entries[key];return typeof value==='string'?value:value&&'ref' in value?sourceText(value.ref):value?.other||key;}
export function english(key:string,params?:Record<string,unknown>):string {
 const result=sourceText(key).replace(/\{(\w+)\}/g,(_,name)=>canonicalValue(params?.[name]));
 const safe=params&&Object.fromEntries(Object.entries(params).map(([name,value])=>{const nested=typeof value==='string'?knownMessage(value):undefined;return [name,value&&typeof value==='object'&&'literal' in value?literal(value.literal):nested?{message:nested}:typeof value==='number'||typeof value==='boolean'||value===null||value===undefined?value:String(value)];}));registry.set(result,{key,...(safe?{params:safe}: {})});return result;
}
export function knownMessage(text:string):Message|undefined {return registry.get(text)||(canonical.has(text)?{key:canonical.get(text)!}:undefined);}
export function rememberMessage(text:string,message:Message){if(Object.hasOwn(entries,message.key))registry.set(text,message);}
function validMessage(value:unknown,depth=0):value is Message {if(!value||typeof value!=='object'||depth>8)return false;const m=value as Message;if(typeof m.key!=='string'||!Object.hasOwn(entries,m.key))return false;if(m.params===undefined)return true;if(!m.params||typeof m.params!=='object'||Array.isArray(m.params))return false;return Object.values(m.params).every(v=>v===null||v===undefined||typeof v==='string'||typeof v==='boolean'||typeof v==='number'&&Number.isFinite(v)||v&&typeof v==='object'&&('literal' in v?typeof v.literal==='string':'message' in v&&validMessage(v.message,depth+1)));}
export function restoreMessages(state:{localizedMessages?:MessageIndex}) {const index=state.localizedMessages;if(!index||typeof index!=='object'||Array.isArray(index))return;for(const [text,message] of Object.entries(index).slice(0,2000))if(validMessage(message)&&sourceMessage(message)===text)registry.set(text,message);}
/** Store descriptors only for messages actually present in this snapshot. No
 * interface language or translated text enters the campaign's state. */
export function captureMessages<T extends {localizedMessages?:MessageIndex}>(state:T):T {
 restoreMessages(state);const index:MessageIndex={};const seen=new WeakSet<object>();
 function visit(value:unknown,field=''){if(field==='localizedMessages')return;if(typeof value==='string'){const m=knownMessage(value);if(m&&m.params)index[value]=m;const history=/^\d{4}-\d\d-\d\d \d\d:\d\d · (.*)$/s.exec(value);if(history)visit(history[1]);return;}if(value&&typeof value==='object'&&!seen.has(value)){seen.add(value);for(const [key,v] of Object.entries(value))visit(v,key);}}
 visit(state);state.localizedMessages=index;return state;
}
