import fs from 'node:fs';
import path from 'node:path';
import ts from 'file:///C:/Users/aaron/OneDrive/Desktop/1999-1/node_modules/typescript/lib/typescript.js';
const root=path.resolve('occupation-localization'),active='C:/Users/aaron/OneDrive/Desktop/1999-1';
const config=ts.readConfigFile(active+'/tsconfig.json',ts.sys.readFile).config;
const parsed=ts.parseJsonConfigFileContent(config,ts.sys,root);
const options={...parsed.options,typeRoots:[active+'/node_modules/@types']};
const host=ts.createCompilerHost(options);
host.resolveModuleNames=(names,containing)=>names.map(name=>ts.resolveModuleName(name,name.startsWith('.')?containing:active+'/game/'+path.basename(containing),options,host).resolvedModule);
const program=ts.createProgram(parsed.fileNames,options,host);
const diagnostics=ts.getPreEmitDiagnostics(program);
for(const d of diagnostics){const pos=d.file?.getLineAndCharacterOfPosition(d.start||0);console.log((d.file?path.basename(d.file.fileName)+':'+(pos.line+1)+':'+(pos.character+1):'')+' TS'+d.code+' '+ts.flattenDiagnosticMessageText(d.messageText,' '));}
console.log('Staged diagnostics: '+diagnostics.length);process.exitCode=diagnostics.length?1:0;
