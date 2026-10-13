# Integrated game build report

Project: `C:\Users\aaron\OneDrive\Desktop\1999-1`  
Verified: 12 October 2026

## Result

The existing React/TypeScript/Vite game now has an integrated character-creation, satellite-map, routed-travel, exploration, contextual-event, trade, survival, companion, base, combat/loot and campaign-save loop. Working original artwork and prior systems were retained. The inactive predecessor source was preserved; it is not an application dependency.

The active launch catalog contains **65 distinct events, 103 items, 20 locations and 15 persistent NPCs**. All 65 event main images are distinct. The manifest contains **260 distinct active illustration hashes**, with **37 additional event illustrations archived** for old-save compatibility. Twenty local audio files cover four original scores, seven ambient layers, eight effects and one credited historical recording.

## Main fixes and completed integrations

- Added a five-step creator with four backgrounds, identity, six functional skills, optional companions/kit and a complete starting summary. Backgrounds have distinct story routes and initial clothing/resources.
- Replaced the schematic primary map with NASA satellite tiles, geographic markers, route overlays and explicitly approximate faction/checkpoint areas. Added optional MapTiler environment configuration, loading/errors and attribution.
- Added automatic final-destination routing, intermediate progress, weather/load/fuel/condition effects, temporary closures and parked-vehicle persistence. Corrected weather-related forecast drift so journeys do not finish before reaching the final stop.
- Added one clock/reducer for exploration, scouting, waits, travel, rest, treatment, repairs and construction. Pause/speeds/bulk advancement share interruption rules. Fixed activity replacement, decision remainders, bulk remainder loss and provision use during paused journeys.
- Curated the initial event pool to 65; added explicit context/activity metadata, once-only story encounters and cooldowns. Archived rather than discarded older rows/images.
- Added twelve traffic identities, time-consuming scouting, dynamic arrivals and dedicated target popups. Vulnerable civilian groups offer aid/passage encounters. Added range/close approaches, ammunition/reliability/condition, coverage-based armor, escort fire and automatic companion support.
- Restricted ambush loot to verified complete elimination. Loot is deterministic and bound to its encounter and location. Corrected later unrelated combat rerolling, remote collection, partial-claim duplication and capacity handling. Existing shared items remain separate from unclaimed battlefield supplies.
- Expanded civilian clothing and regional/period food, added illustrated magazines and conserved loose/loaded ammunition. Added an explicit per-item historical/acquisition/confidence registry and reviewed every expansion illustration.
- Removed player crafting/boiling/repair handlers. Professional repairs and treatment use paid interruptible services. Temporary/permanent storage, medical facilities, watch posts, warehouses, warnings, damage, evacuation, structural loss and rebuilding have persistent effects.
- Added separate backpack/shared/base/cargo ownership, individual seller stocks, a roaming parts route, hidden specialist discovery, trust/favors and rare-stock access.
- Added background stories, actionable side leads, multiple endings and journal search/status/people/intelligence/history views. Journal display does not trigger gameplay rewards.
- Added campaign IDs, independent autosaves, separate normal/debug slots, permanent companion loss, campaign-scoped death deletion and death ledgers/tombstones. Earlier exported files cannot restore the same ended campaign. Debug remains visibly and permanently marked.
- Added contextual original ambience/effects and decision ducking, plus the public-domain Chaliapin archive recording with source, credit and SHA-256.

## Automated verification

| Check | Result |
|---|---|
| `npm.cmd test` | **83 passed, 0 failed** |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd run build` | Passed; final production assets generated |
| `npm.cmd run validate` | Passed; no missing assets, duplicate dedicated-image bytes or content/audio errors |
| Separate lint command | Not configured in this repository |

The regressions cover context/cooldowns/choice effects, pause and bulk interruption, activity/save remainders, final-destination routing and closures, inventory identity/mass/capacity, transactions, caliber/magazine capacity, deterministic and partial loot claims, no loot with surviving targets/retreat/death, exact encounter/location binding, campaign death isolation/tombstones, debug separation, companion death, services, base evacuation/relocation, vehicles and story branches.

Raw results: `docs/test-results.txt`. Content/asset/audio report: `docs/CHECHNYA-VALIDATION.json`. The production build and test transpilation artifacts were regenerated from the active source.

## Browser verification

Gameplay checks used an isolated origin at port 3001; provider-configuration checks used port 3002. They did not share browser campaign storage with the user's port-3000 game.

Observed working interactions:

1. All five creator steps; editable name and skill values; background/companion summary and corresponding starting state.
2. Real satellite tiles, attributed provider, geographic markers and automatic Shali → Urus-Martan → Achkhoy-Martan → Samashki → Sleptsovsk → Nazran routing.
3. Multiple bulk-time travel interruptions, explicit event decisions, preserved paused remainders, provision use and arrival at Nazran.
4. A food purchase changed stock/currency; permanent-base construction, recovery and clinic exploration changed state. A clinic-context encounter appeared at the medical site.
5. Scouting consumed an hour and narrowed uncertain estimates. A three-hour wait stopped at the selected commercial arrival. Its popup showed target information rather than a generic exploration story.
6. In a **marked debug campaign**, combat began with active targets and no loot. Victory used the completion/review stage; only then were six committed cargo/personal stacks claimable. Collected shared supplies persisted across reload without duplicate rewards. Normal combat damage, range, ammo and retreat are covered by automated tests; this UI victory used the requested guaranteed-win debug mode.
7. Saving/loading a normal slot retained HP 88 and ₽900 after a separate debug save with HP 100/large funds. Independent campaign selection restored debug loot/activity state.
8. An ended isolated campaign showed absent slots, disabled Continue and a preserved final death chronicle. Controlled death isolation and tombstone behavior are verified by automated tests.
9. MapTiler without a key showed the explicit configuration error and no substituted map.

The final background webview intermittently rejected CDP screenshot/audio-control input. Final screenshot capture and interactive archive playback verification therefore remain incomplete; they are not reported as passing. Audio file headers/signals/provenance and source integration passed validation. Earlier actual satellite imagery was visually observed, and generated/retained catalog artwork was inspected through local contact sheets. This tool limitation is separate from an observed game error.

## Configuration, authenticity and remaining limits

- NASA GIBS is the tested default and requires no API key. Imagery is **2024-09-15, 250 m**, not 1999 photography or street-level surveying. Authenticated MapTiler high-resolution tiles remain untested until a user supplies a legitimate domain-restricted browser key/account. Its usage plan is the user's configuration choice; no paid service is required by default.
- Road links, closures, control areas, encounters and prices are gameplay reconstructions. Precise 1999 street networks and a historically verified changing territorial atlas are not implemented.
- Ballistics/armor tiers and availability are documented game models, not certified ballistic performance or exact unit-issue records. The exact 1999 ration format/package is unverified and labeled an approximation. Alyonka-inspired packaging is original artwork rather than copied archival packaging.
- Three illustrated spare-magazine families are implemented. Other weapons use a loaded-cartridge/belt abstraction; the game does not model every physical magazine/belt variant.
- Food shelf guidance is descriptive. Detailed spoilage and an economic supply-chain model are not implemented. There is currently one roaming seller route and one historical archive recording.
- Story routes and base defense are compact authored systems. They are not exhaustive faction campaigns or a physical tactical simulator.
- First-generation saves did not contain stable campaign IDs. They migrate as snapshots; unidentifiable legacy data is preserved instead of being guessed at and deleted. Version-2 campaign saves and exports use strict identity-scoped death rules.
- No required active production artwork is missing. The archive audio is documented as public domain by its source, credited separately, and not claimed to be a Chechen War field recording. No unlicensed modern songs are distributed.

See `README.md`, `docs/CHECHNYA-RESEARCH.md`, `game/historical-registry.json`, `game/event-contexts.json`, `game/catalog-art.json`, `public/art/manifest.json` and `docs/HISTORICAL-AUDIO.json` for configuration, data organization, source confidence, prompts and licensing/provenance.
