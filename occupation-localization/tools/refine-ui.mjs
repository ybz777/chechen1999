import fs from 'node:fs';import path from 'node:path';
import ts from 'file:///C:/Users/aaron/OneDrive/Desktop/1999-1/node_modules/typescript/lib/typescript.js';
const root=path.resolve('occupation-localization'),game=root+'/game',en=JSON.parse(fs.readFileSync(game+'/locales/en.json','utf8'));
for(const file of fs.readdirSync(game).filter(f=>f.endsWith('.tsx')&&f!=='I18n.tsx')){
 let source=fs.readFileSync(game+'/'+file,'utf8'),tree=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX),edits=[];
 function visit(n){
  if(ts.isJsxElement(n)||ts.isJsxFragment(n))for(let i=1;i<n.children.length;i++){
   const prev=n.children[i-1],child=n.children[i];if(!ts.isJsxExpression(child)||!child.expression)continue;
   const expr=child.expression.getText(tree);if(!expr.startsWith('view('))continue;
   let currency=false;
   if(ts.isJsxText(prev)&&/₽\s*$/.test(prev.text)){currency=true;edits.push({start:prev.pos,end:prev.end,text:prev.text.replace(/₽\s*$/,'')});}
   else if(ts.isJsxExpression(prev)&&prev.expression){const code=prev.expression.getText(tree),key=/^view\(tr\("([^"]+)"\)\)$/.exec(code)?.[1];if(key&&typeof en[key]==='string'&&/₽\s*$/.test(en[key])){currency=true;edits.push({start:prev.expression.getStart(tree),end:prev.expression.end,text:code.replace('tr("'+key+'")','tr("'+key+'").replace(/₽\\s*$/,\'\')')});}}
   if(currency&&!expr.includes('debug?'))edits.push({start:child.expression.getStart(tree),end:child.expression.end,text:'money('+expr.slice(5,-1)+')'});
  }
  ts.forEachChild(n,visit);
 }
 visit(tree);for(const e of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,e.start)+e.text+source.slice(e.end);
 if(!source.includes('view,money,userText,'))source=source.replace('import {t as tr,view,','import {t as tr,view,money,userText,');
 source=source.replace(/money,userText,money,userText,/g,'money,userText,');
 source=source.replace(/view\(((?:state\.)?profile\.(?:name|identity)|p\.name|person\.name|state\.profile\.(?:name|identity)|p\.identity)\)/g,'userText($1)');
 // Search the same translated content that is displayed, while IDs/calibers
 // remain valid English-independent search terms.
 source=source.replace(/(english\("phrase\.[^"\n]+",\{[^\n;]*?\}\))\.toLowerCase\(\)\.includes\(query\.toLowerCase\(\)\)/g,'text($1).toLowerCase().includes(query.toLowerCase())');
 fs.writeFileSync(game+'/'+file,source);
}
console.log('Refined locale currency, translated search and raw player identity.');
