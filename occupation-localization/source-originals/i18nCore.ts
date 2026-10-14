import en from './locales/en.json';
import zh from './locales/zh-CN.json';
import de from './locales/de.json';
import ru from './locales/ru.json';
import schemas from './locale-schema.json';
import {knownMessage,canonicalValue,type Message,type MessageValue} from './messages';
export const languages=['en','zh-CN','de','ru'] as const;
export type Language=typeof languages[number];
type Entry=string|{ref:string}|Record<string,string>;
export const locales:Record<Language,Record<string,Entry>>={en, 'zh-CN':zh,de,ru};
const localeNames:Record<Language,string>={en:'en-GB','zh-CN':'zh-CN',de:'de-DE',ru:'ru-RU'};
export const LANGUAGE_KEY='stranded-chechnya-v1-language';
export function readLanguage(storage:Pick<Storage,'getItem'>):Language {try{const saved=storage.getItem(LANGUAGE_KEY);return languages.includes(saved as Language)?saved as Language:'en';}catch{return 'en';}}
export function storeLanguage(storage:Pick<Storage,'setItem'>,language:Language){try{storage.setItem(LANGUAGE_KEY,language);}catch{/* The selected language still works in memory. */}}
export const numberText=(value:number,language:Language,digits?:number)=>new Intl.NumberFormat(localeNames[language],digits===undefined?{}:{minimumFractionDigits:digits,maximumFractionDigits:digits}).format(value);
export const moneyText=(value:number,language:Language)=>new Intl.NumberFormat(localeNames[language],{style:'currency',currency:'RUB',maximumFractionDigits:0}).format(value);
export const dateText=(minutes:number,language:Language)=>new Intl.DateTimeFormat(localeNames[language],{dateStyle:'medium',timeStyle:'short',timeZone:'UTC'}).format(new Date(minutes*60000));
function entryText(key:string,language:Language,count?:number,seen=new Set<string>()):string {if(seen.has(key))return key;seen.add(key);const entry=locales[language][key]??locales.en[key];if(typeof entry==='string')return entry;if(entry&&'ref' in entry)return entryText(entry.ref,language,count,seen);if(entry){const form=new Intl.PluralRules(localeNames[language]).select(count??0);return entry[form]||entry.other||key;}return key;}
export function translate(key:string,language:Language,params:Record<string,MessageValue>={},depth=0):string {
 return entryText(key,language,typeof params.count==='number'?params.count:undefined).replace(/\{(\w+)\}/g,(_,name)=>{const value=params[name];if(value&&typeof value==='object')return value.literal;if(typeof value==='number')return numberText(value,language);if(typeof value==='string'&&depth<8)return displayText(value,language,depth+1);return canonicalValue(value);});
}
const escapeRegex=(value:string)=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/** Compiled schemas are a compatibility adapter for pre-localization saves.
 * They recognize only authored message patterns, never arbitrary English. */
const legacyPatterns=Object.entries(schemas).filter(([,s])=>/\{p\d+\}/.test(s.template)).map(([key,s])=>{const names:string[]=[];let last=0,expression='^';for(const match of s.template.matchAll(/\{(p\d+)\}/g)){expression+=escapeRegex(s.template.slice(last,match.index))+'(.+?)';names.push(match[1]);last=match.index!+match[0].length;}expression+=escapeRegex(s.template.slice(last))+'$';return {key,names,regex:new RegExp(expression,'s'),prefix:s.template.split('{')[0]};}).sort((a,b)=>b.prefix.length-a.prefix.length);
const numeric=/^-?\d+(?:\.\d+)?$/;
function legacyMessage(text:string):Message|undefined {for(const pattern of legacyPatterns){if(pattern.prefix&&!text.startsWith(pattern.prefix))continue;const match=pattern.regex.exec(text);if(match)return {key:pattern.key,params:Object.fromEntries(pattern.names.map((name,i)=>[name,match[i+1]]))};}return undefined;}
export function displayText(text:string,language:Language,depth=0):string {
 if(language==='en')return text;if(depth>8)return text;
 const history=/^(\d{4}-\d\d-\d\d) (\d\d:\d\d) · (.*)$/s.exec(text);if(history)return dateText(Date.parse(history[1]+'T'+history[2]+':00Z')/60000,language)+' · '+displayText(history[3],language,depth+1);
 const message=knownMessage(text)||legacyMessage(text);if(message)return translate(message.key,language,message.params,depth+1);
 if(numeric.test(text)){const digits=text.includes('.')?text.split('.')[1].length:undefined;return numberText(Number(text),language,digits);}
 // Authored lists join independently keyed fields. Preserve separators and
 // player-entered names, translating only their registered content entries.
 const segments=text.split(/( · |, | — |: |\n)/);if(segments.length>1)return segments.map((part,i)=>i%2?part:knownMessage(part)?displayText(part,language,depth+1):part).join('');
 return text;
}
