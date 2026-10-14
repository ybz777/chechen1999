import fs from 'node:fs';import path from 'node:path';
import ts from 'file:///C:/Users/aaron/OneDrive/Desktop/1999-1/node_modules/typescript/lib/typescript.js';
const root=path.resolve('occupation-localization'),game=path.join(root,'game'),out=path.join(root,'build-test');
fs.mkdirSync(out,{recursive:true});
for(const name of fs.readdirSync(game).filter(f=>f.endsWith('.ts'))){const source=fs.readFileSync(path.join(game,name),'utf8');const compiled=ts.transpileModule(source,{reportDiagnostics:true,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}});if(compiled.diagnostics?.some(d=>d.category===ts.DiagnosticCategory.Error))throw new Error(name+' syntax errors');const output=compiled.outputText.replace(/import (\w+) from ['"]\.\/([^'"]+\.json)['"];?/g,(_,binding,file)=>'const '+binding+'='+fs.readFileSync(path.join(game,file),'utf8').replace(/^\uFEFF/,'')+';').replace(/from ['"]\.\/([\w-]+)['"]/g,"from './$1.mjs'");fs.writeFileSync(path.join(out,name.replace(/\.ts$/,'.mjs')),output);}
console.log('Prepared staged pure modules.');
