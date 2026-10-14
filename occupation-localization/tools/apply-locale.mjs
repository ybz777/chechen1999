import fs from 'node:fs';
import path from 'node:path';
import ts from 'file:///C:/Users/aaron/OneDrive/Desktop/1999-1/node_modules/typescript/lib/typescript.js';
const stage=path.resolve('occupation-localization'),game=path.join(stage,'game');
const replacements=JSON.parse(fs.readFileSync(path.join(stage,'source-replacements.json'),'utf8'));
const apply=(source,edits)=>{for(const e of edits.sort((a,b)=>b.start-a.start||b.end-a.end))source=source.slice(0,e.start)+e.text+source.slice(e.end);return source;};
for(const [file,edits] of Object.entries(replacements)){
 if(process.argv.length>2&&!process.argv.slice(2).includes(file))continue;
 let source=fs.readFileSync(path.join(stage,'source-originals',file),'utf8');
 source=apply(source,edits);
 if(edits.length)source="import {english,literal} from './messages';\n"+source;
 if(file.endsWith('.tsx')){
  const tree=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX),inserts=[];
  function visit(n){
   if(ts.isJsxExpression(n)&&n.expression){const parent=n.parent;if(ts.isJsxElement(parent)||ts.isJsxFragment(parent)||ts.isJsxAttribute(parent)&&['title','alt','placeholder','aria-label'].includes(parent.name.text)){inserts.push({start:n.expression.getStart(tree),end:n.expression.getStart(tree),text:'view('},{start:n.expression.end,end:n.expression.end,text:')'});}}
   if(ts.isJsxElement(n)&&n.openingElement.tagName.getText(tree)==='option'&&!n.openingElement.attributes.properties.some(a=>a.name?.text==='value')){
    const child=n.children.find(c=>ts.isJsxExpression(c)&&c.expression||ts.isJsxText(c)&&c.text.trim());
    if(child){let value=ts.isJsxExpression(child)?child.expression.getText(tree):JSON.stringify(child.text.trim());if(value.startsWith('t('))value=value.replace(/^t\(/,'english(');inserts.push({start:n.openingElement.attributes.end,end:n.openingElement.attributes.end,text:' value={'+value+'}'});}
   }
   ts.forEachChild(n,visit);
  }
  visit(tree);source=apply(source,inserts).replace(/\bt\("phrase\./g,'tr("phrase.');source="import {t as tr,view,text,useI18n,LanguageProvider,LanguageSelector} from './I18n';\n"+source;
 }
 fs.writeFileSync(path.join(game,file),source);
}
console.log('Applied stable message keys and explicit text views to '+Object.keys(replacements).length+' source files.');
