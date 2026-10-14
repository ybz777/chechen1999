import React,{createContext,useContext,useState,type ReactNode} from 'react';
import {languages,readLanguage,storeLanguage,translate,displayText,numberText,moneyText,type Language} from './i18nCore';
import {type MessageValue} from './messages';
let current:Language='en';
const Context=createContext<{language:Language;setLanguage:(value:Language)=>void}>({language:'en',setLanguage:()=>{}});
export const t=(key:string,params?:Record<string,MessageValue>)=>translate(key,current,params);
export const text=(value:string)=>displayText(value,current);
export const money=(value:number)=>moneyText(value,current);
export const userText=(value:unknown)=>String(value??'');
export const searchable=(...parts:unknown[])=>parts.map(value=>{const canonical=String(value??'');return canonical+' '+text(canonical);}).join(' ').toLocaleLowerCase();
export const duration=(minutes:number)=>{const rounded=Math.round(minutes);return numberText(Math.floor(rounded/60),current)+' '+text('h')+' '+numberText(rounded%60,current)+' '+text('min');};
export function view<T>(value:T):T {if(typeof value==='string')return text(value) as T;if(typeof value==='number')return numberText(value,current) as T;if(Array.isArray(value))return value.map(v=>view(v)) as T;return value;}
export const useI18n=()=>useContext(Context);
export function LanguageProvider({children}:{children:ReactNode}){const [language,setValue]=useState<Language>(()=>readLanguage(localStorage));current=language;const setLanguage=(value:Language)=>{storeLanguage(localStorage,value);setValue(value);document.documentElement.lang=value;};React.useEffect(()=>{document.documentElement.lang=language;document.title=translate('game.title',language);},[language]);return <Context.Provider value={{language,setLanguage}}>{children}</Context.Provider>;}
export function LanguageSelector(){const {language,setLanguage}=useI18n();return <label className="language-selector"><span>{t('language.label')}</span><select aria-label={t('language.label')} value={language} onChange={e=>setLanguage(e.target.value as Language)}>{languages.map(value=><option value={value} key={value}>{t('language.'+value)}</option>)}</select></label>;}
