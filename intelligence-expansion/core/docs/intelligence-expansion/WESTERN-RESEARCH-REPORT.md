# Western firearms and ammunition — research and asset preparation

Verified 13 October 2026. The active catalog contained none of the seven requested Western models. Only 5.56×45 and .45 ACP were missing; existing 9×19 is reused for P226, 92FS and G17. No magazine inventory items were added.

Each new item has a unique generated 1536×1024 reconstruction on military olive woven canvas. The reference photographs were inspected before generation. They establish physical features, not local deployment. Research photographs remain in the staging references folder and must not be installed in runtime public assets.

| ID | Variant | Cartridge / feed | Primary history source |
|---|---|---|---|
| m16a2 | M16A2 · fixed-stock rifle | 5.56×45 mm NATO / 30 | [Colt production began in June 1983; the Army first unit was equipped in January 1987. US service chronology does not establish Chechen use.](https://asc.army.mil/docs/wsh2/1989-wsh.pdf) |
| m4a1 | M4A1 · early polymer-handguard carbine | 5.56×45 mm NATO / 30 | [The US Army states that SOCOM used M4A1 carbines from 1994. The selected polymer handguard and fiberlite stock fit the early period.](https://www.army.mil/article/126553/beefier_carbines_en_route_to_soldiers) |
| colt723 | Colt Model 723 · A1 field-sight carbine | 5.56×45 mm NATO / 30 | [A first-person account records issue of a factory-new Model 723 in late 1988. The exact first production year was not verified; introductionYear is omitted.](https://media.bravocompanymfg.com/entry/the-sucd-hunter-carbine) |
| m1911a1 | M1911A1 · WW2 USGI pattern | .45 ACP · 11.43×23 mm / 7 | [NHHC dates the M1911A1 improvements and adoption to 1926. The selected image depicts the WW2 USGI pattern.](https://www.history.navy.mil/our-collections/artifacts/arms-and-ordnance/small-arms/handguns/45-caliber-M1911A1-pistol-Moitoret.html) |
| p226 | SIG Sauer P226 · classic unrailed 9 mm | 9×19 mm Parabellum / 15 | [The manufacturer’s 40th anniversary in 2024 places P226 introduction in 1984.](https://www.sigsauer.com/blog/sig-sauer-to-celebrate-the-40th-anniversary-of-the-p226-in-2024) |
| beretta92fs | Beretta 92FS · black unrailed 9 mm | 9×19 mm Parabellum / 15 | [The FS slide-retention change belongs to the late-1980s F/FS transition. Exact introduction timing was not established from dependable primary material; introductionYear is omitted.](https://www.beretta.com/content/dam/beretta-usa/user-manuals/90_Series_Manual.pdf) |
| glock17 | Glock 17 · Generation 2 | 9×19 mm Parabellum / 17 | [The manufacturer specifies Generation 2 production from 1988 through 1998; that generation is selected for 1999.](https://eu.glock.com/en/Newsletter/Evolution-of-GLOCK17) |

Model 723 and 92FS introductionYear numbers are omitted because exact variant introduction timing was not established. Their game gate is 1999; this does not assign them to an ordinary 1999 faction. Weapon weights are approximate configuration values; carried ammunition adds mass separately. Later M4A1 heavy-barrel specifications were not copied into the early configuration.

Every Western weapon has rarity 6 and the western contextual acquisition profile. The recommended eligible private black-market aggregate probability is 0.0015 per draw (0.15%), at most one weapon. Ordinary loadout, container, merchant and surplus contexts must have zero probability. These are game probabilities, not measured historical frequencies. The primary agent integrates and tests the actual generator.

No dependable exact-model 1999 Chechen use was verified. Generic M16 reports, worldwide availability and criminal circulation do not justify ordinary Chechen, foreign-volunteer or Russian Spetsnaz assignment. [Small Arms Survey 2001](https://www.smallarmssurvey.org/sites/default/files/resources/Small-Arms-Survey-2001-Chapter-05-EN.pdf) supports general illicit/private acquisition mechanisms; it does not prove these individual weapon transfers.

| Runtime asset | Inspected photographic reference |
|---|---|
| /art/item-m16a2.png | [BwVC / BICC SALW Guide](https://salw-guide.bicc.de/en/weapon/view/27/ar-15-m16-m4) |
| /art/item-m4a1.png | [Colt Manufacturing; period stock cross-checked against BCM/Larry Vickers photograph](https://www.colt.com/timeline/) |
| /art/item-colt723.png | [Bravo Company Manufacturing / Larry Vickers](https://media.bravocompanymfg.com/entry/the-sucd-hunter-carbine) |
| /art/item-m1911a1.png | [The National WWII Museum; gift in memory of Wallace C. Strobel2016.189.001](https://www.nationalww2museum.org/war/articles/spoils-war-wallace-c-strobel-collection) |
| /art/item-p226.png | [Rama; Musée de la Gendarmerie vaudoise/Morges photograph](https://commons.wikimedia.org/wiki/File:SIG_P226_img_1624.jpg) |
| /art/item-beretta92fs.png | [Beretta Defense](https://www.berettadefense.com/products/92fs-bdt/) |
| /art/item-glock17.png | [GLOCK GmbH](https://eu.glock.com/en/Newsletter/Evolution-of-GLOCK17) |
| /art/item-556x45.png | [BwVC / BICC SALW Guide](https://salw-guide.bicc.de/en/ammunition/view/4/556-x-45mm-223-remington) |
| /art/item-45acp.png | [GECO / RWS GmbH](https://geco-ammunition.com/en/ammunition/products-overview/pistol-revolver-cartridges/geco-full-metal-jacket-pr/geco-45-auto-full-metal-jacket-149g) |

The P226 reference is Rama’s museum photograph under [CC BY-SA 2.0 France](https://creativecommons.org/licenses/by-sa/2.0/fr/). The generated adaptation conservatively retains that license and attribution. Other reference photographs are not redistributed. All final assets are explicitly generated reconstructions. The final Beretta edit removed a malformed grip emblem; the M4A1 edit corrected the early fiberlite stock.

All nine PNG signatures, dimensions, nonzero byte sizes, unique SHA-256 hashes and canonical paths were checked. Every final image was inspected for model geometry, complete object visibility and olive canvas. Production interface checks, full tests and distribution experiments remain part of primary integration; this asset stage does not claim those checks have passed.

Integration inputs: items.json, item-image-manifest.json, asset-manifest.json, research.json, image-prompts.json, art-jobs.json, rarity-recommendations.json and public/art/item-*.png. No runtime source was modified by this asset agent.
