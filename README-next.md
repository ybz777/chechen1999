# STRANDED: CHECHNYA 1999

An original single-player survival RPG in React 19, TypeScript and Vite. The active implementation is in `game/`; the earlier `src/` implementation is retained but is not imported by the application.
https://chechenwar1999.onrender.com/
## Run and verify

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
npm.cmd run typecheck
npm.cmd test
npm.cmd run validate
```

Open `http://127.0.0.1:3000/`. No backend or paid service is necessary for the default map. The project has no separate lint configuration; strict TypeScript checks and the production build are the configured static checks.

## Satellite configuration

The primary map uses real NASA GIBS Terra MODIS true-color tiles dated **15 September 2024**, with source attribution. These are regional 250 m satellite images, **not 1999 imagery**. Rivers, mountains and large settlements are visible; this resolution is not a street-level road survey. Gameplay links are drawn over geographically grounded town coordinates. Checkpoint and faction areas describe approximate encounter probabilities, not verified historical control boundaries.

For higher-resolution satellite imagery, copy `.env.example` to `.env.local`, set `VITE_SATELLITE_PROVIDER=maptiler` and provide your own `VITE_MAPTILER_KEY`. Obtain a domain-restricted public browser key from MapTiler and review its current account/usage plan. Browser keys are visible to the client; do not put a private server secret in a `VITE_` variable. `.env.local` is ignored. Restart Vite after changes.

No key is invented or committed. An unconfigured MapTiler provider displays an explicit configuration message. Tile failures show an error; no schematic substitute or unrelated map image appears. The destination selector remains usable during provider problems. NASA access and actual imagery have been verified; MapTiler’s authenticated high-resolution tiles require a user-supplied account/key.

## Playable systems

- Five-step character creation: background, identity, six meaningful skills, optional companion/extra kit, and confirmation. Four backgrounds have different starting towns, resources, clothing, contacts and story routes.
- One authoritative activity clock drives exploration, scouting, waiting, travel, rest, clinical care, repairs and construction. Pause, 1×, 3×, 5× and +1/+3/+7 days all use the same reducer. At 1×, one real second advances two game minutes. Decisions stop every speed and bulk advancement. Remaining progress persists; resume is explicit.
- Selecting a final destination calculates an intermediate route automatically. Weather, terrain, load, vehicle fuel/condition, closures and relationships affect the journey. Weather changes at intermediate stops recalculate the remaining duration. A vehicle unable to continue remains parked at the stop.
- Exactly **65 active authored encounters** have separate narratives and main illustrations. Explicit context/activity metadata gates markets, clinics, workshops, shelters, roads and outdoor sites. Story encounters are once-only; others have cooldowns. The additional 37 older rows are archived, retained only for legacy-save compatibility.
- Twelve traffic identities provide military, logistics, commercial, merchant, smuggling and civilian situations where appropriate. Scouting spends time and narrows uncertain estimates. Three-/six-hour waits stop at a dynamic arrival; encounter decisions consume elapsed waiting time without automatically finishing the remainder. Vulnerable travelers, medical transports and passenger buses have aid/passage encounters rather than armed attack options.
- Tactical combat uses range, ammunition, precision, reliability, condition, energy, injuries, cover, equipment and automatic companion support. Close approaches are required for melee. Armor samples covered body areas and projectile tiers; clothing does not provide universal percentage bullet reduction.
- Ambush loot is generated only after complete elimination, committed deterministically, and claimed into shared supplies. Retreat and death grant no unresolved battlefield loot. Individual stacks can be taken within capacity; repeated claims cannot duplicate them. Target-characteristic cargo, category/source pools and rare personal goods are separate layers.
- **103 catalog items** include firearms, launchers, cartridges, spare magazines, civilian/military clothing, footwear, protection, medical supplies, food, raw produce, tools, valuables, documents and vehicle supplies. Loose cartridges, filled spare magazines and rounds in a weapon are conserved. Important foods have distinct images. Nutrition and warmth vary. Shelf guidance is descriptive; spoilage is not simulated.
- Personal backpacks, a 40 kg shared squad store, shelter/base storage and parked vehicle cargo have separate ownership and atomic transfers. Temporary stores hold 20 kg; permanent bases hold 80 kg, or 160 kg with a warehouse.
- Local sellers have individual stocks, prices, trust and favors. A traveling parts seller follows a three-town schedule and road closures; the private specialist requires discovery. Rare access depends on trust or an introduction. Only accessible sellers at the current site can transact.
- Temporary camps and permanent bases support rest and storage. Paid upgrades add a medical room, watch post and warehouse with practical benefits. Warnings, defense, evacuation, damage, structural loss, retained damaged stores, relocation and rebuilding persist. Vehicles retain fuel, condition, parking and cargo; repair is a professional paid service.
- Four background story routes, actionable side leads, multiple endings and optional sandbox play are integrated. The journal owns tasks, people, intelligence and history, with search/status filters. Opening it never awards rewards.
- Optional factions and date-gated contacts affect relationships, supplies, prices, risk and endings. The changing historical setting supports starting chapters in 1999, 2000, 2003 and 2006 and later calendar progression.
- Clearly marked debug assistance creates a separate campaign identity and namespace. It provides money, provisions/ammunition assistance, god mode and guaranteed combat victory. Debug history stays marked even after disabling assistance.

## Saves and death

Campaign files use `stranded-chechnya-campaign`, version 2, around the validated core state. Character, inventory, relationships, RNG, activity remainder, route, merchants, bases, vehicles, story, debug flags and claim ledgers persist. Three manual aliases and autosaves are supported, and every campaign retains its own independently listed autosave. Debug aliases are separate from normal ones.

Main-character death removes only browser saves with that campaign ID. A death ledger preserves identity, date, location, relationships, losses and recent history. Tombstones prevent restoring an earlier exported snapshot of the same ended campaign. Other campaigns remain available. Companion deaths are permanent.

Compatible first-generation Chechnya saves migrate as campaign snapshots. The old schema had no stable campaign ID, so unrelated or unidentifiable legacy data is preserved rather than guessed at and deleted. Imported files are checked for references, period-inappropriate items, slots, quantities, loaded-round limits, duplicate ownership, activity records and debug metadata. Unrelated predecessor-game saves remain incompatible.

## Content, imagery and audio

`public/art/manifest.json` tracks **260 unique active illustrations**: 20 locations, 65 events, 103 items, 15 persistent portraits, 30 environments, 12 vehicles, 10 facilities and five outcomes. `game/art-archive.json` lists the 37 retained event images. Newly generated item prompts/source paths are in `game/catalog-art.json`. All 34 added/retained expansion illustrations were visually reviewed in `docs/qa/catalog-expansion-*.jpg`. Assets use stable local paths; a missing asset is explicitly labeled and validation fails.

`public/audio/manifest.json` lists four original scores, seven original ambient layers, eight original effects and one historical recording. Music, regional changes, volume, previous/next selection, environmental layers and decision ducking are integrated. The archive track is Chaliapin’s **1902 Song of the Volga Boatmen**, with a documented public-domain notice, source, credit and hash in `docs/HISTORICAL-AUDIO.json`. It is optional archive listening, not a recording of the Chechen War. No unlicensed modern recordings are distributed.

## Historical scope and remaining limits

Read `docs/CHECHNYA-RESEARCH.md` and `game/historical-registry.json`. They distinguish researched model families and contemporary humanitarian context from fictional encounters, prices, faction scarcity, food packaging and game mechanics. The Alyonka-inspired wrapper is original rather than copied archival artwork. The exact early-conflict military ration package is explicitly unverified and fictionalized. The 6B23 gate conservatively begins in 2004.

This is a playable regional survival reconstruction. It does not certify exact historical street routing, local unit issue records, ballistic performance, patrol strength or changing territorial boundaries. The story routes and base-defense model are compact authored game systems, not exhaustive faction campaigns or a physical tactical simulator. Only one roaming merchant route and one archival recording are currently included. Detailed perishability and economic supply-chain simulation are not implemented. Higher-resolution authenticated MapTiler imagery remains untested without the user’s key. No required active artwork is currently missing.

## Verification

The build, strict type check, automated regression suite and asset/audio validation are recorded in `docs/BUILD-REPORT.md`, `docs/test-results.txt` and `docs/CHECHNYA-VALIDATION.json`. Browser checks use an isolated localhost origin so they do not overwrite the user’s active campaign. Automated checks cover interruption/remainders, routing, context, ownership, trading, ammunition, loot completion/claims, campaign death isolation/tombstones, permanent companion loss, debug isolation, services, bases, vehicles and story branches. Browser verification and external-provider limitations are documented separately from automated results.
