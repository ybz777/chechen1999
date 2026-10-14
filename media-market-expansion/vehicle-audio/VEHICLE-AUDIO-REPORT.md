# Recorded vehicle audio package

Prepared 13 October 2026. This bounded task changes no active runtime. Integration and browser playback QA remain with the project owner.

20 unique local PCM WAV clips are ready in public/audio/vehicles: four starts, four accelerations and twelve loops. Every used recording is CC0, with source URL, creator, rights link, crop, downloaded-source SHA256, output SHA256 and processing details in vehicle-audio-manifest.json. Three independent source recordings supply each of four playback profiles. The three required categories contain 5 sedan,10 petrol utility (including separate V8 truck) and5 diesel assets.

## Vehicle audit

| Canonical vehicle | Exact engine/fuel | Proposed profile |
|---|---|---|
| vehicle-lada2106 | 1.6-litre four-stroke petrol inline-four / fuel | petrol-sedan |
| vehicle-uaz469 | 451МИ 2.445-litre four-stroke carbureted petrol inline-four / fuel | petrol-utility-i4 |
| vehicle-gaz69 | 2.12-litre four-stroke carbureted petrol inline-four / fuel | petrol-utility-i4 |
| vehicle-gaz66 | 4.25-litre four-stroke carbureted petrol V8 / fuel | petrol-utility-v8 |
| vehicle-uaz452 | ZMZ-451 2.445-litre four-stroke carbureted petrol inline-four / fuel | petrol-utility-i4 |
| vehicle-btr80 | 7403 eighth configuration: 10.85-litre four-stroke turbocharged diesel V8 / fuel-diesel | diesel-armored |

No additional ownable vehicle class was found in game/vehicle-equipment.json. NPC rides in the period UAZ-452V use the petrol utility inline-four profile. Ownership, control and movement logic remain untouched. Each model has its own technical reference and reference locator in vehicle-audio-profiles.json.

Primary references checked: [1977 UAZ factory manual](https://www.uazbuka.ru/lib/ruk469/UAZ-469_1977.pdf), [1956 designer-authored GAZ-69 engine text](https://www.sinref.ru/avtomobili/GAZ/011_gaz_69_69a_zislin/004.htm), [1982 GAZ-66 factory operating manual](https://djvu.online/file/vbsoIioNmarDp), [1973 UAZ-451M/452 technical book](https://ru.djvu.online/file/1aDKay7XQkTqc), [BTR-80 technical description](https://djvu.online/file/y9h2kHtzmqE3v), [VAZ-2106 workshop specifications](https://www.vazbook.ru/en/06/2106/main/service/tehnicheskie-harakteristiki). The locally preserved UAZ manual scan was visually checked. BTR-80 section2.8.1 specifies 7403,compression ignition,8 V-arranged cylinders,10.85L; section2.8.3 specifies twin turbos. It is not the twin-petrol BTR-70.

The creator identifies the utility start recording as a 2004 Saturn Vue with manual transmission. [The original 2004 Saturn brochure](https://www.auto-brochures.com/makes/Saturn/Saturn_US%20Full%20Line_2004.pdf), page29 VUE specification table, restricts its standard 5-speed manual to the 2.2L inline-four trim; V6 trims use automatic transmission.

## Recorded sources used

- [1993 Rover 620Si petrol Honda engine](https://freesound.org/people/Syphon64/sounds/135505/) by Syphon64; CC0. Real engine-bay recording of start and driving. Surrogate for inline-four petrol vehicles, not Russian model audio.
- [Mercedes automatic petrol car (exact engine/model not supplied)](https://freesound.org/people/stewart.magrath/sounds/847175/) by stewart.magrath; CC0. Real start, acceleration and driving recording; category-level petrol sedan surrogate only.
- [2009 1-litre petrol compact car (model not supplied)](https://freesound.org/people/IanGW/sounds/808203/) by IanGW; CC0. Real cabin driving recording. Selected early excerpts avoid the later horn and potholes; surrogate, not model-specific.
- [2004 Saturn Vue manual transmission](https://freesound.org/people/tbsounddesigns/sounds/405322/) by tbsounddesigns; CC0. Real starting and idling SUV engine recording; quieter stationary engine bed looped as travel audio, not a claimed road recording.
- [Fiat Punto Grande gasoline model](https://freesound.org/people/sound_catcher99/sounds/425158/) by sound_catcher99; CC0. Real petrol start/idle/stop recording; petrol Grande Punto variants are inline-four. Loop is a recorded stationary engine bed, not a claimed Russian-vehicle recording.
- [Ford F150 4.6 V8 pickup](https://freesound.org/people/Therancher01/sounds/610773/) by Therancher01; CC0. Real pickup start and idle recording; class-appropriate petrol V8 surrogate for GAZ-66, not an exact ZMZ-66 recording.
- [Worn Range Rover V8](https://freesound.org/people/Kevaaq/sounds/203963/) by Kevaaq; CC0. Real worn utility-vehicle engine rev/settling recording. Brief varying-RPM loop retains natural recording character; not a sustained-speed measurement.
- [Chevrolet Caprice](https://freesound.org/people/romanholtwick/sounds/391671/) by romanholtwick; CC0. Real low engine-speed and drive-away recording. V8 engine surrogate for GAZ-66; source is a sedan, not the Russian truck.
- [1980s Ford LTL 9000 diesel semi tractor](https://freesound.org/people/YellowJacketStudios/sounds/435656/) by YellowJacketStudios; CC0. Real heavy-diesel start/idle recording. Loop is idle recorded engine bed, not a claimed BTR-80 field recording.
- [2010 Dodge diesel truck](https://freesound.org/people/canucklovingbrit/sounds/478134/) by canucklovingbrit; CC0. Real diesel truck throttle recording; surrogate for diesel acceleration.
- [Diesel truck (exact model not supplied)](https://freesound.org/people/ibirdfilm/sounds/128160/) by ibirdfilm; CC0. Real idling heavy truck engine recording; looped engine bed suitable for diesel travel, not model-specific.
- [2010 Dodge diesel truck](https://freesound.org/people/canucklovingbrit/sounds/478130/) by canucklovingbrit; CC0. Separate original recording of idling diesel truck; not a copy of the throttle clip.

## Honest acoustic limits

These are authentic engine recordings, not generated audio. They are openly credited class-appropriate surrogates. No verified commercially reusable recording of the exact VAZ, UAZ, GAZ or BTR model was found. They must not be described as authentic recordings of those specific models or the Chechen conflict. Some cruise beds use steady recorded idle sections; they are continuous engine beds, not certified sustained road-speed captures. The GAZ-66 uses a separate petrol V8 profile, while UAZ/GAZ-69 use petrol inline-four source beds. The BTR profile uses real heavy-diesel truck recordings, rather than turbine tank or unrelated machinery audio. The sedan Mercedes source and the1-litre compact source do not disclose exact cylinder count.

No copyrighted movie/game extracts, synthesizers or model-generated audio were packaged. Candidate noncommercial Land Rover and tank recordings were excluded. Unused downloaded references (including a CC BY Vitara sample and a mixed military hum) are not listed in the runtime manifest and are not needed for distribution.

## Processing, rights and validation

The creator pages explicitly permit commercial copying, redistribution and modification under [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Attribution is optional; credit and changes are nevertheless retained in the manifest and this report. Evidence HTML is retained for every used source. The public HQ preview encodes the real licensed recording; no runtime streaming is used.

Processing: decoded authentic MP3 previews, stereo averaged to mono, resampled24kHz, DC removed, level scaled, one-shot head/tail fades. Twelve loops have a120ms cyclic overlap crossfade. The loop endpoint continues the same adjacent original sample sequence after the overlap; no new sound was synthesized. Excerpt ranges and final duration account for overlap. Long source135505 was downloaded as a complete HTTP206 prefix bytes0–4194303 of10486003, sufficient for all excerpts preceding94seconds; the manifest explicitly marks this prefix and hashes the stored prefix, not the entire original.

All20 WAVs decode, have valid mono16-bit24kHz headers, distinct SHA256 hashes, finite non-silent samples, output peaks at most−6.94dBFS and zero clipped output samples. Twelve loop hashes and twelve different profile/source assignments were checked. Total audio bytes: 6705520. audio-validation.json contains the objective checks. Original MP3 decoding can produce overshoots (especially the Dodge throttle recording); amplitude scaling removes output overflow. This is not a claim that every original was distortion-free.

Human listening, actual browser autoplay unlocking, start→acceleration→loop timing, interruption/resume, arrival, master/SFX gains and absence of overlapping playback still require root’s integrated playback QA. Root should copy only public/audio/vehicles, the two canonical JSON files, report/validation and selected rights evidence; do not ship tools/,unused downloads or decoder binaries.

## Integration contract

Use vehicle-audio-profiles.json model→profile mapping (including rideModel). Play start once for the actual scheduled-trip action; select one loop per trip deterministically; play acceleration only once actual movement begins. Resume an interrupted trip into acceleration/loop without duplicating starts. Stop/fade for pause, mandatory event, off-vehicle mode, immobilization/fuel loss, death, arrival, application suspension and activity replacement. Profile gain and pitch are modest baseline suggestions, not a new audio manager. Existing master/SFX controls must multiply them.
