import React,{createContext,useContext,useState,type ReactNode} from 'react';
import {languages,readLanguage,storeLanguage,translate,displayText,numberText,type Language} from './i18nCore';
import {type MessageValue} from './messages';
let current:Language='en';
const Context=createContext<{language:Language;setLanguage:(value:Language)=>void}>({language:'en',setLanguage:()=>{}});
export const t=(key:string,params?:Record<string,MessageValue>)=>translate(key,current,params);
export const text=(value:string)=>displayText(value,current);
export function view<T>(value:T):T {if(typeof value==='string')return text(value) as T;if(typeof value==='number')return numberText(value,current) as T;if(Array.isArray(value))return value.map(v=>view(v)) as T;return value;}
export const useI18n=()=>useContext(Context);
export function LanguageProvider({children}:{children:ReactNode}){const [language,setValue]=useState<Language>(()=>readLanguage(localStorage));current=language;const setLanguage=(value:Language)=>{storeLanguage(localStorage,value);setValue(value);document.documentElement.lang=value;};React.useEffect(()=>{document.documentElement.lang=language;},[language]);return <Context.Provider value={{language,setLanguage}}>{children}</Context.Provider>;}
export function LanguageSelector(){const {language,setLanguage}=useI18n();return <label className="language-selector"><span>{t('language.label')}</span><select aria-label={t('language.label')} value={language} onChange={e=>setLanguage(e.target.value as Language)}>{languages.map(value=><option value={value} key={value}>{t('language.'+value)}</option>)}</select></label>;}
