# Combat recordings and licensing

Seventeen new local PCM WAV excerpts are ready for integration. This asset task does not edit the live game's runtime, resolve damage, change ammunition consumption, or claim that browser playback has already been tested. The existing six gunshot files remain untouched. All new audio comes from actual recordings, with explicit commercially redistributable primary-page licenses. No generated or synthesized audio, copyrighted game or film rips, remote runtime streaming, or unrelated placeholder sounds are included.

The MP5 source was recorded by its credited author for an independent production and separately released by that author under CC0. It is original blank-fire recording, not extracted audio from the completed film. Every public runtime path appears in `combat-effects-manifest.json` and `public/audio/combat/effects-manifest.json`; source-page evidence and original MP3 renditions remain in the staging package. Copy the WAV files and manifests into the game, and keep the required CC BY credits in its existing recording-credits UI and third-party notices.

## Source and role inventory

| Local filename | Recorded source | Creator | License | Intended integration |
|---|---|---|---|---|
| grenade-detonation.wav | [M67 fragmentation grenade explosion](https://freesound.org/people/qubodup/sounds/67473/) | US government recording; Iwan Gabovitch / qubodup excerpt | CC0 1.0 | RGD-5 detonation class reconstruction |
| rocket-launch.wav | [BGM-71 TOW launch](https://freesound.org/people/qubodup/sounds/67542/) | US government recording; qubodup excerpt | CC0 1.0 | Recorded rocket/guided launch class |
| rocket-impact.wav | [Explosive ordnance detonation](https://freesound.org/people/qubodup/sounds/162265/) | US government recording; qubodup excerpt | CC0 1.0 | Separate heavy explosive impact class |
| mortar-launch.wav | [M120/Soltam K6 120 mm firing](https://freesound.org/people/qubodup/sounds/854477/) | US government recording; qubodup excerpt | CC0 1.0 | Same-caliber 120 mm mortar launch class for Sani |
| mortar-impact.wav | [M224 impact at medium distance](https://freesound.org/people/Nanashi/sounds/426164/) | Nanashi | CC BY 4.0 | Distinct recorded mortar impact class |
| grenade-launch.wav | [M203 firing](https://freesound.org/people/qubodup/sounds/162401/) | US government recording; qubodup excerpt | CC0 1.0 | Individual grenade launcher launch class |
| grenade-impact.wav | [Propelled grenade explosion](https://freesound.org/people/qubodup/sounds/162363/) | US government recording; qubodup excerpt | CC0 1.0 | Separate grenade round detonation |
| automatic-grenade-shot.wav | [Mk 19 automatic grenade launcher](https://freesound.org/people/qubodup/sounds/182792/) | US government recording; qubodup excerpt | CC0 1.0 | One recorded launch pulse for AGS class |
| heavy-mg-shot.wav | [.50 caliber MG](https://freesound.org/people/qubodup/sounds/239138/) | US government recording; qubodup excerpt | CC0 1.0 | One recorded heavy-machine-gun discharge |
| machine-gun-shot.wav | [Machine gun single shot, likely M240](https://freesound.org/people/qubodup/sounds/854347/) | US government recording; qubodup excerpt | CC0 1.0 | Separate light/general-purpose machine-gun class |
| sniper-shot.wav | [GA Precision M40A6 shot](https://freesound.org/people/qubodup/sounds/855602/) | US government recording; qubodup excerpt | CC0 1.0 | Precision/sniper rifle class |
| mp5-shot.wav | [MP5A3 firing blanks in doorway](https://freesound.org/people/Franki-01234/sounds/201667/) | Franki-01234 | CC0 1.0 | One recorded MP5-family discharge |
| weapon-cycle.wav | [Barrett M82A1 charging handle](https://freesound.org/people/qubodup/sounds/855598/) | US government recording; qubodup excerpt | CC0 1.0 | Mechanical cycle action class |
| weapon-reload.wav | [Glock 19 reload](https://freesound.org/people/Fr3yr/sounds/100803/) | Fr3yr | CC BY 3.0 | Mechanical handling during internal-capacity reload |
| weapon-dryfire.wav | [Glock dry-fire](https://freesound.org/people/NASTYUSHKA/sounds/758940/) | NASTYUSHKA | CC BY 4.0 | Empty firearm click |
| ppsh-shot.wav | [PPSh-41 recording](https://freesound.org/people/Lubini/sounds/338323/) | Lubini | CC BY 4.0 | Single discharge derivative of already bundled SMG source |
| m16-single-shot.wav | [M16 rifle recording](https://freesound.org/people/qubodup/sounds/238916/) | US government recording; qubodup excerpt | CC0 1.0 | Single discharge derivative of already bundled rifle source |

License links: [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Each manifest row includes title, creator, primary source URL, license URL, exact attribution and adaptation disclosure, download rendition URL, original and local SHA-256 checksums, crop timing, sample rate, duration, and commercial-use permission.

## Model and recording uncertainty

These are recorded class reconstructions, not purported 1999 Chechnya field recordings. Exact RGD-5, RPG-7/RPG-18/RPO-A/MRO-A/Fagot, AGS-17/AGS-30, DShK/KPV, Sani impact, and most individual bolt/slide mechanisms were not verified under an appropriate license. The manifest expressly records that limitation; it never relabels an M67 as an actual RGD-5 recording, TOW as an actual RPG-7, or Mk 19 as an actual AGS-17. The TOW remains a real military missile launch recording; the rocket-impact clip is an actual ordnance detonation, with no invented munition identity. The M240 source's identification is tentative according to its author.

The mortar launch is a real 120 mm M120; the separately recorded impact is a 60 mm M224 at about 600 m, used as a mortar-class reconstruction. The grenade-launch sample is a real M203 with different cartridge and mechanism from GP-25/34 or the GM-94/RG-6. The MP5A3 uses blanks, and the MP5K audio is explicitly an MP5-family reconstruction rather than its own archival field sample. The reload sample contains ordinary firearm magazine handling; the user's magazine-free inventory model still represents a real firearm's internal capacity and needs no separate magazine item.

Rejected sources include synthetic rocket launches made with Audacity noise, designed sniper effects assembled from fireworks, noncommercial recordings, unspecified commercial sound libraries, and game/movie-ripped sources. They are not packaged.

## Processing and verification

All sources were decoded with mpg123 and checked for decoder errors. Mono excerpts preserve the actual recorded signal, with only channel averaging, trimming, gain normalization, and edge fades. Local output has at most −6.02 dBFS peak and −22 dBFS RMS; all seventeen files have zero output samples at full-scale clipping and unique content hashes. Source MP3 renditions may retain upstream compression, recording overload or codec overshoot; attenuation cannot restore lost source fidelity. The manifest records decoded source full-scale sample counts rather than pretending normalization repairs archival recording quality.

`prepare-sources.mjs` reproduces downloads and primary-page rights checks from the captured evidence. `normalize.mjs` reproduces crops and PCM WAV assets. `validate.mjs` independently verifies actual WAV headers and samples, duration, sample rate, peak/RMS, zero output clipping, distinct IDs/paths/hashes, source crops, and license presence in primary-page evidence. `asset-validation.json` stores numeric results. Current result: **17 assets pass, 0 errors**.

The new fire-role clips contain one recorded discharge apiece (`shotsInClip: 1`), including isolated MP5, Mk 19, .50cal, PPSh and M16 pulses. The old PPSh, M16 and .50cal clips contain multiple audible discharges; using them once per consumed round would overstate shot count. The new pulse excerpts let the owner schedule one audible shot per round actually fired, with a short burst when multiple rounds discharge. Residual room reflections may remain in authentic excerpts. The owner handles bounded runtime overlap, subtle gain/pitch variation, and exact cue timing; these scripts do not invent new shots.

## Integration and manual QA boundaries

Emit firearm cues only after successful actual discharge, reload cues only when ammunition moves into internal loaded-round state, and empty clicks only for a supported actual empty-weapon action. Explosive detonation/impact cues belong to the existing resolved effect; launch cues belong to actual successful launch. Do not schedule a second damage resolution to play impact audio or invent a new game fuse when the engine does not model one.

After runtime integration, verify a semi-auto single shot, a burst matching spent rounds, partial reload from compatible reserves, empty fire, reliability failure silence, RGD-5 detonation, rocket/grenade launcher and mortar launch/impact, automatic grenade burst, heavy MG fire, saved cue deduplication, mute/master/effects volume, and browser gesture unlock. Confirm no damage or ammunition changes are caused by playing, ending or failing audio. Actual gameplay/browser listening is the owner's final verification, not claimed by this asset package.
