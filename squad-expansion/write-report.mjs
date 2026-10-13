import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const stage=path.dirname(fileURLToPath(import.meta.url)),target='C:/Users/aaron/OneDrive/Desktop/1999-1',dir=target+'/docs/squad-expansion';
async function files(root){const result=[];for(const d of await fs.readdir(root,{withFileTypes:true})){const p=path.join(root,d.name);if(d.isDirectory())result.push(...await files(p));else result.push(p);}return result;}
const previous=(await files(dir+'/before')).map(p=>path.relative(dir+'/before',p).replaceAll('\\','/'));
const added=['game/currency.ts','game/personnel.ts','game/squad.ts','game/retaliation.ts','game/SquadPanel.tsx','game/PersonnelEncounter.tsx','scripts/squad-expansion.test.mjs','public/art/item-rubles.png','docs/SQUAD-EXPANSION-REPORT.md'];
for(const name of ['README.md','docs/BUILD-REPORT.md']){const old=await fs.readFile(target+'/'+name,'utf8'),backup=dir+'/before/'+name;await fs.mkdir(path.dirname(backup),{recursive:true});await fs.writeFile(backup,old,{flag:'wx'}).catch(e=>{if(e.code!=='EEXIST')throw e;});const note='\n\n## Squad, missions and god mode update\n\nThe latest implementation is documented in [SQUAD-EXPANSION-REPORT.md](docs/SQUAD-EXPANSION-REPORT.md). The game now supports recruitment, eight faction mission types with 5–10 temporary soldiers when assigned, persistent armed-faction pursuit, headcount-based equipment, a quantified ruble wallet, a dedicated people-management Squad tab, a header Debug toggle, 10× time speed, larger Inventory artwork and portrait-only avatar cards. **697 tests pass**, TypeScript and production build pass, and content validation reports no errors or warnings.\n';let next=old.split('\n\n## Squad, missions and god mode update')[0];if(name==='README.md')next=next.replace(/390/g,'697');next+=name==='README.md'?note:note.replace('(docs/SQUAD-EXPANSION-REPORT.md)','(SQUAD-EXPANSION-REPORT.md)');await fs.writeFile(target+'/'+name,next);}
await fs.mkdir(target+'/docs/qa',{recursive:true});for(const name of await fs.readdir(stage+'/qa'))await fs.copyFile(stage+'/qa/'+name,target+'/docs/qa/squad-'+name);
await fs.mkdir(dir+'/fixtures',{recursive:true});for(const name of await fs.readdir(stage+'/fixtures'))await fs.copyFile(stage+'/fixtures/'+name,dir+'/fixtures/'+name);
const report=`# Squad, military encounters and gameplay update

Implemented together in the existing application at ${target}. This is an in-place expansion of the existing party, inventory, combat, target manifests, faction reputation, NPC memory, merchant ledgers, narrative popup styling and campaign saves. It supersedes the old Squad/Inventory duplication, extra post-combat loot button, fixed small military loot bundles and debug wallet reset.

## Interface and clock

Trading shows player cash beside Your available inventory and seller cash/trust beside Trader inventory. Opening hours and quantity remain in a compact utility row. Normal asking prices, selling values, trust, stock and transaction identities remain authoritative.

Squad contains NPC cards: identity, health, injuries, morale, hunger, hydration, energy, six skills, affiliation, temporary status and a compact equipment summary. Manage sets combat support, scout or medic responsibilities and provides ration, bandage and short-rest actions. Scouts assist position preparation and escape; medics use actual group dressings in combat. Dismiss returns remaining group equipment to Inventory; temporary issued equipment returns to its faction. The main survivor and the large item grid are absent from Squad. Mobile shows teammates first.

Inventory retains one item-management view with equipment left and supplies right, including on mobile. Artwork is substantially larger (118 px high in desktop supply cards and 100 px on mobile), with the previous text sizing. Issued supplies carried by temporary soldiers appear in that same view, while their real mass stays with their carrier. Pointer capture, real drag/drop, swapping, condition, loaded rounds, partial transfers and storage remain in use.

All 20 avatar cards contain only portraits. Their text content is empty; selectable borders and pressed state remain. Accessible controls use portrait numbers. Selection and scrolling were verified at 1440 × 1000 and 390 × 844.

Review equipment and continue now opens completed loot immediately. There is no Approach and Collect Loot button. Unclaimed supplies can be revisited from the regular Ambush panel or saved-loot controls. Waiting still requires explicit continuation. Speeds 1×, 3×, 5× and 10× use the same bounded scheduler, exact decision timestamps, milestone and physiology updates, trader hours and activity remainder.

## Recruitment and missions

The personal group has seven companion slots plus the player; up to ten assigned soldiers use separate temporary slots in the same party. Existing named willing travelers remain eligible, selected city encounters gain recruitment conversations, and federal, Ichkerian and local personnel can be approached in ambushes, existing city/road events and contacts. Ordinary civilians and contacts are not all recruitable.

Persuasion, social skill, faction standing, defeat/surrender, wages, food and current personal group size affect recruitment. Named travelers can negotiate wages; free/protection and food offers are available. Surrendered personnel have a free recruitment attempt. Refusal leaves surrendered survivors alive and available for release or loot. Some hostile military refusals enter the existing combat resolver. Debug guarantees applicable recruitment and negotiation checks. Recruiting former armed personnel updates their former faction standing and route knowledge, including the named deserter. Named contacts cannot be repeatedly dismissed and recruited to mint copies of their starting kit.

Every armed encounter has one flat equipment manifest. Each enemy references its own gear UIDs. Recruiting transfers those actual objects to the teammate and the common supplies view, removing them from remaining loot and the encounter snapshot. Their private cash stays with that recruit and is deducted from the target's lootable cash. Recruiting and then attacking the remaining group cannot award the same money or equipment twice.

Eight mission types use consecutive narrative popups: reconnaissance, escort, commander elimination, ambush, attack assistance, convoy interception, hostile-group elimination and attack support. Accepted missions retain the original contact city/site, an objective city/site, status, reward and assigned soldier identities. Combat objectives invoke existing combat; reconnaissance/escort use a check with a possible hostile interruption. Successful objectives require return to the saved contact and Complete Mission. Reporting pays once, improves standing and returns temporary soldiers. Captured equipment remains yours. Abandonment also returns issued soldiers and equipment.

Assigned sections contain 5–10 actual party members with individual identities, varied skills, distinct existing portrait assets, loaded weapons, ammunition, armor, helmets, uniforms and supplies. They participate through the current companion firing system. Issued stacks carry mission and owner tags; swaps, storage moves and split ammunition retain those tags. Reporting, abandonment or an individual temporary dismissal removes the corresponding issued gear from all owned containers, while preserving unrelated and captured equipment. Save validation rejects orphaned soldiers, competing missions and duplicated conversation equipment.

## Loot and quantified money

All 60 target definitions are covered by the same loot audit, including 53 definitions eligible for normal spawning. Existing historical exclusions and 400 authored cargo variants remain. Armed personal gear is generated from the actual drawn headcount: one primary weapon per person, with common rifles predominant, specialist and marksman variation, faction/date restrictions, matching ammunition and spare magazines, occasional sidearms, armor, uniforms, footwear, food, water, medicine, tools, documents and varied cash. Narrative clues influence crew, medic, specialist and bedroll/ration equipment. Vehicle cargo remains separate from personal gear; mounted armament is not made portable.

Surrender and elimination expose the same existing manifest, rather than rerolling belongings after the result. Quantities, condition, loaded rounds and ownership survive collection. Personal cash varies, with section leaders having a larger possible range; not every person carries money.

Rubles is a stackable Currency catalog item. Its carried quantity is the exact dashboard wallet balance, not a second balance. Cash loot credits that wallet once. Depositing rubles into storage reduces spendable cash, retrieval restores it, and owned totals remain conserved. Trading and rewards synchronize the same stack; zero balances have no empty stack. Currency is excluded from ordinary seller stock, selling and barter offers. Forged wallet mismatches are rejected. Money has zero gameplay carrying burden, matching the previous cash counter.

## Retaliation and Debug Mode

Existing faction standing remains the reputation authority. Armed casualty records add persistent kill counts and an idempotent per-encounter ledger: a first kill does not start hunting, two casualties bring warnings, five start searches/interception risk, and twelve permit high escalation including base pursuit. Repeated processing cannot count the same death twice. Civilian violence does not enter an armed faction's ledger. Hostile traffic weight increases gradually.

Pursuit uses probabilistic scheduler arrivals and an eight-hour cooldown, not automatic danger on every trip. Event types include armed ambush, attempted shooting, assassination attempt, road interception, base attack and explosive attack in city, road and base contexts. Some provide an escape chance; failed escape or forced contact invokes normal combat. Blasts can injure or kill a normal survivor. God mode survives, permits combat testing and guarantees escape. Pursuit does not inject unrelated city events into an exclusive ambush watch.

The music-adjacent Debug ON/OFF button works after startup and during decisions or combat without resetting the campaign. God mode bypasses carried/storage capacity, guarantees applicable action probabilities, prevents lethal/resource outcomes and protects companions. Explicit debug elimination remains available; ordinary combat controls now work instead of every debug click automatically ending combat. Loot variation, historical dates, finite stock, object identities and transaction de-duplication remain. Initial/first debug activation retains the existing financial grant; valid debug trades can receive shortfall assistance. Ordinary transactions still change both balances. Switching off keeps current items and balances and restores normal capacity, chance and death rules; debug history remains marked.

## Assets

The built-in image generation tool regenerated standalone GSh-18 and MP-443 Grach catalog photography and created the Rubles still life. Each is a distinct full-resolution PNG on dark aged military cloth, with no UI, hands, labels or watermark. Original pistol images are backed up. Existing 2003 acquisition gates were preserved. These are fictional item illustrations, not archival photographs or certified technical references.

- public/art/item-gsh18.png
- public/art/item-mp443.png
- public/art/item-rubles.png

Exact prompts are saved in squad-expansion/image-prompts.json and asset metadata/checksums are updated.

## Verification

**697 tests pass, zero failures.** This retains the previous 390 tests with wallet/explicitly changed expectations updated and adds 307 cases. Coverage includes 240 target/chapter manifest checks, all target attack/elimination definitions, all eight mission lifecycles, all three armed factions, refusal/release, temporary gear in storage and split ammunition, recruited cash conservation, normal/debug trading, all clock speeds, actual pursuit transitions, normal escape success/failure/death, debug survival, save roundtrips and malformed-state rejection. The original tests and source are retained in squad-expansion/before.

The additional loot audit generates **2,880 manifests** (60 definitions × four chapters × twelve seeds), checking exact armed primary-weapon counts, date eligibility and unique identities. Per-target quantity, variety and cash ranges are saved in squad-expansion/loot-audit.json.

TypeScript, production build and content validation pass. Validation reports **153 catalog items, 455 unique illustrations, 16 licensed recordings, zero errors and zero warnings**. Static world JSON is a separate build chunk; the main application chunk stays below the build warning threshold.

Actual production-browser verification used seven disposable saves through the normal import UI on a separate localhost origin. It covered:

- Portrait selection on desktop/mobile: no visible card text, all images loaded, highlight changes and no page-width overflow.
- Real pointer dragging: PM to sidearm, APS swap, APS back to Inventory. Load stayed 10.17 kg; condition and 4/3 loaded rounds stayed intact. Mobile PM transfer to Seda changed her load 4.40 → 5.17 kg and player load 10.17 → 9.40 kg.
- NPC assignment/rations and dismissal: consumables decrease once, Squad has no item grid, and remaining gear returns without deleting other objects.
- An overloaded purchase failed in normal mode and succeeded after the header toggle: player ₽100000 → ₽99971 and seller ₽1800 → ₽1829. Work-crew help raised trust to one and the Rubles row matched ₽99991. Mobile trade had no horizontal overflow.
- A normal fight against three healthy federal opponents, using cover and firing, ended at 86 HP. Review opened 42 loot rows directly, including ₽299. Collection credited cash once, left excess saved and returned to Continue waiting with two hours unchanged.
- Surrender recruitment created a real armed companion and removed their specific gear from remaining loot.
- Mission assignment produced eight equipped soldiers. Ordering companions completed the objective through actual firing. Return travel survived two ordinary narrative interruptions; hand-in paid ₽1016 and removed the temporary squad while captured loot remained.
- Base pursuit opened forced combat; Debug escape succeeded, health stayed 100 and no escaped-enemy loot was created.
- Both regenerated pistol assets loaded fully in the catalog. Final mobile Squad shows eight distinct portraits with readable stats before the global survivor panel. Browser warning/error logs were empty.

Screenshots are in docs/qa/squad-*.png. Prepared-fixture testing isolates transitions; it is not a claim of sixty manually played full-health battles or a full long-term campaign balance study. The normal browser fight described above used healthy opponents. Original user demo/save storage on port 3000 was not used for these disposable campaigns.

Temporary verification tabs and the port-3002 preview are closed at completion. The existing port-3000 demo remains available.
`;
await fs.writeFile(target+'/docs/SQUAD-EXPANSION-REPORT.md',report);
const changed=[...new Set([...previous,...added,'README.md','docs/BUILD-REPORT.md'])].sort();await fs.writeFile(dir+'/changed-files.json',JSON.stringify(changed,null,2));
console.log('Saved report, '+changed.length+' changed-file records, QA screenshots and fixtures.');
