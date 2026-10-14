import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {pathToFileURL} from 'node:url';
import ts from 'file:///C:/Users/aaron/OneDrive/Desktop/1999-1/node_modules/typescript/lib/typescript.js';

const stage=path.resolve('occupation-localization');
const active='C:/Users/aaron/OneDrive/Desktop/1999-1';
const game=path.join(stage,'game');
const locales=path.join(game,'locales');
fs.mkdirSync(locales,{recursive:true});
fs.mkdirSync(path.join(stage,'catalog-build'),{recursive:true});
const english={},schema={},replacements={},catalogBindings={};
const hash=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,14);
function phrase(text,context,original=text){
 const key='phrase.'+hash(text);
 if(!(key in english))english[key]=text;
 (schema[key] ||= {english:original,template:text,contexts:[]}).contexts.push(context);
 return key;
}
function semantic(key,text,context){
 if(typeof text!=='string'||!text.trim())return;
 const ref=phrase(text,context);
 english[key]={ref};
 catalogBindings[key]=text;
}
const sourceNames=fs.readdirSync(game).filter(f=>/\.tsx?$/.test(f));
const skip=new Set(['data.ts','characters.ts','events.ts','traffic.ts']);
const natural=s=>s.trim()&&!/^(?:https?:|\/art\/|\/audio\/|\.\/|#[0-9a-f]+$)/i.test(s)&&(/[A-Za-z]{2,}[\s.,!?;:]/.test(s)||/^[A-Z][a-z]+(?:[A-Z][a-z]+)*$/.test(s)||/₽/.test(s));
function isUiAttribute(n){return ts.isJsxAttribute(n)&&['title','alt','placeholder','aria-label'].includes(n.name.text);}
function jsxContext(n){
 for(let p=n.parent;p;p=p.parent){
  if(ts.isJsxAttribute(p))return isUiAttribute(p);
  if(ts.isCallExpression(p)||ts.isArrowFunction(p)||ts.isFunctionExpression(p))return false;
  if(ts.isJsxExpression(p)&&p.parent&&(ts.isJsxElement(p.parent)||ts.isJsxFragment(p.parent)))return true;
 }
 return false;
}
function stringParts(n){
 if(ts.isStringLiteral(n)||ts.isNoSubstitutionTemplateLiteral(n))return {parts:[n.text],args:[]};
 if(ts.isTemplateExpression(n)){const parts=[n.head.text],args=[];for(const x of n.templateSpans){args.push(x.expression);parts.push(x.literal.text);}return {parts,args};}
 if(ts.isBinaryExpression(n)&&n.operatorToken.kind===ts.SyntaxKind.PlusToken){
  const left=stringParts(n.left),right=stringParts(n.right);
  if(left&&right)return {parts:[...left.parts.slice(0,-1),left.parts.at(-1)+right.parts[0],...right.parts.slice(1)],args:[...left.args,...right.args]};
  if(left)return {parts:[...left.parts,''],args:[...left.args,n.right]};
  if(right)return {parts:['',...right.parts],args:[n.left,...right.args]};
 }
 return null;
}
function owner(n){let p=n;while(p.parent&&!ts.isSourceFile(p.parent))p=p.parent;return p.name?.text||ts.SyntaxKind[p.kind];}
for(const file of sourceNames){
 if(skip.has(file))continue;
 const source=fs.readFileSync(path.join(game,file),'utf8');
 const tree=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,file.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);
 const edits=[];
 function visit(n){
  if(ts.isJsxText(n)){const text=n.text.replace(/\s+/g,' ').trim();if(text&&/[A-Za-z]/.test(text)){const key=phrase(text,file+':JSX');const lead=/^[ \t]/.test(n.text)?"{' '}":'',tail=/[ \t]$/.test(n.text)?"{' '}":'';edits.push({start:n.pos,end:n.end,text:lead+'{t('+JSON.stringify(key)+')}'+tail});}return;}
  if(ts.isStringLiteral(n)||ts.isNoSubstitutionTemplateLiteral(n)||ts.isTemplateExpression(n)||ts.isBinaryExpression(n)){
   const parts=stringParts(n);
   if(parts&&natural(parts.parts.join(' '))){
    // Source-code names, imports, type literals and program identifiers remain untouched.
    if(ts.isImportDeclaration(n.parent)||ts.isLiteralTypeNode(n.parent)||ts.isPropertyAssignment(n.parent)&&n.parent.name===n||ts.isPropertySignature(n.parent)||ts.isMethodSignature(n.parent))return;
    if(ts.isJsxAttribute(n.parent)&&!isUiAttribute(n.parent))return;
    const parentParts=stringParts(n.parent);
    if(parentParts&&natural(parentParts.parts.join(' ')))return;
    const attributes=parts.parts.map((p,i)=>p+(i<parts.args.length?'{p'+i+'}':'')).join('');
    const key=phrase(attributes,file+':'+owner(n));
    const args=parts.args.map((a,i)=>{const code=a.getText(tree);return 'p'+i+':'+(/(?:\bprofile\.(?:name|identity)|\bp\.name\b|\bperson\.name\b|\.profile\.(?:name|identity))/.test(code)?'literal('+code+')':code);}).join(',');
    const call='english('+JSON.stringify(key)+(args?',{'+args+'}':'')+')';
    const replacement=ts.isStringLiteral(n)&&ts.isJsxAttribute(n.parent)?'{'+call+'}':call;
    edits.push({start:n.getStart(tree),end:n.end,text:replacement});return;
   }
  }
  ts.forEachChild(n,visit);
 }
 visit(tree);
 replacements[file]=edits;
 fs.mkdirSync(path.join(stage,'source-originals'),{recursive:true});
 fs.writeFileSync(path.join(stage,'source-originals',file),source);
}

// Compile only the staged occupation definitions for catalog extraction. Runtime
// mechanics still use canonical English data; locale files are a separate view.
let chars=ts.transpileModule(fs.readFileSync(path.join(game,'characters.ts'),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
chars=chars.replace(/import (\w+) from ['"]\.\/([^'"]+\.json)['"];?/g,(_,binding,file)=>'const '+binding+'='+fs.readFileSync(path.join(game,file),'utf8')+';').replace(/from '\.\/data'/g,'from '+JSON.stringify(pathToFileURL(active+'/build-test/data.mjs').href));
fs.writeFileSync(path.join(stage,'catalog-build/characters.mjs'),chars);
const data=await import(pathToFileURL(active+'/build-test/data.mjs').href);
const charsData=await import(pathToFileURL(path.join(stage,'catalog-build/characters.mjs')).href+'?v='+Date.now());
const eventData=await import(pathToFileURL(active+'/build-test/events.mjs').href);
const economy=await import(pathToFileURL(active+'/build-test/economy.mjs').href);
const ambush=await import(pathToFileURL(active+'/build-test/ambush.mjs').href);
const traffic=await import(pathToFileURL(active+'/build-test/traffic.mjs').href);
const fieldNames=new Set(['name','title','description','narrative','label','text','note','story','advantage','disadvantage','familiarity','role','material','construction','impactProtection','communications','protectionNote','availabilityNote','mechanism','reloadStyle','cartridge','recordingKind','adaptation','credit','attribution']);
function record(domain,id,value,trail=''){
 if(!value||typeof value!=='object')return;
 for(const [field,v] of Object.entries(value)){
  const key=domain+'.'+id+(trail?'.'+trail:'')+'.'+field;
  if(typeof v==='string'&&fieldNames.has(field))semantic(key,v,domain+':'+id+':'+field);
  if(domain==='location'&&field==='sites'&&Array.isArray(v))v.forEach((site,i)=>semantic('site.'+id+'.'+i,site,'location:'+id));
  if(domain==='event'&&field==='choices')v.forEach((c,i)=>record(domain,id,c,(trail?trail+'.':'')+'choices.'+i));
  if(domain==='event'&&field==='stages')v.forEach(s=>record(domain,id,s,'stages.'+s.id));
 }
}
for(const [domain,rows] of Object.entries({item:data.items,location:data.locations,npc:data.npcs,background:charsData.backgrounds,origin:charsData.origins,survival:charsData.survivalOptions,circumstance:charsData.circumstances,avatar:charsData.playerPortraits,merchant:[...economy.traders,...economy.roamingTraders],event:[...eventData.events,...eventData.archivedEvents],traffic:traffic.traffic,position:ambush.ambushPositions}))for(const row of rows)record(domain,row.id,row);
for(const [id,row] of Object.entries(data.factions))record('faction',id,row);
for(const [target,rows] of Object.entries(ambush.lootVariants))for(const row of rows)record('lootVariant',row.id,row);
for(const file of ['audio-manifest.json','gunshot-manifest.json','vehicle-audio-manifest.json','combat-effects-manifest.json'])for(const row of JSON.parse(fs.readFileSync(path.join(game,file),'utf8')))record('audio',row.id,row);
const terms=new Set([...data.items.map(i=>i.category),...data.slots,...charsData.skillNames,...economy.traders.map(t=>t.specialty),'static','roaming','hidden','civilian','federal','ichkeria','local','head','torso','limbs','Clear','Rain','Wind','Fog','Cold wind','Snow','Overcast','urban','village','plain','forest','mountain','camp','road','primary','sidearm','precision','rifle','smg','shotgun','machine-gun','heavy-machine-gun','rocket','mortar','guided','grenade-launcher','automatic-grenade','survival','combat','social','medical','scouting','negotiation','support','scout','medic','player','parked','driving','abandoned','stolen','destroyed','travel','search','wait','rest','idle','service','paused','travelling','interrupted','stranded']);
for(const term of terms)semantic('term.'+term,term,'canonical displayed enum');
const ui={
 'language.label':'Interface language','language.en':'English','language.zh-CN':'简体中文','language.de':'Deutsch','language.ru':'Русский',
 'language.changed':'Interface language changed.','game.title':'STRANDED: CHECHNYA 1999',
 'party.count':{one:'{count} traveler',other:'{count} travelers'},
 'rounds.count':{one:'{count} round',other:'{count} rounds'},
 'items.count':{one:'{count} item',other:'{count} items'}
};
for(const [key,value] of Object.entries(ui)){if(typeof value==='string')semantic(key,value,'locale controls');else english[key]=value;}
fs.writeFileSync(path.join(locales,'en.json'),JSON.stringify(english,null,2));
fs.writeFileSync(path.join(game,'locale-schema.json'),JSON.stringify(schema,null,2));
fs.writeFileSync(path.join(game,'content-bindings.json'),JSON.stringify(catalogBindings,null,2));
fs.writeFileSync(path.join(stage,'source-replacements.json'),JSON.stringify(replacements,null,2));
const stats={keys:Object.keys(english).length,phrases:Object.values(english).filter(v=>typeof v==='string').length,englishWords:Object.values(english).filter(v=>typeof v==='string').join(' ').split(/\s+/).length,files:Object.keys(replacements).length,replacements:Object.values(replacements).reduce((n,a)=>n+a.length,0)};
fs.writeFileSync(path.join(stage,'docs/locale-extraction.json'),JSON.stringify(stats,null,2));
console.log(stats);
