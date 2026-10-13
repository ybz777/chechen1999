import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
const base = path.resolve(process.argv[2] || path.dirname(new URL(import.meta.url).pathname.replace(/^\/(?:([A-Za-z]):)/,'$1:')));
const manifestPath = path.resolve(process.argv[3] || path.join(base, 'weapon-image-provenance.json'));
const rows = JSON.parse(await fs.readFile(manifestPath,'utf8')).weapons;
const ids = ['walther-p38','borz','ppsh41','tt33','nagant1895','sks','ots14','skorpion','cz75','pm63','kedr','klin','sr1','sr2','9a91'];
if (rows.length !== ids.length || new Set(rows.map(r=>r.id)).size !== ids.length) throw Error('Weapon count/identity mismatch');
for (const id of ids) {
 const r = rows.find(r=>r.id===id); if (!r) throw Error('Missing '+id);
 const file=path.resolve(base,r.file); if (!file.startsWith(base+path.sep)) throw Error('Asset outside project');
 const b = await fs.readFile(file); const hash=crypto.createHash('sha256').update(b).digest('hex');
 if (hash!==r.sha256 || b.length!==r.bytes || !b.length) throw Error('Integrity mismatch '+id);
 if (r.runtimePath!=='/art/'+path.basename(r.file)) throw Error('Runtime path mismatch '+id);
 if (!r.creator || !r.license || !r.modelReview || (r.mediaType==='photograph'&&!r.sourceUrl)) throw Error('Provenance incomplete '+id);
}
if(new Set(rows.map(r=>r.sha256)).size!==ids.length || new Set(rows.map(r=>r.runtimePath)).size!==ids.length) throw Error('Non-unique asset');
console.log(JSON.stringify({weapons:rows.length,uniqueHashes:ids.length,uniquePaths:ids.length,missingFiles:0,photos:rows.filter(r=>r.mediaType==='photograph').length,illustrations:rows.filter(r=>r.mediaType==='generated-illustration').length},null,2));
