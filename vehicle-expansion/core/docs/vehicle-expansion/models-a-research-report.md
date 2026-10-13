# Vehicle models A: bounded catalog and asset handoff

Prepared 13 October 2026. This package changes no active game source. The audit used `C:/Users/aaron/OneDrive/Desktop/1999-1/game/data.ts`, its catalog JSON imports, and existing image mappings. No catalog entry for these three models existed. The existing `fuel` item already represents one litre of petrol, so no duplicate fuel item is proposed.

## Verified model choices and specifications

| Model | Exact variant | Period | Documented maximum | Tanks | Occupants including driver | Curb mass | Dimensions |
|---|---|---|---:|---|---:|---:|---|
| Lada 2106 | Carbureted 1.6-litre VAZ-2106/Lada 1600 four-door sedan | Introduced 1976; older surviving example in 1999 | 150 km/h in the selected repair-manual table; 148 at full load | 39 L | 5 | 1035 kg in selected manual | 4166 × 1611 × 1440 mm |
| UAZ-469 | Original military geared-axle soft-top, not 469B or Hunter | Production began December 1972 | 100 km/h, full load, level road | 39 + 39 = 78 L | 7 plus 100 kg baggage | 1650 kg | 4025 × 1785 × 2030 mm |
| GAZ-69 | Two-door eight-seat utility body, not GAZ-69A | Production began 1953; replaced by UAZ-469 in 1972 | 90 km/h | 75 L combined | 8, or 2 plus 500 kg cargo | 1525 kg | 3850 × 1850 × 2030 mm, width includes spare |

Lada data: [Za Rulem technical/repair manual, ISBN 5-9698-0089-9](https://djvu.online/file/hIkezOpUWFBAj) and [Tbilisi Auto Museum's own model record](https://www.tbilisiautomuseum.com/geo/vaz2106/). Sources cover different model years: the museum lists 1040 kg, 425 kg payload and 155 km/h, while the selected manual lists 1035 kg, 400 kg payload and 150 km/h. The entry uses the conservative older 1.6-litre specification; it does not combine later performance figures. The museum's mixed-consumption figure is 10.5 L/100 km. Petrol is specified as AI-91/AI-93 in the repair manual.

UAZ data: [original 1977 factory operating manual](https://www.uazbuka.ru/lib/ruk469/UAZ-469_1977.pdf), manually checked as rendered scans: PDF page 5 (dimension drawing), page 12 (load/mass/speed/consumption), page 13 (2445 cc, 75 hp carbureted engine), page 19 (seven seats), and page 21 (39 L per tank). Page 12 gives control consumption 10.6 L/100 km at 40 km/h, not an off-road average. Page 11 permits A-72/A-76 petrol. [Manufacturer history](https://www.uaz.ru/company/history) and [manufacturer anniversary article](https://www.uaz.ru/blog/news/yubilej-goda-na-uaze) establish the December 1972 start. The 469B's 1540 kg, 2015 mm height and ordinary axles were deliberately excluded.

GAZ data: [1956 designer-authored technical text, specification table](https://www.sinref.ru/avtomobili/GAZ/011_gaz_69_69a_zislin/002.htm), [fuel chapter](https://sinref.ru/avtomobili/GAZ/011_gaz_69_69a_zislin/011.htm) and [consumption chapter](https://www.sinref.ru/avtomobili/GAZ/011_gaz_69_69a_zislin/101.htm). Normal control consumption is at most 14 L/100 km on dry roads at 30–40 km/h with the front axle disengaged; winter control is 15.4. The table divides tanks as 48+27 L and the fuel chapter as 47+28 L: both agree on 75 L, which the game combines. Fuel is A-70 petrol. Two people plus 500 kg is a cargo configuration, not eight people plus 500 kg. [UAZ's factory newspaper, 18 December 2015](https://life.uaz.ru/upload/iblock/1a1/1a1b51f40b12ea697a245c967befde17.pdf) recounts the 1953 production start. The [1976 Ministry of Defence workshop manual](https://uazbuka.ru/lib/history/gaz69.pdf) is a primary repair reference; its changes cutoff is August 1971, which is not its publication year.

## Explicit game estimates

`roadSpeed` is a conservative effective moving average in km/h, before location terrain factors. It is **not** the technical maximum. Values 32/27/23 for Lada/UAZ/GAZ account for old vehicles, cautious travel and poor roads. Fuel baselines 11/18/20 L per 100 km likewise represent game estimates under mixed worn-vehicle conditions, not newly invented manufacturer claims. Terrain multipliers, prices and rarity are design estimates. Dense forest still needs a traversable track; these factors do not authorize driving through trees or sheer slopes. Lada mountain terrain is disabled conservatively. Route suitability remains the root implementation's responsibility.

`passengers` means total party occupants including the driver. `cargoKg` assumes every seat is occupied: Lada 50 kg (conservative luggage allowance), UAZ's documented 100 kg, GAZ 50 kg (650 kg total payload minus eight nominal 75 kg occupants). It is unsafe to infer maximum cargo while simultaneously filling every seat. Future load-dependent capacity can use the source configurations. `weight:0` means the vehicle does not count as carried backpack weight; real mass is stored in `curbKg`. `nonportable:true`, no equipment slot and `lootEligible:false` prevent ordinary item distribution; ownership acquisition is handled separately by root.

The selected models are period-plausible through civilian use, utility surplus, or legacy survival. No source inspected proves a particular vehicle belonged to a specific Chechen War unit or faction. The acquisition notes state that uncertainty. None is given automatic faction ownership or guaranteed merchant stock.

## Unique generated images and reference photographs

Every real reference was downloaded and visually inspected **before** image generation. Only generated PNGs belong in runtime `public/art`; reference photos and manuals are research evidence, not ordinary catalog assets. The prompts preserve distinctive model geometry while changing pose, period paint and backdrop.

| Canonical ID | Final file | Real photo reference | Photographer / reference license | Model-specific visual checks |
|---|---|---|---|---|
| vehicle-lada2106 | `/art/item-vehicle-lada2106.png` | [front](https://commons.wikimedia.org/wiki/File:1992_Lada_2106_with_yellow_headlights.jpg), [rear](https://commons.wikimedia.org/wiki/File:1992_Lada_2106.jpg) | Elveres; CC BY-SA 4.0 | Four separate round headlights in paired black surrounds; four-door saloon; quarter lights; slim chrome bumpers; period steel wheels. Modern yellow lamp modification removed. |
| vehicle-uaz469 | `/art/item-vehicle-uaz469.png` | [original vehicle in UAZ museum](https://commons.wikimedia.org/wiki/File:UAZ-469_in_UAZ_museum.jpg) | Vadim Kondratyev; CC BY-SA 4.0 | Four small doors; removable upper frames; split screen and top wipers; horizontal grille slots; high geared-axle stance; soft top and rear spare. Reference museum red changed to olive. |
| vehicle-gaz69 | `/art/item-vehicle-gaz69.png` | [two-door GAZ-69 photo](https://commons.wikimedia.org/wiki/File:%D0%93%D0%B0%D0%B7-69.JPG) | Sergey Korovkin 84; CC BY-SA 4.0 | Two doors; left-side spare; vertical slat grille; separate projecting fenders; short body; split screen and canvas cover. Modern sticker and extra spotlight removed. |

All three final assets are unique, 1536×1024, photorealistic, fully visible on military olive woven canvas. Visually checked final files show believable full-size wheelbase, metal/glass/rubber and soft tops where appropriate. A small grille emblem in the first UAZ generation was removed through an ImageGen edit; the final file has a continuous plain mesh grille. No logos, unit marks, invented text, people, unrelated props or scenery appear. Shadows and floor contact are credible. Fine-grained engineering authenticity cannot be certified from generated pixels; these are reference-guided game illustrations, not documentary photographs.

`item-image-manifest.json` records unique hashes, actual dimensions, exact source URLs and output provenance. `art-jobs.json` provides importable generation job records; `prompts.json` retains full prompts. `research-sources.json` records technical claims, distinctions and uncertainty. Keep the attribution notice in `LICENSE-ART.md` with any packaged generated artwork; preserve CC BY-SA requirements if these reference-guided results are treated as adaptations. Reference manual scans have no verified redistribution license and must stay out of runtime/public packaging.

## Integration and validation

Import `items.json` through the canonical catalog extension, after adding `vehicleSpec` and `nonportable` to the root-owned Item interface. Copy only the three PNG files to the active app's `public/art`. Append image records to its image manifest; do not replace any map/background art. Existing petrol is reused. No general rarity setting or combat calculation changes are proposed.

`validate-stage.mjs` verifies exact three IDs, category, nonportable state, no equipment slot, no duplicate file/hash, valid 3:2 PNG dimensions, positive tank/spec data, correct `fuel` ID, conservative speed below maximum and six required terrain keys. Runtime movement, trader ownership, fuel consumption, capacity, parking and UI tests belong to root. This bounded agent has not claimed to test systems it does not own.
