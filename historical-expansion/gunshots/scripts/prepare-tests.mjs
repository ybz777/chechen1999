import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire('C:/Users/aaron/OneDrive/Desktop/1999-1/package.json'),ts=require('typescript'),root=path.resolve(import.meta.dirname,'..');
await fs.mkdir(path.join(root,'build-test'),{recursive:true});
for(const file of await fs.readdir('C:/Users/aaron/OneDrive/Desktop/1999-1/build-test'))if(file.endsWith('.mjs'))await fs.copyFile('C:/Users/aaron/OneDrive/Desktop/1999-1/build-test/'+file,path.join(root,'build-test',file));
for(const file of ['engine','combatAudio']){
 const source=await fs.readFile(path.join(root,'game',file+'.ts'),'utf8');
 let compiled=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
 compiled=compiled.replace(/import (\w+) from ['"]\.\/([^'"]+\.json)['"];?/g,(_,binding,json)=>'const '+binding+'='+require('node:fs').readFileSync(path.join(root,'game',json),'utf8')+';').replace(/from '\.\/([^']+)'/g,"from './$1.mjs'");
 await fs.writeFile(path.join(root,'build-test',file+'.mjs'),compiled);
}
