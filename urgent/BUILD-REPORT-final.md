# Urgent game-fix verification report

Project: C:\Users\aaron\OneDrive\Desktop\1999-1  
Verified: 12 October 2026  
The existing game was modified in place. The active entry point remains game/main.tsx.

## Result and evidence

All nine urgent priorities have implemented code and integrated interfaces. The final catalog contains 24 backgrounds, 20 distinct player portraits, 18 traffic definitions, 65 active authored events, 37 retained legacy events, 103 items, 20 locations and 15 persistent NPCs. All 102 authored events and all 18 traffic definitions have separate local main illustrations. The manifest validates 335 distinct illustration hashes.

Production audio now consists of 16 existing recordings: two archival folk performances, eight CC0 ambient recordings and six CC0 physical-button recordings. Synthesized scores, ambience and effects were removed from public/audio and from the production build. Copies of the retired clips and prior core/UI source are retained under docs/before-urgent.

| Final check | Actual result |
|---|---|
| npm test | 119 passed, 0 failed, 0 skipped |
| npm run typecheck | Passed |
| npm run build | Passed: TypeScript and Vite production bundle |
| npm run validate | 0 errors, 0 warnings; 335 unique image hashes and 16 verified local audio files |
| Browser console inspection | No captured error or warning entries during final UI inspection |
| Missing/duplicate assigned artwork | None found by validation |
| Missing production recordings | None |
| Unresolved implementation failures | None identified by the completed checks |

Raw test evidence: docs/urgent-test-results.txt. Asset evidence: docs/CHECHNYA-VALIDATION.json, public/art/manifest.json and game/art-jobs.json. Recording evidence: docs/AUDIO-LICENSES.json, public/audio/manifest.json and docs/audio-evidence.

## Root causes and corrections

1. **Waiting and time:** scheduling previously only started a real-time countdown. Traffic had a single relative arrival timer that was never replaced after an encounter. Activities now store start/end/next-decision timestamps, a stable pending event ID, remaining duration and current route leg. Starting or explicitly continuing an activity advances directly to the next eligible decision or completion. The same reducer handles normal ticks, speeds and bulk advancement. Decisions freeze the clock; actual decision minutes reduce the remaining stationary activity. Travel decisions consume world time while preserving the remaining movement and route. No rewards are granted on cancellation. Legacy saved wait countdowns are migrated to timestamps.

2. **Traffic and combat:** anonymous traffic records lacked individual images, contextual choices and probability calculations. Eighteen records now define category, image, cargo, vehicle, equipment, resistance, period, terrain, time window, traffic rate, choices, loot and consequences. Eligibility considers date, geography, daylight, civilian refuge areas and closed routes. Observation improves intelligence once; approach and conversation probabilities use skills, ammunition, health, wounds, companions, terrain and standing. The UI explains the percentages and distinguishes approach success from combat victory. Vulnerable displaced, passenger, medical and household traffic remains limited to noncombat responses. Tactical combat retains range, cover, ammunition, condition, injury, retreat, grenades/launchers and automatic companion actions. Post-combat loot is committed only after complete elimination. Earlier unclaimed battlefields are archived separately.

3. **Artwork:** traffic and player identity assets were missing. Eighteen dedicated traffic scenes and twenty distinct player portraits were generated, installed and visually reviewed. Every event, including legacy rows, is included in the asset manifest. Validation checks missing paths, image reuse/hash duplication, item-image IDs, canonical NPC portrait mappings, unknown background equipment, portrait counts and production placeholder paths. Failed assets are explicitly marked; the unrelated outcome-image fallback was removed. New artwork is described as fictional illustration, never as archival photography.

4. **Creator:** four simple backgrounds were insufficient, and portraits and debug selection were absent. The five steps remain Background, Identity, Attributes, Squad & Kit and Confirm. Background contains four persistent subtabs. Twenty-four occupations have different locations, cash, skills, supplies, clothing, weapon familiarity, contacts and advantages/disadvantages. Origin, survival preparation and starting circumstances have actual effects. Relevant background categories affect encounter weighting; period firearm familiarity affects accuracy. Every occupation card previews its actual kit, and the complete selection has a dynamic illustrated loadout. Purchases are constrained by money and load. The selected companion receives the reviewed personal gear. Confirmation includes identity/portrait, six skills, location, standing, cash, debug status, clothing, weapons, loose ammunition, magazines, supplies and squad.

5. **Inventory:** equipment across the top and supplies below were replaced by selected-person equipment/carried goods on the left, detailed item and shared/storage management in the center, and a narrow portrait roster on the right. Pointer dragging transfers real ownership to compatible slots, other people, shared supplies, accessible base storage and parked vehicle cargo. It also unequips and replaces gear. Click alternatives support quantities, full rows, use, reload, magazine filling, repair and deliberate dropping. Ownership, individual instances, loaded-ammunition mass, capacities and backpack removal are checked atomically. Inaccessible storage/cargo cannot be used.

6. **Travel:** the final-destination selector, route, distance, duration, mode, risks, checkpoints and network information are now in a right-side panel. Selecting another observation location carries that destination into route planning. The existing real satellite map, automatic intermediate routing, weather/load effects, closures, fuel, vehicle condition and parked cargo remain active. The map and controls occupy separate desktop columns and stack on narrow screens.

7. **Debug:** the creator begins with a visible checkbox. Central rules replenish money/health/reserves, clear ordinary wounds and bleeding, protect companions and prevent ordinary combat death. The tactical popup has an explicit one-tap elimination action requiring neither a firearm nor ammunition. Every opponent is removed and normal loot is committed once. Debug does not manufacture ammunition or supply inventory. It has a separate marked campaign/save namespace; disabling it restores ordinary rules and the pre-debug wallet.

8. **Loot:** whole-stack Take and all-or-nothing collection were incorrect. Dedicated Enemy Loot and Shared Inventory panes now remain side by side on desktop. Rows display images, conditions, unit weights, quantities, ammunition and individual weapon IDs. Take moves one unit or one individual instance. Take All greedily transfers every permitted unit that fits, continues past heavier rows, leaves excess at the same encounter and explains capacity limits. Partial transfers create distinct IDs, and repeated collection/reload cannot reroll rewards. Unclaimed older battlefields survive later encounters.

9. **Audio:** generated audio was contrary to the urgent instructions. Existing recordings were downloaded and bundled with source, creator/performer, license, evidence, format, duration, SHA-256, credit and contexts. The player supports play/pause, track selection and music volume, plus independent environment/effects controls. A contextual ambient bed crossfades over about 0.8 seconds; recorded rain is an optional additional layer. Indoor/clinic, urban, market, forest/base, rural, mountain and vehicle contexts select relevant recordings. Button identities and popup identities receive distinct short cue sequences assembled by playback of recorded switch excerpts; no synthesis is used. Source locations are disclosed and never represented as Chechnya 1999 field recordings.

## Browser verification actually performed

- Traversed all five creator steps. Changed occupation, origin and circumstances and verified retained choices and changed supplies.
- Selected a distinct truck-driver portrait, named the survivor, selected Boris and purchased a bandage. Confirmed Shali, ₽835, four bandages and the reviewed squad/gear in the initialized game.
- Inspected the desktop three-column inventory. The roster measured 132 px. A real pointer drag removed the player's equipped knife and added that same instance to Boris. Selecting Boris showed his own 80% knife and the transferred 90% knife separately. Click-based equipment replacement preserved both instances; click transfer returned the selected instance to the player.
- A normal three-hour commercial-traffic wait advanced from 07:30 to 09:11 immediately, opened the appropriate image and stopped the clock with 79 minutes remaining. Allowing passage consumed three minutes. Continue waiting displayed 1.27 hours and produced a separate arrival at 10:29 with a new encounter ID. The later choice exhausted the final minute without negative remaining time or hidden advancement.
- Observed a no-arrival interval finish directly after three hours.
- Started a debug confrontation while the popup explicitly showed “Weapon: None · 0 loaded rounds.” One action eliminated the whole group. Reviewing the outcome opened the loot panes. Taking cloth moved exactly one unit (3 → 2 on the left, 1 on the right); Take All collected the six remaining units.
- Reopened the saved debug campaign and verified seven units across five shared rows, totaling 1.40 kg, without duplicate loot. Loaded ordinary Slot 1 and verified 10:32, health 88 and ₽835 with no debug activation.
- Both folk Ogg files decoded and played in the browser: Volga Boatmen about 195.57 s and Kalinka about 123.53 s. In a rainy shelter, the music, room recording and rain layer all reported readyState 4, paused false and more than 32 seconds of advancing playback; the unused ambient bed remained paused.
- Inspected travel at desktop size: map area about 743 px, adjacent destination panel 270 px, with every requested satellite tile eventually loaded. Verified the final Nazran route and separate route/risk information. Also inspected the stacked narrow-screen layout.
- Saved desktop travel, inventory and loot screenshots and traffic/portrait contact sheets under docs/qa/urgent-*.

## Recording rights and historical context

The bundled 1902 Chaliapin performance of the traditional Volga Boatmen is documented in docs/HISTORICAL-AUDIO.json. The second performance is Albert Janpolski's 1910 Victor recording of Kalinka; the source identifies its recording date and US public-domain status. The composition is by Ivan Larionov (died 1889).

- Volga source: https://commons.wikimedia.org/wiki/File:%D0%AD%D0%B9,_%D1%83%D1%85%D0%BD%D0%B5%D0%BC!_-_%D0%A4%D1%91%D0%B4%D0%BE%D1%80_%D0%A8%D0%B0%D0%BB%D1%8F%D0%BF%D0%B8%D0%BD.ogg
- Kalinka source: https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D0%BB%D0%B8%D0%BD%D0%BA%D0%B0._%D0%90%D0%BB%D1%8C%D0%B1%D0%B5%D1%80%D1%82_%D0%AF%D0%BD%D0%BF%D0%BE%D0%BB%D1%8C%D1%81%D0%BA%D0%B8%D0%B9_(IA_78_kalinka_albert-janpolski_gbia0420126a).flac

The fourteen Freesound sources explicitly offer CC0. Their creator pages and actual downloaded HQ MP3 URLs are retained in the manifest; license-page HTML is archived in docs/audio-evidence. These are encodings of existing recordings, not synthesized replacement assets. All runtime audio uses local /audio paths. No recording requires account credentials or runtime hotlinking.

The suggested Po dikim stepyam file was not used because the supplied Commons description did not adequately identify the particular performance/date. A clearly dated Kalinka recording was selected instead. There are no remaining missing audio files or unresolved license acquisitions in this build.

## Changed files

- game/campaign.ts: scheduler, arrivals, contextual resolution, complete combat/loot, save validation, legacy migration and campaign debug state.
- game/characters.ts and game/Creator.tsx: 24 backgrounds, configuration, preview, portraits, purchases and five-step flow.
- game/traffic.ts: 18 explicit definitions, eligibility and probability model.
- game/rules.ts: centralized survival/debug rules and exposure.
- game/transfers.ts: capacity, ownership, quantities, storage/cargo and loot transactions.
- game/Inventory.tsx and game/Loot.tsx: actual management interfaces and dragging.
- game/SatelliteMap.tsx: separate right travel panel and observation destination.
- game/Audio.tsx and game/audio-manifest.json: existing-recording playback, contextual mixing and credits.
- game/engine.ts: background weighting/familiarity, service eligibility and central debug normalization.
- game/main.tsx, game/style.css and game/stories.ts: application integration, responsive layouts, identity and story routing.
- scripts/prepare-chechnya.mjs, scripts/validate-chechnya.mjs, scripts/create-chechnya-audio.mjs, scripts/campaign.test.mjs, scripts/urgent.test.mjs and package.json: compilation, asset integrity, recorded-audio verification and 119 tests.
- public/art/traffic-*.png, public/art/player-*.png, public/art/manifest.json, game/urgent-art.json, public/audio/*, docs/audio-evidence/* and docs/AUDIO-LICENSES.json: installed assets and provenance.
- README.md, docs/BUILD-REPORT.md, docs/CHECHNYA-VALIDATION.json, docs/urgent-test-results.txt and docs/qa/urgent-*: documentation and verification evidence.

## Practical limits

The urgent attachment folder contained the written prompt only, so layout work followed its descriptions rather than unseen reference screenshots. The default NASA basemap is modern Terra MODIS imagery at approximately 250 m resolution, with clouds present on the selected date. It requires network connectivity; optional MapTiler configuration remains available. It is not historical 1999 imagery or a verified military-control atlas.

Combat and armor remain the existing probabilistic tactical model, with visible approximations rather than certified ballistic simulation. The 24 backgrounds reuse four core story arcs while differing in actual starting state, contacts, firearm familiarity and relevant encounters. Audio decoding, elapsed playback and UI controls were verified in the browser; every ambient setting was not subjected to a separate listening session. Temporary browser-connection failures during QA were recovered; the final captured console inspection had no errors.
