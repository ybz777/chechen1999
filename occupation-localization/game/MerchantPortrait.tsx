import {t as tr,view,money,userText,text,useI18n,LanguageProvider,LanguageSelector} from './I18n';
import {english,literal} from './messages';
import {useState} from 'react';
import type {Trader} from './economy';
export function MerchantPortrait({trader,className=''}:{trader:Trader;className?:string}){const [failed,setFailed]=useState('');return failed===trader.portrait?<span className={english("phrase.e4776a521de45d",{p0:className})} role="img" aria-label={view(english("phrase.1b15b4228caa5f",{p0:trader.name}))}><span aria-hidden="true"/><small>{view(tr("phrase.7d59da7caf8ce3"))}</small></span>:<img className={english("phrase.3566b28e4ec684",{p0:className})} src={trader.portrait} alt={view(english("phrase.1506d8ce0b7f3e",{p0:trader.name}))} loading="lazy" onError={()=>setFailed(trader.portrait)}/>;}
