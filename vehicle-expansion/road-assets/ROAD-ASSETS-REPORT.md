# Road-event and diesel asset package

Prepared 13 October 2026. This package supplies five generated assets for the persistent travel/vehicle expansion. No actual game code or source assets were changed by this bounded task.

| Art job ID | Final runtime path | Depiction |
|---|---|---|
| road-vehicle-obstruction | /art/road-vehicle-obstruction.png | Cream Lada 2106 waiting behind a simple timber barrier |
| road-vehicle-breakdown | /art/road-vehicle-breakdown.png | Pale-blue Lada 2106 stopped with bonnet raised, intact body and wheels |
| road-abandoned-vehicle | /art/road-abandoned-vehicle.png | Original olive UAZ-469 apparently deserted beside a repair yard |
| road-civilian-ride | /art/road-civilian-ride.png | Windowed UAZ-452 passenger van with civilian driver and traveler discussing a ride |
| item-fuel-diesel | /art/item-fuel-diesel.png | Isolated steel jerrycan on olive canvas, illustrative diesel commodity |

All five are unique 1536 × 1024 PNG files, generated with the built-in image_gen tool. Each complete vehicle/container and the road-scene participants remain visible. The scenes use the existing muted olive/charcoal photographic-painterly game style. The diesel item uses military olive canvas. No combat, explosions, injuries, propaganda, insignia, text overlays or watermarks were introduced.

## Existing-art audit

The current petrol item image was inspected: it depicts a small bottle, so the metal diesel can is distinct. Existing private-car and repair-crew illustrations were inspected; they do not show the four newly requested situations. Dedicated new road images were therefore generated. Existing mine/weather/patrol art was not altered.

## Reference research

[Lada 2106 museum artifact photograph](https://commons.wikimedia.org/wiki/File:Red_Lada_2106_emergency_service_vehicle_at_the_Car_and_Communication_Museum_in_Finland.jpg), Jan-Erik Finnberg, CC BY 2.0, informed the four round headlights, paired surrounds, chrome grille and bumpers. The [Tolyatti public-library manufacturer chronology](https://vazbook.libavtograd.ru/vaz-2106/04) supports the 1976 production era. The Finnish emergency-service lightbar was deliberately excluded from the fictional civilian cars.

[UAZ manufacturer history](https://www.uaz.ru/blog/news/yubilej-goda-na-uaze) distinguishes the original 1972 UAZ-469 from later renamings and the post-1999 Hunter. [Distributor survivor photographs](https://uaz.cz/en/gallery/history/vehicles/uaz/uaz-469) were inspected for the original body, grille, canvas roof, windshield and exposed hinges. Modern restoration accessories were excluded.

[UAZ factory historical account](https://life.uaz.ru/upload/iblock/223/223e6f927e2dfaa7b8f0eb279295455d.pdf) identifies the passenger version before 1999; its primary indexed extract was reviewed after the direct PDF fetch timed out. [Ludovic Hirlimann’s passenger UAZ photograph](https://commons.wikimedia.org/wiki/File:Soviet_UAZ_mini-van.jpg), CC BY-SA 2.0, and the [model-family distributor gallery](https://uaz.cz/en/gallery/history/vehicles/uaz/uaz-452) were inspected. The ride scene uses a windowed passenger body, rather than the cargo van. A separately identified 1979 survivor photo had modern lamps and uncertain original body details; those details were rejected and it was not the sole guide.

[Olga Kravets / NOOR’s Vedeno woodland photograph](https://shop.noorimages.com/all/grozny-nine-cities-forest), dated November 2013, was inspected as a geographic and seasonal guide. It supports bare deciduous woodland and mist, not the historical existence of particular roads, buildings or events in 1999.

An [identified surviving metal-can photograph](https://prom.ua/p1936799931-kanistra-zheleznaya-kanistra.html) was inspected for the stamped reinforcement ribs, welded seams, handle and cap construction. It is a general period container reference, not proof of a specific factory or production year.

Full photo URLs, provenance, rights and limits are preserved in references.json. Source photos were research-only; generation used new descriptive prompts, without supplying third-party photographs as edit targets. Do not copy the references directory into public assets.

## Fictional and quantity limits

These are fictional road-event reconstructions, not archival incident photographs. Model identity was researched separately from terrain. Contemporary photographs of surviving vehicles do not establish specific 1999 combat deployment. No exact historical incident, automatic ride acceptance or free vehicle ownership is claimed.

The diesel picture depicts an illustrative 20-litre metal can. The canonical fuel-diesel commodity remains ONE LITRE per trade unit. The illustration grants no 20-litre fuel reward, container item, extra capacity or weight. No quantity numbers or fill gauge appear in the picture.

## Verification and integration

All five final PNG headers, 1536 × 1024 dimensions, nonempty file sizes and SHA256 hashes were checked. Their hashes differ from one another and from other existing canonical images. Final local image pixels were visually reviewed for subject correspondence and full framing. No replacement or correction iteration was needed.

Merge art-jobs.json with the existing art pipeline overrides and fuel-item-manifest.json with the canonical item-image manifest. Copy the five files under public/art into the project. Save provenance-manifest.json, references.json, image-prompts.json, validation.json and this report in project docs. Preserve image containment and aspect ratio in the existing UI.

The primary agent owns code integration, event dispatch, vehicle mechanics, fuel quantity, runtime interface checks and production/test verification. No integrated runtime verification is claimed by this asset package.