# Merchant portrait package3

Prepared 13 October 2026. This package contains 32 new, individually generated fictional civilian portrait assets for the exact portrait-chunk-3.json roster. No runtime source was edited.

All 32 images were generated through separate built-in image_gen calls, copied unchanged from their generation destinations into public/art, and decoded/visually checked. The imagegen skill was read and followed. Existing NPC portrait realism was inspected before writing prompts. No portrait is repurposed for a second merchant; no external photograph or8-role image pool is used.

Each 1254×1254 PNG contains one distinct fictional adult with full head/hair/headwear and shoulders in frame. Faces differ in age, gender, face geometry, eyes, brows, hair, facial hair, complexion, clothing and expression. The descriptions were written separately for every merchant. Late-1990s civilian wool/cotton/leather clothing, plain olive-charcoal background, natural skin/cloth textures and restrained documentary lighting match the existing game. There are no logos, text, names, weapons, props, military insignia, modern MOLLE or modern tactical gear.

These are generated game illustrations, not documentary photographs of real merchants. Period plausibility does not authenticate a specific person or local outfit.

## Exact mappings

| Merchant/NPC ID | Local runtime portrait |
|---|---|
| vedeno-rare | /art/merchant-vedeno-rare.png |
| grozny-fuel | /art/merchant-grozny-fuel.png |
| grozny-vehicles | /art/merchant-grozny-vehicles.png |
| argun-fuel | /art/merchant-argun-fuel.png |
| argun-vehicles | /art/merchant-argun-vehicles.png |
| gudermes-fuel | /art/merchant-gudermes-fuel.png |
| gudermes-vehicles | /art/merchant-gudermes-vehicles.png |
| shali-fuel | /art/merchant-shali-fuel.png |
| shali-vehicles | /art/merchant-shali-vehicles.png |
| urus-fuel | /art/merchant-urus-fuel.png |
| urus-vehicles | /art/merchant-urus-vehicles.png |
| achkhoy-fuel | /art/merchant-achkhoy-fuel.png |
| achkhoy-vehicles | /art/merchant-achkhoy-vehicles.png |
| slep-fuel | /art/merchant-slep-fuel.png |
| slep-vehicles | /art/merchant-slep-vehicles.png |
| nazran-fuel | /art/merchant-nazran-fuel.png |
| nazran-vehicles | /art/merchant-nazran-vehicles.png |
| tolstoy-fuel | /art/merchant-tolstoy-fuel.png |
| tolstoy-vehicles | /art/merchant-tolstoy-vehicles.png |
| chervlennaya-fuel | /art/merchant-chervlennaya-fuel.png |
| chervlennaya-vehicles | /art/merchant-chervlennaya-vehicles.png |
| shelkovskaya-fuel | /art/merchant-shelkovskaya-fuel.png |
| shelkovskaya-vehicles | /art/merchant-shelkovskaya-vehicles.png |
| kurchaloy-fuel | /art/merchant-kurchaloy-fuel.png |
| kurchaloy-vehicles | /art/merchant-kurchaloy-vehicles.png |
| roaming-provisions | /art/merchant-roaming-provisions.png |
| roaming-clothing | /art/merchant-roaming-clothing.png |
| city-food | /art/merchant-city-food.png |
| city-medical | /art/merchant-city-medical.png |
| city-clothing | /art/merchant-city-clothing.png |
| city-surplus | /art/merchant-city-surplus.png |
| city-cargo | /art/merchant-city-cargo.png |

## Provenance and verification

merchant-portrait-manifest.json records the exact canonical NPC mapping, filename, full individual prompt, generation origin, date, size and SHA256 for every image. portrait-jobs.json preserves the submitted prompt set. generation-log.json records the selected original generated files. Generated pixels were copied unchanged; resized contact sheets are QA proofs only.

Validation passed: 32 requested images, 32 successful PNG decodes, 32 distinct paths, 32 distinct NPC IDs and 32 distinct SHA256 hashes; all 1254×1254. Total bytes: 77,169,000. All 32 were visually reviewed at 384 px and 80 px—the provided qa-all32-80px.png represents actual small avatar size. Five six-image review sheets and a final two-image review sheet are retained. No third-party photograph was packaged and no external attribution is needed. Built-in image_gen/OpenAI generation provenance is explicit in the manifest.

## Owner integration

Copy the 32 public/art PNGs into the active project and merge this manifest into canonical avatar mappings by NPC ID. The portraits cover Vedeno private contact, 12 fuel/vehicle town pairs, 2 named roaming sellers and 5 city roaming roles. Do not map only by merchant role: every NPC ID has its own portrait path. Keep complete square aspect ratio and avoid clipping faces. The project owner handles the existing marketplace listing/detail/trading UI and actual browser regression tests; this bounded package does not claim those tests are complete.


## Cross-library correction

Only achkhoy-fuel was replaced after the project owner identified similarity to shali-firearms at card size. A separate full built-in generation created an entirely new stocky 66-year-old, clean-shaven man with a broad face, small round spectacles, sparse pale ginger-gray hair, wide low nose, ruddy freckled cheeks and a charcoal wool roll-neck. The former beard/balding identity was not edited. The original image and original prompt/hash/generation record are retained under discarded/ and excluded from public/art. Current hashes, manifest, generation log, portrait job, relevant six-image sheet and all 32 at 80 px sheet were updated. New full image and comparison with shali-firearms were visually reviewed;32 active paths/hashes still pass.
