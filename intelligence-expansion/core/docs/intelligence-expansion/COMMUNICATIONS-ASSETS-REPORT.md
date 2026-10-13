# Communications assets and model research

Prepared 13 October 2026. This bounded task staged records, generated assets and source notes. It made no edits to the actual game source.

| ID | Variant | Weight | Rarity / price | Image |
|---|---|---:|---|---|
| nokia-5110 | Original 1998 Nokia 5110, GSM 900 | 0.170 kg | 2 / 700 rubles | public/art/item-nokia-5110.png |
| startac-80 | 1997 Motorola StarTAC 80, GSM 900 | 0.112 kg | 3 / 1100 rubles | public/art/item-startac-80.png |
| gp300-vhf | Motorola Radius GP300, VHF 146–174 MHz, 16-channel, no display/keypad | 0.509 kg | 3 / 900 rubles | public/art/item-gp300-vhf.png |

All use the existing Communications category and utility slot. Weights are physical specifications; prices and rarity are game balance choices. No free starting grant, batteries, charging or repair simulation. The existing Portable receiver remains a separate receive-only record.

The [Nokia museum artifact record](https://www.mobilephonemuseum.com/phone-detail/nokia-5110) verifies April 1998, 170 g and the physical design. The [Nokia manufacturer user guide mirror](https://www.mobilgyujtemeny.hu/letolt/User%20manual/Nokia/nokia_5110_usermanual_en.pdf) describes GSM operation and the lack of guaranteed connections.

The [StarTAC 80 museum artifact record](https://www.mobilephonemuseum.com/phone-detail/startac-80) verifies 1997, 112 g and GSM 900. The selected European GSM version avoids conflation with US analog AMPS, DCS 1800 and later dual-band variants. Its LCD is in the lower body; the upper lid contains the earpiece.

The [Motorola product-sheet mirror](https://www.omnific.com.au/attached_files/gp300sheet.pdf) specifies channels, scan support, VHF variants, 140 × 59 × 42 mm and 509 g. The [March 1994 manufacturer service manual mirror](https://www.manualslib.com/manual/3985718/Motorola-Gp300.html) and [manufacturer parts catalog](https://www.repeater-builder.com/motorola/parts-catalogs/gp300-parts-catalog.pdf) support period existence and original construction. The [Philippine NTC government type-acceptance list](https://region4b.ntc.gov.ph/wp-content/uploads/2022/01/RCE_12312021.pdf) search index records Radius GP300 VHF acceptance on 19 November 1991; direct PDF access returned 403. The 1991 introduction metadata denotes known existence, not a precisely established global launch date.

These references verify devices, not widespread combatant issue in Chechnya. Limited city civilian phone resale and imported professional/surplus radios are explicit game-design inferences. GSM calls require surviving cellular infrastructure. GP300 scans are limited to compatible programmed analog VHF channels; it does not decrypt, hop across bands or receive every military transmission.

All final images were produced with built-in image_gen, informed by inspected real artifact photographs. They are original generated illustrations rather than archival photos. Device images are 1536 × 1024 with whole items visible on military olive woven canvas. Prompts, reference URLs, rights notes, image dimensions and SHA256 hashes are recorded in the accompanying JSON files. The first GP300 output had invented front indicator lights; a targeted edit removed those lights.

Museum and reseller reference photos have no stated reusable image license and were used for research only. Do not package the references directory. Final runtime assets are exclusively the generated files under public/art.

An additional distinct scene, public/art/traffic-foreign-volunteers.png, shows three fictional adults in practical period coats and headwear discussing a forest route, with two lowered/slung AKM-type rifles. No flags, propaganda, Western arms, combat or injuries. [Human Rights Watch eyewitness interviews](https://www.hrw.org/reports/2000/russia_chechnya2/Rusch004-02.htm) describe foreign/non-Chechen fighters at Alkhan-Yurt in late November 1999. The illustrated Vedeno/Shatoy setting and individuals are fictional inferences, not a documented incident.

Verification: three unique canonical IDs and item image paths; four distinct final hashes; all four final files are nonempty 1536 × 1024 PNGs. All final outputs were visually inspected. No game runtime or production-build verification is claimed by this asset task; the primary agent owns integrated schema, distribution, Intelligence behavior, save/load, UI checks and tests.

Integration: copy the four final public/art files; merge item-image-manifest rows and the encounter/art-job rows into the established canonical manifests. Save the source notes, prompts, validation and this report under project docs. Follow integration-notes.json for capabilities and contextual distribution recommendations.