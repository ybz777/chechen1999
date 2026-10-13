# Headwear research and asset preparation

Checked 13 October 2026. All work is staged only; the owner integrates and tests the actual app.

## Catalog audit

The active `game/data.ts` catalog and its imported equipment JSON records already contain SSh-68, 6B7, Altyn, a collector M40, and a civilian ushanka. None of the three requested exact protective models, service/field caps or ordinary knitted hats were present. Eight genuinely new records are staged; existing IDs/images remain untouched.

| ID | Model or construction | Game weight | Protective integration |
|---|---|---:|---|
| tsh4m-l | Black summer soft TSh-4M-L tank-crew communications helmet | 0.95 kg | No ballistic coverage; padding/vehicle-intercom role disclosed |
| sssh94-sfera-s | Steel SSSh-94 SFERA-S, olive fabric assembly | 3.4 kg | Head coverage, existing abstract tier 2; no rifle-proof or face protection claim |
| kiver-m | Specific FORT Kiver-M, without optional face shield | 1.6 kg | Conservative abstract tier 1; catalog only, all generated acquisition disabled |
| pilotka-olive | Plain cotton Soviet surplus service side cap | 0.12 kg | Warmth 1; no ballistic coverage |
| cap-flora | 1998 Flora cotton field cap, folded ear/neck flap | 0.16 kg | Warmth 1; no ballistic coverage |
| ushanka-military-grey | Enlisted wool-cloth/artificial wool-pile military winter ushanka | 0.35 kg | Warmth 4; no ballistic coverage |
| beanie-charcoal | Thick civilian charcoal rib-knit, turned-up cuff | 0.13 kg | Warmth 3; no ballistic coverage |
| beanie-surplus-olive | Thin olive stockinette liner cap, single rib edge, no cuff | 0.08 kg | Warmth 2; no ballistic coverage |

Prices, ordinary garment masses, warmth, durability and game protection fractions are gameplay estimates, not product certifications. Two knit hats have different construction and insulation; they are not duplicate recolors.

## Historical references and unresolved facts

- TSh-4M-L: the [Luch manufacturer product listing](https://luchost.n4.biz/products) identifies the tank crew family and includes a real photograph. The [Unicont primary technical manual](https://unicont.com/marine_electronics/assets/components/devices/TPA-1007/TPA-1007_manual_tech_2_ru.pdf) gives the summer intercom set mass near 0.95 kg and wired communications role; its modern marine variant is a specification reference, not proof of a precise Soviet adoption date. [Original Cold War summer surplus](https://www.epicmilitaria.com/original-soviet-tanker-summer-helmet.html) supports the family being earlier than the campaign. No precise introduction year is invented. The wiring/connector in generated art is illustrative, not a wiring diagram.
- SSSh-94: [World War Helmets' photographed specimen examination](https://www.world-war-helmets.com/fiche/Casque-Russe-SSsh-94) identifies segmented steel construction and reports 1995 production; [Nordic Defence Review's direct examination/test account](https://nordicdefencereview.com/when-weight-equals-survival-inside-russias-heavy-assault-helmets/) reports the 1994 replacement. Hence the entry says mid-1990s. Reported assembled masses vary about 3.2–3.5 kg; 3.4 kg is a representative game mass. [Security training reference](https://chop-gard.ru/d/cpetssredstva_ispolzuyemyye_v_okhrannoy_deyatelnosti.pdf) describes pistol/fragment threats. The game does not extrapolate unusual test results into guaranteed rifle protection.
- Kiver-M: the [real security-provider reference, page 2](https://chop-gard.ru/d/cpetssredstva_ispolzuyemyye_v_okhrannoy_deyatelnosti.pdf) names and photographs Kiver-M separately from Kiver 4 and lists about 1.6 kg/Twaron. The [manufacturer website](https://www.fort.ru/) could not be fetched. No reliable introduction date or independently checked exact rating was established. `acquisitionProfile: historical-unverified`, `lootEligible: false`, `startEligible: false` are mandatory. `year: 1999` is catalog visibility only; no `introductionYear` is assigned. The conservative game tier is explicitly an abstraction. Reference photo resolution limits certainty about fine mounting hardware.
- Pilotka: the [CSS Museum artifact photograph](https://servicebattalion.ca/museum-artifact/cap-wedge-military-russian-pilotka/) and [Russian museum cotton cap record from the 1970s](https://ar.culture.ru/en/subject/pilotka-5) support the cotton folded-side construction. This is an older unbadged surplus item, not a claim of universal 1999 issue.
- Flora field cap: [photographed original collection and period chronology](https://www.russianwarrior.com/1998_Uniform_Eachday_summer.htm), with an [identified original surplus cap photograph](https://www.armysurplus.sk/ciapka-polna-flora-vsr-98-rusko-original/), supports circa-1998 horizontal organic Flora, eyelets and folded ear/neck flap. No digital EMR pattern is used.
- Military ushanka: the primary [GOST 1076-86 standard text](https://allgosts.ru/61/040/gost_1076-86) specifies insulated cloth/artificial fur construction. [Photographed original specimens](https://sovietuniform.com/soviet-military-ushanka-hat-history/) and [original Soviet surplus](https://ushanka.com/product/soviet-soldier-winter-hat/) inform appearance. The removable badge is absent in the art.
- Knit hats: [IWM's wool beanie photograph](https://shop.iwm.org.uk/products/navy-merino-wool-beanie-historic-hms-belfast) is a construction reference only. These are generic late-1990s-compatible garment reconstructions, without a named Russian issue-model, adoption date or documented specific Chechen provenance. The civilian hat is heavier with a cuff; the olive utility hat is fine-knit and uncuffed.

A period military camouflage ushanka could not be established from reliable dated references. The verified VKPO/EMR winter model belongs after this conflict; it was excluded rather than relabeled as 1999 equipment. Camouflage is represented by the justified Flora field cap. The existing civilian ushanka plus the new enlisted military construction cover distinct winter use cases.

## Unique locally saved images

All eight are built-in `image_gen` reference-guided original photorealistic reconstructions, 1536×1024, 3:2. Every requested object is fully visible; each uses military olive woven canvas, no people/mannequins/text overlays/false logos. Final files:

- `public/art/item-tsh4m-l.png`
- `public/art/item-sssh94-sfera-s.png`
- `public/art/item-kiver-m.png`
- `public/art/item-pilotka-olive.png`
- `public/art/item-cap-flora.png`
- `public/art/item-ushanka-military-grey.png`
- `public/art/item-beanie-charcoal.png`
- `public/art/item-beanie-surplus-olive.png`

All images were visually inspected after generation for model outline, materials, complete framing and distinguishing features. `headwear-image-manifest.json` records per-item reference URLs, original generated output path, copied file size, PNG dimensions, SHA-256, model details and honest visual-review limitations. All eight hashes are unique. Do not represent generated reconstructions as historical photographs or evidence of actual wartime possession.

The reference photos/PDF under `references/` are read-only research inputs. No third-party license to redistribute them is asserted; do not install them into `public/` or package them as game assets. Install only the eight newly generated `public/art` files, JSON data, prompt set and reference notes. The final image manifest explicitly says AI-generated reconstruction.

## Integration guidance

1. Merge `items.json` once into the owner's canonical equipment collection. All eight use the existing `head` slot. Root adds the `availabilityNote` field to the Item schema and rendering.
2. Merge `item-image-manifest-rows.json` into the canonical image manifest; retain full provenance and prompts under `docs/intelligence-expansion/`.
3. TSh-4M-L uses acquisition profile `tank-crew-headwear`; Sfera-S uses `steel-specialist-headwear`; Kiver-M uses `historical-unverified`. Root owns source-sensitive distribution. Ordinary clothing follows existing civilian/federal clothing pathways.
4. Never put `head` in TSh/cap/ushanka/beanie coverage. `protectionAtHit` defaults a falsy tier to 1, so `armorTier: 0` alone does not disable armor. All soft items have `protection: 0` and `coverage: []` to keep them out of ballistic calculations.
5. The TSh wired headset must not be counted as a standalone radio for Intelligence. It has no radio device type or electronic radio effect.
6. Use existing contain rendering everywhere. Owner verifies catalog/inventory/equipment/merchant/trading/loot DOM and final tests/build after installation. This subtask has not modified or tested live app source.

## Staging checks

`prepare-headwear.mjs` copied eight chosen built-in outputs locally and verified PNG signatures, every image 1536×1024, eight distinct SHA-256 values, eight exact canonical image mappings. JSON parse checks and duplicate IDs in active catalog also pass. Prompt set: `prompts.json`. Tool mode: built-in `image_gen`; no CLI/API fallback.
