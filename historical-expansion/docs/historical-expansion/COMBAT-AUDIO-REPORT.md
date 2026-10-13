# Recorded combat audio implementation

Six distinct authentic source recordings are packaged as short local PCM WAV excerpts in `public/audio/combat/`. No generated or synthesized gunshots, physical-switch recordings, game-ripped audio, pitch changes, or remote runtime hotlinks are used. These are licensed firearm recordings from other locations and dates, used as category sound design; they are not claimed to document Chechnya in 1999 or exactly reproduce every game weapon model.

| Local recording | Actual source | Creator / attribution | Rights | Use |
|---|---|---|---|---|
| pistol-9mm.wav | [9mm pistol shot](https://freesound.org/people/michorvath/sounds/427592/) | michorvath; recording date unknown, published 6 May 2018 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Pistol / revolver category |
| ppsh-burst.wav | [PPSh-41 — Soviet Submachine Gun](https://freesound.org/people/Lubini/sounds/338323/) | Lubini; Ukrainian Carpathian field recording, published 1 March 2016 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | SMG category |
| ak47-shot.wav | [AK47 close shooting-range recording](https://freesound.org/people/felix.blume/sounds/136399/) | Félix Blume; California, November 2011, Schoeps CCM41/CCM8 and Sound Devices 552/744T | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Rifle variant A |
| m16-shot.wav | [Rifle Shooting](https://freesound.org/people/qubodup/sounds/238916/) | US government video recording, excerpt by qubodup / Iwan Gabovitch; published 29 May 2014 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/); uploader also documents government public-domain origin | Rifle variant B |
| heavy-mg-burst.wav | [.50 Cal MG](https://freesound.org/people/qubodup/sounds/239138/) | US government ArmyVideoTube recording, excerpt by qubodup / Iwan Gabovitch; published 30 May 2014 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/); uploader also documents government public-domain origin | Machine-gun category |
| shotgun-shot.wav | [Rifle: Shot #1 (description identifies a shotgun)](https://bigsoundbank.com/rifle-shot-1-s2853.html) | Joseph SARDIN / BigSoundBank; clay pigeon shoot, Tascam DR-40; date not stated | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Shotgun category |

The current primary Freesound page for Lubini's PPSh-41 recording specifies **CC BY 4.0**. An older third-party mirror labels it CC0; that mirror is not used as licensing evidence. Packaged credits include title, creator, source link, license link, and disclosure of excerpting/level adjustment/edge fades. Other creators are credited voluntarily even where CC0 does not require attribution. All six primary HTML pages are captured in `evidence/`; their dated URL, original MP3 bytes and SHA-256 checksums are recorded with adaptation metadata in `game/gunshot-manifest.json` and `public/audio/combat/manifest.json`.

Processing uses the actual publicly exposed high-quality MP3 rendition (or BigSoundBank's MP3), decoded locally with mpg123. Clips are 1.1–1.45 seconds long, converted to mono 16-bit PCM WAV, limited to a maximum -6.02 dBFS peak and -22 dBFS RMS, with a 2 ms entrance fade and 60 ms tail fade. The machine-gun and M16 samples are attenuated further by the RMS ceiling. No new firing impulses are invented. Original source files and reproducible processing scripts remain in the staging evidence directory.

## Integration

`game/combatAudio.ts` exposes `recordCombatFire` plus a testable independent `CombatSoundPlayer`. The emitter is invoked inside `fireOpportunity` only after the engine passes its reliability check, and when suppression actually consumes three rounds. Misses still produce a real discharge; empty/unusable guns, blocked menu choices, reliability failures, grenade throws, rockets, guided weapons, mortars and grenade launchers produce no gunshot cue. A failed approach/flank only makes a sound if the existing engine actually resolves a firearm discharge.

Player and companion discharges in the same resolved round are combined into one short cue to avoid a large squad creating overlapping audio. The player's weapon category takes precedence if the player fires; otherwise a firing companion's category is used. This preserves an existing engine detail: companions may provide actual support fire while the player chooses cover or movement. Cover alone with no firing companion remains silent.

`CombatSoundPlayer` deduplicates campaign/cue identities (bounded to 128), uses one media channel and at most two pending short rounds, alternates the two rifle recordings, respects the existing Effects volume immediately, and discards pending or muted audio instead of replaying it when unmuted. It never accesses or pauses the music player. Browser pointer/keyboard gestures unlock the hook; playback rejection is caught and reported. Unmount, mute, disable, load and campaign changes stop queued sounds. Saved cues must be omitted during save encoding and cleared during decoding; the root integration owns that small campaign patch. New campaign/load initialization baselines the latest cue instead of playing old combat.

`game/CombatSounds.tsx` exports `useCombatSounds(state, enabled, volume, onError)` for the existing audio controller. The music integration mounts it with `state`, `screen === 'game'`, the existing SFX volume and controller error state; it adds the six source/licensing credits to the current settings panel.

During real playback, the hook mounts its active audio node in a hidden, aria-hidden container. Media attributes identify the actual category/cue and playing status for read-only browser verification without adding visible technical UI. The player removes the node on completion, error, mute/stop and disposal; unmount also removes its container. Pure fake-player tests exercise that optional cleanup while preserving compatibility with media test doubles.

The staged `game/engine.ts` contains only these four integration changes for root merge: import the cue helper/type; extend `State` with `CombatAudioState`; emit after a successful firearm reliability check; emit after actual suppression consumption. Root must extend `scripts/prepare-chechnya.mjs`'s transpilation list **and** module-import rewrite regex to include `combatAudio`, then add `scripts/combat-audio.test.mjs` to the ordinary test command.

## Verification performed

The staged automated test suite covers actual PM pistol, PP-19 Bizon SMG, AKM and AKS-74U rifle, PKM with living crew, and shotgun firing through the existing engine, plus suppression, cover/movement/reload/negotiation/melee/invalid commands, empty guns, actual failed-reliability ammunition consumption, large-squad cue grouping, duplicate callbacks, sequential/queued non-overlapping playback, rifle variation, volume/mute, gesture gating, save-load queue reset, media failure and disposal. Asset tests verify six distinct source URLs and content hashes, actual RIFF/WAVE headers, duration, license/provenance metadata and decoded sample peak bounds.

The root will perform final combined-project typecheck/build and actual desktop/browser playback verification after installing these staged changes. No actual browser hearing or final integrated build is claimed by this standalone stage report.

Current standalone result: **29 tests pass, 0 failures**, saved in `evidence/tests-staged.txt`.

Rejected research candidates include the OpenGameArt `kurt` gunshot pack (unclear provenance raised on its own source page), synthetic/designed weapon packs, and unverifiable commercial/game-ripped recordings. They are not bundled.
