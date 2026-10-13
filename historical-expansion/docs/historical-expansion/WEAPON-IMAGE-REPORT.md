# Historical weapon image sourcing and verification

All 15 requested weapon models have unique local assets. Nine are sourced photographs and six are realistic illustrations generated using the built-in image_gen tool. No broken paths or unrelated placeholders remain in the selected asset set.

| Catalog ID | Exact selected model / visual review | Type | File | Rights |
|---|---|---|---|---|
| 9a91 | 9A-91 in 9×39mm, 20-round box magazine and folded stock; source includes optional optic and cartridge placard. | photograph | `public/art/item-9a91.jpg` | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| borz | Chechen local Borz in 9×18mm with forward magazine, crude receiver and extended folding stock. | generated-illustration | `public/art/item-borz.png` | [CC BY-SA 3.0 (reference-based illustrative adaptation)](https://creativecommons.org/licenses/by-sa/3.0/) |
| cz75 | 1977 original short-rail CZ75 pre-B in 9×19mm, 15-round configuration; complete cutout. | photograph | `public/art/item-cz75.png` | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| kedr | PP-91 Kedr, 9×18mm, 30-round magazine and folded original stock; 1994 mark visible. | photograph | `public/art/item-kedr.jpg` | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| klin | PP-9 Klin in 9×18mmPMM with 30-round magazine and extended stock; internal reinforcement is not visually claimed. | generated-illustration | `public/art/item-klin.png` | Project-generated artwork; no third-party source image used |
| nagant1895 | Standard M1895 revolver, barrel/cylinder/ejector/grip complete; Fort Lewis museum exhibit. | photograph | `public/art/item-nagant1895.jpg` | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| ots14 | OTs-14 Groza-4 in 9×39mm with compact 20-round magazine, light assault foregrip and no grenade launcher. | generated-illustration | `public/art/item-ots14.png` | Project-generated artwork; no third-party source image used |
| pm63 | Polish PM-63 RAK in 9×18mm with 25-round magazine, extended stock, front grip and spoon-shaped slide projection. | generated-illustration | `public/art/item-pm63.png` | Project-generated artwork; no third-party source image used |
| ppsh41 | Complete PPSh-41 wooden stock, perforated barrel shroud and uncut 71-round drum; exhibit photograph. | photograph | `public/art/item-ppsh41.jpg` | Public domain |
| skorpion | vz.61 in 7.65mm/.32ACP with long 20-round magazine and folded wire stock; full silhouette. | photograph | `public/art/item-skorpion.jpg` | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| sks | Soviet fixed 10-round SKS, two complete views of the same museum object. | photograph | `public/art/item-sks.jpg` | Public domain |
| sr1 | Early SR-1 Vektor in Russian 9×21mm with 18-round magazine; corrected small grip safety, oval guard and no rail/manual release. | generated-illustration | `public/art/item-sr1.png` | Project-generated artwork; no third-party source image used |
| sr2 | Original early SR-2 Veresk in Russian 9×21mm with 30-round magazine, folded top stock and no later folding front grip/rails. | generated-illustration | `public/art/item-sr2.png` | Project-generated artwork; no third-party source image used |
| tt33 | Soviet/Tula TT-33, 1937-production example; original eight-round grip magazine and star grips. | photograph | `public/art/item-tt33.jpg` | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| walther-p38 | Complete P38 with exposed front barrel, open-top slide and ribbed grip. | photograph | `public/art/item-walther-p38.jpg` | [CC BY-SA 3.0](http://creativecommons.org/licenses/by-sa/3.0/) |

## Provenance and reproduction

`weapon-image-provenance.json` records filename, runtime path, model review, creator, source URL, chosen license, attribution, changes, dimensions, bytes and SHA256. `catalog-image-map.json` supplies the 15 ID-to-path mappings. `WEAPON-IMAGE-CREDITS.md` contains human-readable attributions. `image-prompts.json` stores all built-in generation prompts, including the targeted early SR-1 correction.

All source photo rights were read from their individual Commons description pages and imageinfo metadata. The SKS photo is released by copyright owner Armémuseum into the public domain; the PPSh photo is a United States Marine Corps federal-government photograph by CPL D.A. Haynes. CC0, CC BY and CC BY-SA records are retained individually. The 9A-91 uses the explicitly stated CC BY-SA 3.0 choice. Borz uses Andrey/Andrew Butko’s CC BY-SA 3.0 museum image as a silhouette reference and its illustrative adaptation retains that license. No licensed image is described as licensed merely because it depicts an old firearm.

Original image downloads were intermittently rate limited by the Commons original-file CDN. Authorized official display-size thumbnails supplied by the Commons API were used where available; they preserve complete image composition, and this server-side resampling is recorded in the manifest. No asset relies on a remote URL at runtime.

## Rejected candidates

- PPSh41 right-side photo: original drum cropped at the image edge; replaced by the complete USMC exhibit photograph.
- Tokarev filename IMG6551: file title says TT33 but its caption says TT30; replaced by a clearly identified Soviet Tula1937 TT33 photograph by Michael Tsay.
- Nagant noBG candidate: source filename refers to M1894; replaced by explicitly identified full M1895 Fort Lewis museum photograph.
- Kedr PNG from a fandom site: unsupported public-domain rationale and absent author; replaced by Vitaly V. Kuzmin’s licensed own photograph.
- Groza light-assault photograph: third-site watermark and unclear source/variant identity; replaced by a modern Groza-4 illustration showing a compact 20-round9×39 magazine, foregrip and no grenade launcher.
- PM-63 photograph: short magazine does not represent the requested 25-round configuration; replaced by a dedicated25-round illustration. No 10-round assertion is retained.
- SR-1/SR-2 Commons gallery images generally show modernized variants; not substituted for the selected original variants. Early SR-1 artwork was refined to remove a large modern grip-safety paddle, squared tactical trigger guard and an invented manual release lever.

Rejected and private research candidates remain only in the staging `references` folder, outside the 15 selected `public/art` assets. Do not package that folder as game assets.

## Actual verification

All 15 final images were visually inspected through image-generation output or local image decoding. Each complete barrel, stock, grip and magazine is visible, including folded stocks where appropriate. The generated illustrations are model-specific depictions, not technical or archival photographs. The museum SKS file contains two complete views of the same item; the 9A-91 source photograph includes an optional optic and a cartridge placard, which must not automatically grant equipment or ammunition.

`weapon-image-audit.json` records 15 unique paths, 15 distinct SHA256 hashes, 15 valid non-empty image files, dimensions, nine photographs, six illustrations, and zero missing files. A repeatable Node integrity check is provided as `audit-weapon-images.mjs`. Browser validation of the main catalog/inventory/trade rendering and final contain CSS belongs to the integration verification; no browser result is claimed in this asset-only report.

## Limitations

The six illustrations are newly created approximations of documented external model features. They do not prove conflict-specific use or certify invisible cartridge/chamber geometry. World availability, stats and date/faction gating remain the main catalog implementation’s responsibility. All six are clearly labeled generated-illustration in provenance. Every requested image has been sourced or generated successfully.
