# Vehicle model research and asset handoff

Verified 13 October 2026. This package contains three researched catalog records and three generated images. It changes no runtime source. The parent implementation owns persistent vehicles, acquisition, travel, fuel, cargo, ride events, interfaces and final integration tests.

## Selected models and specification boundaries

| Canonical ID | Exact configuration | Fuel and tanks | Total seats | Published road maximum | Game average | Game fuel allowance |
|---|---|---|---:|---:|---:|---:|
| vehicle-gaz66 | GAZ-66-01, canvas-covered cargo bed, no winch | Gasoline, 210 L | 2 | 90 km/h | 32 km/h | 0.34 L/km |
| vehicle-uaz452 | Early UAZ-452V passenger minibus | Gasoline, 56 + 30 L | 11 | 95 km/h | 34 km/h | 0.20 L/km |
| vehicle-btr80 | Standard diesel BTR-80 with original small turret | Diesel, 150 + 150 L | 10 | 80 km/h | 30 km/h | 0.55 L/km |

Seats include the driver and other crew. GAZ seating means two cab seats; no cargo-bed benches are assumed. UAZ-452V has ten passengers plus the driver. BTR-80 has three crew plus seven dismounts. Guest capacity must subtract existing occupants.

Average speeds, terrain factors, fuel allowances, prices and rarity are gameplay choices. They are not historical operating guarantees.

### GAZ-66-01

The [1982 GAZ factory operation manual](https://djvu.online/file/vbsoIioNmarDp) supplies the selected configuration: 3470 kg curb mass without winch, 2000 kg cargo, 5805 × 2322 mm and 2520 mm canvas height. Its 24 L/100 km control test is at a steady 60 km/h under favorable conditions and is explicitly not an operating norm. The game uses a higher allowance. [GAZ museum history](https://museum.gaz.ru/history/gaz-history/) places the family in production in 1964; the specific configuration is supported by the 1982 manual. Other configurations have different published lengths and consumption figures.

### UAZ-452V

The [1973 technical book](https://ru.djvu.online/file/1aDKay7XQkTqc), including the physical tables and Fig. 3 photograph, establishes this passenger variant: 1870 kg curb, 2695 kg full mass, 4360 × 1940 × 2090 mm and eleven total seats. The 50 kg full-seating luggage allowance is a conservative game choice, not a separate manufacturer payload rating.

Exact production milestones conflict: the technical book says 1969, while a [UAZ factory newspaper](https://life.uaz.ru/upload/iblock/223/223e6f927e2dfaa7b8f0eb279295455d.pdf) gives late 1967 and a [contemporary August 1967 report](https://www.zr.ru/archive/zr/1967/08/rodinie-k-iubilieiu) already describes the vehicle. No exact introduction year is asserted. A [1998 MVD fuel-norm annex](https://base.garant.ru/182900/f7ee959fd36b5699076b35abf4f52c5c/) lists 17 L/100 km for the relevant family; its directly opened page restricted access, so the search-indexed norm is supporting context, not a factory test.

### BTR-80

The [5903-0000010 TO technical description](https://djvu.online/file/y9h2kHtzmqE3v) gives 48 L/100 km highway consumption, 20–40 km/h average dirt-road speed, ten seats, 7700 × 2900 mm, and 2410 mm height at full mass. It gives 13,600 kg full/combat mass, not curb mass. The staged 12,600 kg curb field is expressly an unloaded gameplay estimate; it must remain labeled as such.

The mirror's claimed 1985 date is not accepted as the sixth edition's date. A [U.S. Army photograph dated 7 November 1987](https://commons.wikimedia.org/wiki/File:BTR-80_DA-ST-89-06586.JPEG) independently establishes period existence. The static turret identifies the standard model; no operation, weapon looting or amphibious travel is included.

## Images, references and licensing

All final images are 1536 × 1024 generated full-size vehicle photographs on military olive canvas. All were opened from the final saved files and inspected. Each image has a distinct SHA-256 hash in asset-audit.json.

| Final filename | Reference photographs | Attribution treatment |
|---|---|---|
| item-vehicle-gaz66.png | [IWM Duxford cargo truck](https://commons.wikimedia.org/wiki/File:GAZ_66_Two-Ton_Truck,_Duxford_2024-06-29.jpg), [GAZ cab/chassis](https://commons.wikimedia.org/wiki/File:GAZ_66.jpg) | Andrew Bone / Anders Bot, CC BY 2.0; Asterion, CC BY-SA 3.0. Final asset conservatively retains CC BY-SA 3.0 attribution. |
| item-vehicle-uaz452.png | [1973 technical book, Fig. 3](https://ru.djvu.online/file/1aDKay7XQkTqc) | Generated reconstruction; original scan is reference only and is not redistributed. No open license is asserted for the book scan. |
| item-vehicle-btr80.png | [Kuzmin exterior](https://commons.wikimedia.org/wiki/File:Moscow_OMON_BTR-80_(1).jpg), [Kuzmin rear](https://commons.wikimedia.org/wiki/File:Moscow_OMON_BTR-80_(8).jpg), [1987 U.S. Army photo](https://commons.wikimedia.org/wiki/File:BTR-80_DA-ST-89-06586.JPEG) | Vitaly V. Kuzmin, CC BY-SA 4.0; U.S. Army public domain. Final asset conservatively retains CC BY-SA 4.0 attribution. |

The GAZ image uses a canvas cargo body rather than the KUNG box shown by the secondary reference. The UAZ image uses the glazed passenger body rather than an ambulance or cargo van. The final BTR image corrects initially open rear hatches and an extra forward tube; it now has closed hatches and exactly two turret barrels.

The complete generation prompts and targeted BTR edit are in image-prompts.json. Generated source paths, licenses, changes, references, dimensions and hashes are in asset-manifest.json and item-image-manifest.json. Install only the final public/art images and attribution documentation. Do not ship references/ scans or originals as game assets.

## Integration and verification

All three records use category Vehicle, weight zero, nonPortable=true, no equipment slot, lootEligible=false and startEligible=false. Actual mass remains in vehicleSpec. Gasoline models reuse fuel; BTR-80 uses fuel-diesel. These records must be acquired through the dedicated vehicle ownership channel rather than the ordinary item merchant or loot pools.

GAZ is uncommon military cargo equipment; UAZ is a period passenger vehicle; BTR-80 is rarity 6, specialist-only and restricted to credible secured military provenance. No vehicle is promised to every dealer.

Staging verification passed: exact IDs, unique filenames/hashes, valid PNG signatures, dimensions, nonportable flags, fuel mappings and reference maximum speeds separate from gameplay averages. Actual browser rendering, gameplay connectivity, type checks, lint, tests and production build remain with the parent implementation.
