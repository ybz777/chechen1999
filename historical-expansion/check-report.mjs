import fs from 'node:fs';
import ts from 'file:///C:/Users/aaron/OneDrive/Desktop/1999-1/node_modules/typescript/lib/typescript.js';
const source=fs.readFileSync('write-report.mjs','utf8');
const parsed=ts.createSourceFile('report.mjs',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
for(const d of parsed.parseDiagnostics.slice(0,8)) console.log(JSON.stringify({message:ts.flattenDiagnosticMessageText(d.messageText,' '),start:d.start,text:source.slice(d.start-80,d.start+100)}));
