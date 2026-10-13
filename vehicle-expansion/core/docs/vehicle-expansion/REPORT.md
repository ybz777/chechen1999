# Persistent travel and vehicle expansion — implementation report

Implemented in the active project at C:/Users/aaron/OneDrive/Desktop/1999-1, using the existing game/main.tsx runtime. The unused src/ implementation was not changed. Verification completed 13 October 2026.

## Shared travel clock and state

Normal scheduling and Continue Travel no longer consume an entire journey. One elapsed-time callback feeds the existing campaign tick/world clock: elapsed milliseconds × global multiplier × 60 / configured real seconds per game hour. Default is six seconds per hour, so 300 real seconds represents 3,000 game minutes at 1×. Pause and 1×/3×/5×/10× share this clock. Travel pace is configurable in Save / Settings. Hidden-tab time is paused rather than caught up after reopening.

Each journey stores its identity, route, origin/destination, current leg, distance, elapsed/remaining/total minutes, mode, vehicle identity, fuel rate, interruption and obstacle. Events stop exactly at their scheduled timestamp. Choices consume separate decision time and leave unused movement intact. Continue resumes explicitly. Arrivals have a persistent completion guard. Ordinary bulk-day commands are explicitly disabled during normal travel; existing non-travel activities retain their completion behavior.

Debug Mode uses the same journey and event engine but immediately advances motion to the next decision or arrival. It retains event choices and the completion guard. The map and existing sidebar display route estimates, actual progress, mode, fuel, condition, multiplier and travel state.

## Six canonical vehicle records

Seats include the driver and other crew. The averages and consumption allowances below are game parameters, before terrain/weather/condition/load modifiers. They are distinct from documented technical maxima.

| Model / canonical ID | Published maximum | Game average | Fuel / tank | Game L per km | Seats | Cargo allowance |
|---|---:|---:|---|---:|---:|---:|
| Lada 2106 1.6-litre sedan / vehicle-lada2106 | 150 km/h | 32 km/h | Petrol / 39 L | .11 | 5 | 50 kg |
| Original geared-axle UAZ-469 soft-top / vehicle-uaz469 | 100 km/h | 27 km/h | Petrol / 78 L | .18 | 7 | 100 kg |
| Two-door GAZ-69 / vehicle-gaz69 | 90 km/h | 23 km/h | Petrol / 75 L | .20 | 8 | 50 kg |
| GAZ-66-01 canvas cargo truck / vehicle-gaz66 | 90 km/h | 32 km/h | Petrol / 210 L | .34 | 2 cab seats | 2,000 kg |
| Period UAZ-452V passenger minibus / vehicle-uaz452 | 95 km/h | 34 km/h | Petrol / 86 L | .20 | 11 | 50 kg |
| Standard diesel BTR-80 / vehicle-btr80 | 80 km/h | 30 km/h | Diesel / 300 L | .55 | 10 including 3 crew | 250 kg |

Vehicles are nonportable catalog records, without equipment slots or backpack mass. Actual mass/dimensions are separate specifications. GAZ/UAZ baggage allowances assume the represented seating configuration; GAZ-69's documented two-person/500 kg configuration is not incorrectly combined with eight occupants. BTR operation requires three party members, uses diesel, and grants no usable mounted weapon or amphibious route. No tanks were added.

The route planner uses graph distance × 1.25 and effective speed, adjusted for endpoint terrain, current condition, weather, existing load and the 1999 Grozny siege modifier. Lada mountain routes are excluded. Other models differ in terrain suitability. A vehicle can be suitable but slower on poor tracks. Fuel is consumed continuously by actual distance, including backtracking, with terrain/weather/cargo factors. Arrival never charges fuel a second time.

## Research and uncertainty

- Lada: [selected 1.6-litre repair manual](https://djvu.online/file/hIkezOpUWFBAj) and [Tbilisi Auto Museum](https://www.tbilisiautomuseum.com/geo/vaz2106/). The entry uses the older manual's 1,035 kg/150 km/h specification, while the museum lists a slightly different example. The model dates to 1976.
- UAZ-469: [1977 factory operating manual](https://www.uazbuka.ru/lib/ruk469/UAZ-469_1977.pdf), rendered scan pages checked for dimensions, seven occupants plus 100 kg, and two 39 L tanks; [manufacturer history](https://www.uaz.ru/company/history) supports production beginning December 1972. The ordinary-axle 469B and later Hunter were excluded.
- GAZ-69: [designer-authored technical specification](https://www.sinref.ru/avtomobili/GAZ/011_gaz_69_69a_zislin/002.htm), [consumption chapter](https://www.sinref.ru/avtomobili/GAZ/011_gaz_69_69a_zislin/101.htm), [1976 military repair manual](https://uazbuka.ru/lib/history/gaz69.pdf), and [UAZ factory historical newspaper](https://life.uaz.ru/upload/iblock/1a1/1a1b51f40b12ea697a245c967befde17.pdf). Two technical chapters divide the tanks differently but both total 75 L. Production began in 1953; 1999 availability represents uncommon maintained legacy vehicles.
- GAZ-66-01: [1982 factory operation manual](https://djvu.online/file/vbsoIioNmarDp) supports the no-winch 3,470 kg/2,000 kg canvas configuration, 210 L tanks and 90 km/h maximum. Its 24 L/100 km control test is not used as a rough-road operating guarantee. [GAZ museum history](https://museum.gaz.ru/history/gaz-history/) dates the family to 1964.
- UAZ-452V: [1973 technical book](https://ru.djvu.online/file/1aDKay7XQkTqc), including tables and Fig. 3, supports the period glazed passenger body, eleven seats, 1,870 kg curb mass and 56+30 L tanks. Introduction milestones differ between 1967–1969 sources; the catalog does not assert an exact introduction year. Its presence before 1999 is established.
- BTR-80: [5903 technical description](https://djvu.online/file/y9h2kHtzmqE3v) supports ten seats, 300 L diesel and an 80 km/h maximum; [dated 1987 U.S. Army reference photograph](https://commons.wikimedia.org/wiki/File:BTR-80_DA-ST-89-06586.JPEG) independently establishes period existence. The manual's 13,600 kg is full/combat mass. The catalog's 12,600 kg unloaded figure is explicitly a game estimate.

Period plausibility does not prove a particular vehicle belonged to a particular Chechen War unit. Civilian/surplus/legacy acquisition is an authored game inference. Effective averages, prices, terrain multipliers, fuel allowances and probability values are balancing assumptions. Detailed claim-to-source and page notes are retained in models-a-research-report.md, models-a-research-sources.json, models-b-MODEL-RESEARCH-REPORT.md and models-b-research.json.

## Local images and attribution

All eleven new images are unique 1536×1024 PNGs and were decoded and visually inspected. Catalog images use olive canvas, fully visible objects, matching aspect ratio and contain rendering.

| Asset filename under public/art | Reference / provenance |
|---|---|
| item-vehicle-lada2106.png | [Elveres 1992 Lada front](https://commons.wikimedia.org/wiki/File:1992_Lada_2106_with_yellow_headlights.jpg), [rear](https://commons.wikimedia.org/wiki/File:1992_Lada_2106.jpg); CC BY-SA 4.0 reference |
| item-vehicle-uaz469.png | [Vadim Kondratyev, UAZ museum original 469](https://commons.wikimedia.org/wiki/File:UAZ-469_in_UAZ_museum.jpg); CC BY-SA 4.0 reference |
| item-vehicle-gaz69.png | [Sergey Korovkin 84, two-door GAZ-69](https://commons.wikimedia.org/wiki/File:%D0%93%D0%B0%D0%B7-69.JPG); CC BY-SA 4.0 reference |
| item-vehicle-gaz66.png | [Andrew Bone / Anders Bot cargo truck](https://commons.wikimedia.org/wiki/File:GAZ_66_Two-Ton_Truck,_Duxford_2024-06-29.jpg), [Asterion cab/chassis](https://commons.wikimedia.org/wiki/File:GAZ_66.jpg); conservative CC BY-SA 3.0 adaptation treatment |
| item-vehicle-uaz452.png | [1973 UAZ technical book Fig. 3](https://ru.djvu.online/file/1aDKay7XQkTqc); generated reconstruction, scan not redistributed |
| item-vehicle-btr80.png | [Vitaly Kuzmin exterior](https://commons.wikimedia.org/wiki/File:Moscow_OMON_BTR-80_(1).jpg), [rear](https://commons.wikimedia.org/wiki/File:Moscow_OMON_BTR-80_(8).jpg), dated U.S. Army photo above; conservative CC BY-SA 4.0 treatment |
| item-fuel-diesel.png | Generated period metal-jerrycan commodity illustration; each unit remains 1 L, not the illustrated container's volume |
| road-vehicle-obstruction.png | Generated barrier/damaged-road scene |
| road-vehicle-breakdown.png | Generated civilian roadside mechanical stop |
| road-abandoned-vehicle.png | Generated unclaimed period UAZ near a yard |
| road-civilian-ride.png | Generated period civilian van ride encounter |

Model-specific prompts, reference URLs, source licenses, modifications and SHA-256 hashes are retained in the packaged research/provenance JSON files. Road-scene references are in road-assets-references.json and road-assets-provenance-manifest.json. Canonical item mappings are in game/item-image-manifest.json and generation jobs in game/vehicle-art.json. The catalog displays reference attribution/license links, and public/art/vehicle-art-credits.txt ships the attribution notes. Research-only photographs and scanned manuals are not included in runtime assets. These generated images are model reconstructions, not archival photographs or certified engineering drawings.

## Ownership, acquisition and fuel supply

Multiple vehicles have separate unique IDs, acquisition sources, cargo, condition, fuel, physical town/road position, control and parked/driving/abandoned/stolen/destroyed states. Ownership does not require a base. Acquiring another vehicle during a journey does not switch the vehicle already driving that journey.

Existing vehicle dealers and appropriate mechanics perform cash transactions through the trading window. Purchases debit money, decrement real stock and create ownership instead of inventory items. Stock condition/fuel are shown before purchase. Transaction/source guards prevent duplicate acquisitions. Vehicle barter is explicitly unavailable rather than consuming goods without an ownership transfer.

A vehicle-dealer restock selects at most one vehicle: Lada45%, UAZ-4699%, GAZ-696%, UAZ-452V9%, GAZ-662.5%; no vehicle is guaranteed. Relevant town mechanics have a separate16% Lada chance. BTR appears only at a .3% exceptional hidden specialist draw with location, contact trust≥6, federal reputation≥8 and merchant/year accessibility restrictions, or a rare appropriate capture opportunity. Ordinary soldiers, item loot and civilian dealers do not distribute it.

The exploration event creates an offer after inspection, not instant ownership: condition20–80%, fuel1–12 L, lock probability30%, disputed-control probability15%, three-day offer validity. Locked offers require an available professional and payment; disputed offers require local trust. The discovery event is one-time, with a persistent acquisition-source guard.

Suitable hostile UAZ encounters offer capture at18%; the authored convoy APC opportunity is3.5%. Resolving battle does not itself grant ownership. Securing an offered capture has a70% normal success chance. Battle/source guards prevent repeated rewards. Opportunities are visible in the existing loot dialog and vehicle management.

Petrol reuses the existing fuel item. Only the missing diesel commodity was added. Twelve represented towns have plausible fuel counters at actual existing repair/market sites; forest/mountain caches are excluded. Fuel vendors restock finite petrol30–80 L and diesel25–75 L, subject to opening hours and relationships. Reopening does not replenish depleted stock. Refueling requires compatible reserve fuel, room in the tank and a paused journey; transaction guards prevent double consumption.

## Road events, recovery and NPC rides

Roadblocks and physical/vehicle-only route restrictions stop movement without damaging a functioning car. Appropriate guarded barriers allow waiting, negotiation or an80-ruble passage charge. Physical obstructions cannot be paid away. Valid detours retain ownership and include actual distance/time/fuel back to a junction. Immobilized, uncontrolled or under-crewed vehicles cannot promise a working detour.

Mechanical damage and fuel exhaustion are separate stranded states. Minor faults can permit slow continuation; professional repair requires an available local workshop and180 rubles. Without repair, deliberate walking fallback retains the ownership record, cargo, fuel, condition and exact road position. Stolen/destroyed status cannot be overwritten by walking fallback. Recovery checks availability and physical location; returning along a road uses the actual walking distance. Reclaiming a vehicle already beside the player adds no imaginary walk and does not restore damage or fuel.

Unattended vehicles face contextual time-based theft risk, reduced in safe parking locations or optional guarded bases. An attended or actively driven vehicle is never randomly deleted. Missing vehicles retain their ownership and last known state. Mine risk is low and contextual; armor reduces significant outcomes without granting immunity. Ambush vehicle risk resolves once per combat encounter, with persistent duplicate guards. Drive-away uses actual control, fuel, condition, route and encounter checks and does not guarantee escape or grant enemy loot.

The civilian ride event exposes a driver's actual destination. Paid/free requests have different acceptance probabilities based on civilian disposition, relationship, danger and social skill. No fare changes hands on rejection. Accepted offers must be explicitly accepted or declined; only the offered destination is permitted. Fare is deducted once, the NPC keeps ownership and travel uses the same shared clock. Existing road progress and elapsed time are preserved, including backtracking when changing direction. A separate existing event can use a spare seat to carry a traveler to the next stop with a real reputation/quest outcome.

## Mandatory acceptance tests — actual state transitions

All tests execute the game command/tick handlers and inspect persisted state, rather than merely checking labels.

| # | Scenario verified | Actual result |
|---|---|---|
| 1 | Functioning vehicle at roadblock: wait/negotiate/pay/detour | Control, UID, condition and ownership persist; delay/cash/closure/path update correctly |
| 2 | Vehicle-only impassable terrain | Condition unchanged; valid alternate path progresses in the same vehicle |
| 3 | Immobilizing failure with no repair | Walking uses remaining distance; abandoned record and roadside position persist |
| 4 | Return to abandoned vehicle | Real walking recovery, availability check, unchanged condition/fuel and restored control |
| 5 | Theft context and actively driven vehicles | Both stolen and retained outcomes occur; driven vehicles never disappear; records retained |
| 6 | Merchant purchase | Actual stocked dealer, money/stock decrement, one ownership transfer and duplicate-callback guard |
| 7 | Exploration discovery | Actual scheduled event/inspection produces offer; claim establishes control once; locks/disputes block free control |
| 8 | Hostile capture | Suitable completed battle offers uncertain capture; no automatic vehicle and no repeated reward |
| 9 | Driving prerequisites | Control, physical location, condition, fuel, terrain, seats and APC crew block invalid operation, including crew loss during travel |
| 10 | No base | Obtain, drive, abandon and recover succeed with an empty bases collection |

Additional tests cover the50-hour/300-second conversion, every global speed, pause, event timing, separate decision time, no instant remainder consumption, single arrival, continuous fuel, detour backtracking, empty tank, multiple vehicles/cargo, save round trips, legacy Lada migration, corrupted identities, rides, damage rarity, one-time ambush outcomes and existing non-travel actions.

## Verification results and measured probabilities

- npm test: **946 passed, zero failed**, including63 new vehicle/travel tests plus the existing883 tests.
- npm run typecheck: passed.
- npm run validate: passed;200 catalog records,94 active events,507 unique registered images, zero errors/warnings.
- npm run build: passed TypeScript and Vite production build.
- Lint: repository has no configured lint command; none was invented.
- Browser QA used an isolated production preview on port3002 and imported development fixtures. The user's port3000 demo/save was not replaced. Actual UI purchases, real elapsed travel/arrival, roadblock payment, breakdown/walking/recovery, discovery/capture claims, fixed-destination ride, all six catalog images and a375-pixel mobile layout were checked. All six catalog images decoded at1536×1024 and rendered with contain. Captured browser console errors: none. The50-hour baseline uses automated elapsed-time inputs, not a claim that browser QA waited five real minutes.
- Probability audit:10,000 vehicle-dealer restocks yielded4,481 Ladas,929 UAZ-469s,592 GAZ-69s,860 UAZ-452Vs and254 GAZ-66s, at most one per draw, zero BTRs. Of1,000 unattended Grozny one-day checks,88 vehicles were stolen and912 retained. Of1,000 eligible UAZ battles,182 offered capture and122 were secured. Of1,000 requests each,394 free and694 paid rides were accepted. See PROBABILITY-AUDIT.json.

## Boundaries

Phase1 uses the existing regional route graph and abstract within-town service access, not a driving simulator. It does not add towing, player crafting, amphibious movement or mounted-weapon operation. Broken recovered vehicles still require real compatible fuel/available professional repair before driving. Exact UAZ-452V introduction milestones and BTR unloaded mass remain explicitly uncertain; period plausibility is not a faction-specific documentary claim. All ten required acceptance scenarios are implemented and passing. No unrelated combat model or global item-rarity changes were introduced.
