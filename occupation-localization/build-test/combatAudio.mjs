import { english } from './messages.mjs';
import { itemById } from './data.mjs';
const gunshotManifest=[
  {
    "id": "pistol-9mm",
    "title": "9mm pistol shot",
    "performer": "michorvath",
    "freesound": 427592,
    "source": "https://freesound.org/people/michorvath/sounds/427592/",
    "license": "CC0-1.0",
    "category": "pistol",
    "description": "Creator describes a 9mm pistol being fired.",
    "recordingDate": "Unknown; published 2018-05-06",
    "downloadUrl": "https://cdn.freesound.org/previews/427/427592_3094998-hq.mp3",
    "sourceBytes": 39141,
    "path": "/audio/combat/pistol-9mm.wav",
    "type": "combat",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "attribution": "Attribution is optional under CC0; source and creator are credited here.",
    "recordingKind": "Authentic firearm recording; not synthesis and not Chechnya field audio.",
    "adaptation": "One short actual firing excerpt; stereo averaged to mono when applicable; peak limited to -6.02 dBFS and RMS limited to -22 dBFS, 2 ms entrance fade, 60 ms tail fade, converted to 16-bit PCM WAV. No synthesis, pitch shifting or artificial shots added.",
    "excerptStartSeconds": 0.100159,
    "durationSeconds": 1.35,
    "sampleRate": 44100,
    "channels": 1,
    "sourceSha256": "8b7f20ce7c150556c49ad11bfbd0e014a68666991b5b3c063e47020d211a92b8",
    "sha256": "50fb723e859c0448e56107fe42e6e1c150c9296a0aa38052c5d4a58c53bbb207",
    "bytes": 119114,
    "peakDBFS": -6.02,
    "rmsDBFS": -22.87,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/historical-expansion/audio-evidence/pistol-9mm.html"
  },
  {
    "id": "ppsh-burst",
    "title": "PPSh-41 — Soviet Submachine Gun",
    "performer": "Lubini",
    "freesound": 338323,
    "source": "https://freesound.org/people/Lubini/sounds/338323/",
    "license": "CC-BY-4.0",
    "category": "smg",
    "description": "Field recording made in the Ukrainian Carpathian mountains, Kamyanka, Lviv, Ukraine.",
    "recordingDate": "Unknown; published 2016-03-01",
    "downloadUrl": "https://cdn.freesound.org/previews/338/338323_5992196-hq.mp3",
    "sourceBytes": 154416,
    "path": "/audio/combat/ppsh-burst.wav",
    "type": "combat",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "attribution": "PPSh-41 — Soviet Submachine Gun, by Lubini, https://freesound.org/people/Lubini/sounds/338323/, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Excerpted, trimmed, level-adjusted, edge-faded and converted to PCM WAV.",
    "recordingKind": "Authentic firearm recording; not synthesis and not Chechnya field audio.",
    "adaptation": "One short actual firing excerpt; stereo averaged to mono when applicable; peak limited to -6.02 dBFS and RMS limited to -22 dBFS, 2 ms entrance fade, 60 ms tail fade, converted to 16-bit PCM WAV. No synthesis, pitch shifting or artificial shots added.",
    "excerptStartSeconds": 0.001063,
    "durationSeconds": 1.45,
    "sampleRate": 48000,
    "channels": 1,
    "sourceSha256": "24a75db03cc621a56349dcdbcf600bc9ca8c135a7e9cd46326e343f0dc04bdba",
    "sha256": "5d8eea5fb1884c02b736aa678d11bff6086cba21d1b7f90266d06dea889373a0",
    "bytes": 139244,
    "peakDBFS": -6.02,
    "rmsDBFS": -27.29,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/historical-expansion/audio-evidence/ppsh-burst.html"
  },
  {
    "id": "ak47-shot",
    "title": "AK47 shooting-range recording",
    "performer": "Félix Blume (felix.blume)",
    "freesound": 136399,
    "source": "https://freesound.org/people/felix.blume/sounds/136399/",
    "license": "CC0-1.0",
    "category": "rifle",
    "description": "California outdoor shooting range, Schoeps CCM41/CCM8 microphones and Sound Devices 552/744T recorder; wind present.",
    "recordingDate": "2011-11",
    "downloadUrl": "https://cdn.freesound.org/previews/136/136399_1661766-hq.mp3",
    "sourceBytes": 740352,
    "path": "/audio/combat/ak47-shot.wav",
    "type": "combat",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "attribution": "Attribution is optional under CC0; source and creator are credited here.",
    "recordingKind": "Authentic firearm recording; not synthesis and not Chechnya field audio.",
    "adaptation": "One short actual firing excerpt; stereo averaged to mono when applicable; peak limited to -6.02 dBFS and RMS limited to -22 dBFS, 2 ms entrance fade, 60 ms tail fade, converted to 16-bit PCM WAV. No synthesis, pitch shifting or artificial shots added.",
    "excerptStartSeconds": 0.037729,
    "durationSeconds": 1.35,
    "sampleRate": 48000,
    "channels": 1,
    "sourceSha256": "fde9144b1eb3f03189683332d59c14f6a867a7569fc7967eb89fcf2c3038f072",
    "sha256": "4c161d860332f29cccdbbc160a6d69bca709c43b8f9f7d7c9bf975f1812b309c",
    "bytes": 129644,
    "peakDBFS": -6.02,
    "rmsDBFS": -33.42,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/historical-expansion/audio-evidence/ak47-shot.html"
  },
  {
    "id": "m16-shot",
    "title": "Rifle Shooting",
    "performer": "US government recording; excerpt prepared by qubodup / Iwan Gabovitch",
    "freesound": 238916,
    "source": "https://freesound.org/people/qubodup/sounds/238916/",
    "license": "CC0-1.0",
    "category": "rifle",
    "description": "Real automatic M16 firing extracted from US government video, declared public domain by source uploader.",
    "recordingDate": "Unknown; published 2014-05-29",
    "originalSource": "https://www.youtube.com/watch?v=PKcsCpT2TTU",
    "downloadUrl": "https://cdn.freesound.org/previews/238/238916_71257-hq.mp3",
    "sourceBytes": 98544,
    "path": "/audio/combat/m16-shot.wav",
    "type": "combat",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "attribution": "Attribution is optional under CC0; source and creator are credited here.",
    "recordingKind": "Authentic firearm recording; not synthesis and not Chechnya field audio.",
    "adaptation": "One short actual firing excerpt; stereo averaged to mono when applicable; peak limited to -6.02 dBFS and RMS limited to -22 dBFS, 2 ms entrance fade, 60 ms tail fade, converted to 16-bit PCM WAV. No synthesis, pitch shifting or artificial shots added.",
    "excerptStartSeconds": 0,
    "durationSeconds": 1.1,
    "sampleRate": 48000,
    "channels": 1,
    "sourceSha256": "5d0fdc6b392289ca0bc1f14092c2f027e53998f015c4c92ecb23e25d19dfc463",
    "sha256": "9b5eb02a7d8b12f8dae93baccb3035cad88e2287fc8cd48c97daa6c9de98a7ba",
    "bytes": 105644,
    "peakDBFS": -8.02,
    "rmsDBFS": -22.68,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/historical-expansion/audio-evidence/m16-shot.html"
  },
  {
    "id": "heavy-mg-burst",
    "title": ".50 Cal MG",
    "performer": "US government recording; excerpt prepared by qubodup / Iwan Gabovitch",
    "freesound": 239138,
    "source": "https://freesound.org/people/qubodup/sounds/239138/",
    "license": "CC0-1.0",
    "category": "machine-gun",
    "description": "Actual machine-gun firing extracted from ArmyVideoTube government footage; source uploader declares public domain.",
    "recordingDate": "Unknown; published 2014-05-30",
    "originalSource": "https://www.youtube.com/user/ArmyVideoTube",
    "downloadUrl": "https://cdn.freesound.org/previews/239/239138_71257-hq.mp3",
    "sourceBytes": 65760,
    "path": "/audio/combat/heavy-mg-burst.wav",
    "type": "combat",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "attribution": "Attribution is optional under CC0; source and creator are credited here.",
    "recordingKind": "Authentic firearm recording; not synthesis and not Chechnya field audio.",
    "adaptation": "One short actual firing excerpt; stereo averaged to mono when applicable; peak limited to -6.02 dBFS and RMS limited to -22 dBFS, 2 ms entrance fade, 60 ms tail fade, converted to 16-bit PCM WAV. No synthesis, pitch shifting or artificial shots added.",
    "excerptStartSeconds": 0,
    "durationSeconds": 1.45,
    "sampleRate": 48000,
    "channels": 1,
    "sourceSha256": "80d46f0efe1e8f1cafdbc64cec2b4c2918ed25947f49bf6a494de22ca7a61489",
    "sha256": "bc635251385652e25211ee84a534583f7bf5818e8e30d644484fc273b3a6886c",
    "bytes": 139244,
    "peakDBFS": -11.8,
    "rmsDBFS": -22.2,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/historical-expansion/audio-evidence/heavy-mg-burst.html"
  },
  {
    "id": "shotgun-shot",
    "title": "Shotgun at a clay pigeon shoot (Rifle: Shot #1)",
    "performer": "Joseph SARDIN / BigSoundBank",
    "source": "https://bigsoundbank.com/rifle-shot-1-s2853.html",
    "license": "CC0-1.0",
    "category": "shotgun",
    "description": "Shotgun firing outdoors during a clay pigeon shoot; Tascam DR-40 recording.",
    "recordingDate": "Not stated",
    "downloadUrl": "https://bigsoundbank.com/UPLOAD/mp3/2853.mp3",
    "sourceBytes": 29024,
    "path": "/audio/combat/shotgun-shot.wav",
    "type": "combat",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "attribution": "Attribution is optional under CC0; source and creator are credited here.",
    "recordingKind": "Authentic firearm recording; not synthesis and not Chechnya field audio.",
    "adaptation": "One short actual firing excerpt; stereo averaged to mono when applicable; peak limited to -6.02 dBFS and RMS limited to -22 dBFS, 2 ms entrance fade, 60 ms tail fade, converted to 16-bit PCM WAV. No synthesis, pitch shifting or artificial shots added.",
    "excerptStartSeconds": 0.039521,
    "durationSeconds": 1.160479,
    "sampleRate": 48000,
    "channels": 1,
    "sourceSha256": "a766e0ce06118b0ed2e8c3b3ec4d577ccbb088a1f42c0b4d7ff7b67d462dd6ee",
    "sha256": "348cf9004a15e3c8aa887af1e1e365650b5603a719e14f7800c4a37222f0ace9",
    "bytes": 111450,
    "peakDBFS": -6.02,
    "rmsDBFS": -29.6,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/historical-expansion/audio-evidence/shotgun-shot.html"
  }
]
;
const effects=[
  {
    "id": "grenade-detonation",
    "sound": 67473,
    "user": "qubodup",
    "roles": [
      "detonate"
    ],
    "category": "hand-grenade",
    "weaponIds": [
      "rgd5"
    ],
    "recordingKind": "Authentic M67 fragmentation grenade detonation from US government footage.",
    "note": "Compatible hand-grenade class recording, not an archival recording of an RGD-5 or Chechnya.",
    "source": "https://freesound.org/people/qubodup/sounds/67473/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "m67_fragmentation_grenade_explosion_3_no_echo.flac",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/grenade-detonation.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/67/67473_71257-hq.mp3",
    "sourceSha256": "6d85fff506d1c48b333a06b8c3c80d609b0d17a62b415d5c76190522f4e584e4",
    "sourceBytes": 12107,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/67473.html",
    "attribution": "m67_fragmentation_grenade_explosion_3_no_echo.flac, by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/67473/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 0.5595918367346939,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 0.5595918367346939
    },
    "sampleRate": 44100,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -12.502549284835009,
    "rmsDBFS": -22.000011018526664,
    "bytes": 49400,
    "sha256": "b3e9a54690c0d780b2cdad1adec2608deb4d5fb628cb5157c10064fee67ccea2",
    "sourceDurationSeconds": 0.5596371882086167,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset."
  },
  {
    "id": "rocket-launch",
    "sound": 67542,
    "user": "qubodup",
    "roles": [
      "launch"
    ],
    "category": "rocket",
    "weaponIds": [
      "rpg7",
      "rpg18",
      "rpoa",
      "mroa",
      "fagot"
    ],
    "recordingKind": "Authentic BGM-71 TOW missile launch from US military government footage.",
    "note": "Recorded rocket/guided launch class reconstruction. The TOW is not an RPG-7, RPG-18, RPO-A or Fagot; exact recordings of those models were not verified.",
    "source": "https://freesound.org/people/qubodup/sounds/67542/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "BGM 71 TOW Missile Launch 1 (less echo)",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/rocket-launch.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/67/67542_71257-hq.mp3",
    "sourceSha256": "c45dc8d03f558c8804da868b7559c09f408b455e72aca2f52bcafa00d5e6e18d",
    "sourceBytes": 23621,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/67542.html",
    "attribution": "BGM 71 TOW Missile Launch 1 (less echo), by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/67542/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 1.6375056689342404,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 1.6375056689342404
    },
    "sampleRate": 22050,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -11.412173695969654,
    "rmsDBFS": -22.000202917528622,
    "bytes": 72258,
    "sha256": "68f2773f5b0887d2ebda0aada671ad73f08196e52f4378afc8b71cbdfd2c9b18",
    "sourceDurationSeconds": 1.6375510204081634,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset."
  },
  {
    "id": "rocket-impact",
    "sound": 162265,
    "user": "qubodup",
    "roles": [
      "impact",
      "detonate"
    ],
    "category": "rocket",
    "weaponIds": [
      "rpg7",
      "rpg18",
      "rpoa",
      "mroa",
      "fagot"
    ],
    "recordingKind": "Authentic explosive ordnance detonation from US government footage.",
    "note": "Recorded heavy explosive impact reconstruction; munition identity is not asserted.",
    "source": "https://freesound.org/people/qubodup/sounds/162265/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "Explosive",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/rocket-impact.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/162/162265_71257-hq.mp3",
    "sourceSha256": "c97c2000ff8490cc1673d0d35e84295321f432a8dcc49436bbfdf52d9d64a001",
    "sourceBytes": 36679,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/162265.html",
    "attribution": "Explosive, by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/162265/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 1.5,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 1.5
    },
    "sampleRate": 44100,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -6.020334836919244,
    "rmsDBFS": -25.251509290350647,
    "bytes": 132344,
    "sha256": "1f65e94c75845e45ff6b84093de1f3e26fa9cd5a403ad17b546e1f6002e4dacc",
    "sourceDurationSeconds": 1.8149659863945578,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset."
  },
  {
    "id": "mortar-launch",
    "sound": 854477,
    "user": "qubodup",
    "roles": [
      "launch"
    ],
    "category": "mortar",
    "weaponIds": [
      "sani"
    ],
    "recordingKind": "Authentic M120/Soltam K6 120 mm mortar firing from US government footage.",
    "note": "Same-caliber mortar-class reconstruction for 2S12; not an exact recording of a Russian 2B11 mortar.",
    "source": "https://freesound.org/people/qubodup/sounds/854477/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "120mm Mortar Shell Shot 1",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/mortar-launch.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/854/854477_71257-hq.mp3",
    "sourceSha256": "0d114cf6116455d05687144e683c44855892080e2df42a8a50a7b1f7e0cc5271",
    "sourceBytes": 59904,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/854477.html",
    "attribution": "120mm Mortar Shell Shot 1, by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/854477/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 2.3,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 2.3
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -11.662302983048116,
    "rmsDBFS": -22.005022092712036,
    "bytes": 220844,
    "sha256": "3d1749893cf44f1651c02d52b11ccbcbf21b17b7fdf939facabd32bad26cc2ea",
    "sourceDurationSeconds": 2.6218125,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset."
  },
  {
    "id": "mortar-impact",
    "sound": 426164,
    "user": "Nanashi",
    "roles": [
      "impact",
      "detonate"
    ],
    "category": "mortar",
    "weaponIds": [
      "sani"
    ],
    "recordingKind": "Authentic M224 mortar impact recorded about 600 m from the source.",
    "note": "Mortar-class impact reconstruction. Recorded M224 is 60 mm, not the game Sani 120 mm system.",
    "source": "https://freesound.org/people/Nanashi/sounds/426164/",
    "creator": "Nanashi",
    "performer": "Nanashi",
    "title": "M224 Mortar Impact Medium Distance 01",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "license": "CC-BY-4.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/mortar-impact.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/426/426164_61794-hq.mp3",
    "sourceSha256": "0ecb7b08606ea20c3d5714e3d31ce45573c7f96217e0a1c491d80bebe64f86c8",
    "sourceBytes": 37488,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/426164.html",
    "attribution": "M224 Mortar Impact Medium Distance 01, by Nanashi. Source: https://freesound.org/people/Nanashi/sounds/426164/. CC-BY-4.0 (https://creativecommons.org/licenses/by/4.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 1.5,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 1.5
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -6.020864997729863,
    "rmsDBFS": -24.915856077435915,
    "bytes": 144044,
    "sha256": "e40bfbd30c31bccc1658cdd1dd2907a1e89c2e2fc608e1ec0b01850da6ec61bc",
    "sourceDurationSeconds": 1.5740625,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset."
  },
  {
    "id": "grenade-launch",
    "sound": 162401,
    "user": "qubodup",
    "roles": [
      "launch"
    ],
    "category": "grenade-launcher",
    "weaponIds": [
      "gp25",
      "gp34",
      "gm94",
      "rg6"
    ],
    "recordingKind": "Authentic M203 grenade launcher firing from US government footage.",
    "note": "40 mm launcher-class reconstruction; M203 cartridge and firing mechanism differ from GP-25/34, GM-94 and RG-6.",
    "source": "https://freesound.org/people/qubodup/sounds/162401/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "M203 Grenade Launcher 2.flac",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/grenade-launch.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/162/162401_71257-hq.mp3",
    "sourceSha256": "dbcf25944ef4bcc984a51562be9be2b34412fd1d2cdc06367c7a587a5fe4f0d5",
    "sourceBytes": 9444,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/162401.html",
    "attribution": "M203 Grenade Launcher 2.flac, by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/162401/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 0.4870068027210884,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 0.4870068027210884
    },
    "sampleRate": 44100,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -7.946085624415893,
    "rmsDBFS": -22.00000756517649,
    "bytes": 42998,
    "sha256": "a8701a76482bdd4f5f107e766d74cef7806e710ff5653065f0269de02c50499e",
    "sourceDurationSeconds": 0.4870294784580499,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset."
  },
  {
    "id": "grenade-impact",
    "sound": 162363,
    "user": "qubodup",
    "roles": [
      "impact",
      "detonate"
    ],
    "category": "grenade-launcher",
    "weaponIds": [
      "gp25",
      "gp34",
      "gm94",
      "rg6",
      "ags17",
      "ags30"
    ],
    "recordingKind": "Authentic distant propelled-grenade detonation on a training ground from US government footage.",
    "note": "Class reconstruction for explosive grenade rounds, not an exact VOG recording.",
    "source": "https://freesound.org/people/qubodup/sounds/162363/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "Distant Explosion of Propelled Grenade",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/grenade-impact.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/162/162363_71257-hq.mp3",
    "sourceSha256": "bef86ca526b492c54df4d46f1616d613bef570d701fb55952550b51b3b6eaa36",
    "sourceBytes": 14611,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/162363.html",
    "attribution": "Distant Explosion of Propelled Grenade, by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/162363/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 0.6011111111111112,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 0.6011111111111112
    },
    "sampleRate": 44100,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -6.020334836919244,
    "rmsDBFS": -23.58416471847018,
    "bytes": 53062,
    "sha256": "fef6a91c5e4bb352bcc03fd9cab03e63656459b7891c5719ea230e1f62a6d495",
    "sourceDurationSeconds": 0.6011337868480726,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset."
  },
  {
    "id": "automatic-grenade-shot",
    "sound": 182792,
    "user": "qubodup",
    "roles": [
      "fire"
    ],
    "category": "automatic-grenade",
    "weaponIds": [
      "ags17",
      "ags30"
    ],
    "recordingKind": "Authentic Mk 19 automatic grenade launcher recording from US government footage.",
    "note": "One real launch pulse extracted for accurate game shot count. Mk 19 is 40 mm; AGS-17/30 are 30 mm, so this is an explicitly disclosed class reconstruction.",
    "source": "https://freesound.org/people/qubodup/sounds/182792/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "Mk 19 Auto Grenade Launcher.flac",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/automatic-grenade-shot.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/182/182792_71257-hq.mp3",
    "sourceSha256": "1a4a9c9afa08c7cdf9c6efdd5a3d13be8414ca1a46185d173a817d8dd80e453a",
    "sourceBytes": 341928,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/182792.html",
    "attribution": "Mk 19 Auto Grenade Launcher.flac, by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/182792/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0.676,
    "durationSeconds": 0.196,
    "sourceCrop": {
      "startSeconds": 0.676,
      "durationSeconds": 0.196
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -7.707206972490702,
    "rmsDBFS": -22.01456300667474,
    "bytes": 18860,
    "sha256": "fecfc96ee957e39203f0af0a84e9237587171bdb81eb37b4c36831e082d640ee",
    "sourceDurationSeconds": 18.968395833333332,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset.",
    "shotsInClip": 1,
    "singleShotNote": "Single discharge isolated from a recorded firing sequence using the source waveform; no synthesized shot. Residual environmental reflections may remain."
  },
  {
    "id": "heavy-mg-shot",
    "sound": 239138,
    "user": "qubodup",
    "roles": [
      "fire"
    ],
    "category": "heavy-machine-gun",
    "weaponIds": [
      "dshk",
      "kpv"
    ],
    "recordingKind": "Authentic .50 caliber machine gun live-fire recording from US government footage.",
    "note": "One real discharge extracted. Heavy-machine-gun class reconstruction, not exact DShK 12.7x108 or KPV 14.5x114 recording.",
    "source": "https://freesound.org/people/qubodup/sounds/239138/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "50 Cal MG",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/heavy-mg-shot.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/239/239138_71257-hq.mp3",
    "sourceSha256": "80d46f0efe1e8f1cafdbc64cec2b4c2918ed25947f49bf6a494de22ca7a61489",
    "sourceBytes": 65760,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/239138.html",
    "attribution": "50 Cal MG, by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/239138/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 0.102,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 0.102
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -14.570867117607662,
    "rmsDBFS": -22.034047785214838,
    "bytes": 9836,
    "sha256": "c7e07faf6cc0bae2188beeaee16dd45cc924e2b18dd206eb6703a0acb05c4d60",
    "sourceDurationSeconds": 3.712645833333333,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset.",
    "shotsInClip": 1,
    "singleShotNote": "Single discharge isolated from a recorded firing sequence using the source waveform; no synthesized shot. Residual environmental reflections may remain."
  },
  {
    "id": "machine-gun-shot",
    "sound": 854347,
    "user": "qubodup",
    "roles": [
      "fire"
    ],
    "category": "machine-gun",
    "weaponIds": [
      "rpk74",
      "pkm",
      "pkp"
    ],
    "recordingKind": "Authentic machine-gun shot excerpt from US Army footage, likely M240 per source author.",
    "note": "The source identifies M240 tentatively; class recording identity stays tentative. Not exact PKM or RPK audio.",
    "source": "https://freesound.org/people/qubodup/sounds/854347/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "Machine Gun Single Shot",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/machine-gun-shot.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/854/854347_71257-hq.mp3",
    "sourceSha256": "bfb34f6b2fccbc4799fc6fcde8f756d76a6ba59597c3ff4f8f0aec09835e3319",
    "sourceBytes": 3168,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/854347.html",
    "attribution": "Machine Gun Single Shot, by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/854347/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 0.06420833333333334,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 0.06420833333333334
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -9.612155309717243,
    "rmsDBFS": -22.033132883548845,
    "bytes": 6208,
    "sha256": "c057b211a2311e6d9c6a656e2eaa017426aee12b7430c0fa50fc0a32c487bd8d",
    "sourceDurationSeconds": 0.06420833333333334,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset.",
    "shotsInClip": 1
  },
  {
    "id": "sniper-shot",
    "sound": 855602,
    "user": "qubodup",
    "roles": [
      "fire"
    ],
    "category": "sniper",
    "weaponIds": [],
    "recordingKind": "Authentic GA Precision M40A6 rifle firing from US government footage.",
    "note": "Bolt-action precision-rifle class reconstruction, not exact Mosin, SVD, SV-98 or anti-materiel rifle recording.",
    "source": "https://freesound.org/people/qubodup/sounds/855602/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "Sniper Shot from Wood and Metal Post 1 (GA Precision M40A6)",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/sniper-shot.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/855/855602_71257-hq.mp3",
    "sourceSha256": "968f0c748ccd786df90fcb2a89a45f7d6c01965ed20cfe278a94450680b71cd7",
    "sourceBytes": 40800,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/855602.html",
    "attribution": "Sniper Shot from Wood and Metal Post 1 (GA Precision M40A6), by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/855602/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 1.55,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 1.55
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -6.020864997729863,
    "rmsDBFS": -25.364510303909015,
    "bytes": 148844,
    "sha256": "15c2a9f218dedfdb6592f57dc45c8917482799ad8031754d8ed978f922e04e4c",
    "sourceDurationSeconds": 1.7341875,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset.",
    "shotsInClip": 1
  },
  {
    "id": "mp5-shot",
    "sound": 201667,
    "user": "Franki-01234",
    "roles": [
      "fire"
    ],
    "category": "smg",
    "weaponIds": [
      "mp5a3",
      "mp5k"
    ],
    "recordingKind": "Authentic MP5A3 firing blanks, recorded by the credited recordist for their own independent film.",
    "note": "Directly licensed original recording, not audio ripped from a film. MP5K uses the disclosed MP5-family blank-fire class reconstruction; live 9x19 firing differs.",
    "source": "https://freesound.org/people/Franki-01234/sounds/201667/",
    "creator": "Franki-01234",
    "performer": "Franki-01234",
    "title": "MP5 Submachine gun in doorway.aif",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/mp5-shot.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/201/201667_3749344-hq.mp3",
    "sourceSha256": "846c072c8ff752a4d5155e946226909d624da9666b38b030ea36adc1f13c0909",
    "sourceBytes": 71616,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/201667.html",
    "attribution": "MP5 Submachine gun in doorway.aif, by Franki-01234. Source: https://freesound.org/people/Franki-01234/sounds/201667/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 1.108,
    "durationSeconds": 0.9,
    "sourceCrop": {
      "startSeconds": 1.108,
      "durationSeconds": 0.9
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -6.020334836919244,
    "rmsDBFS": -29.974151669508935,
    "bytes": 86444,
    "sha256": "b4ba943ff7d6f97ee8395c823ca6ba63a67beeea09d49793106574b8ede99eb7",
    "sourceDurationSeconds": 2.7944583333333335,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset.",
    "shotsInClip": 1,
    "singleShotNote": "Single discharge isolated from a recorded firing sequence using the source waveform; no synthesized shot. Residual environmental reflections may remain."
  },
  {
    "id": "weapon-cycle",
    "sound": 855598,
    "user": "qubodup",
    "roles": [
      "cycle"
    ],
    "category": "mechanical",
    "weaponIds": [],
    "recordingKind": "Authentic Barrett M82A1 charging handle pull and release from US government footage.",
    "note": "General firearm-cycle reconstruction, not an exact bolt/slide recording for every weapon. No firearm discharge in this clip.",
    "source": "https://freesound.org/people/qubodup/sounds/855598/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "Pulling and Releasing Barrett M82A1 Charging Handle to Load Round 1",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/weapon-cycle.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/855/855598_71257-hq.mp3",
    "sourceSha256": "b31a9e72e76b356f2dca6e34d2df34dd2e9de5e8626143d0c7544f9137b96e4b",
    "sourceBytes": 24480,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/855598.html",
    "attribution": "Pulling and Releasing Barrett M82A1 Charging Handle to Load Round 1, by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/855598/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0.06,
    "durationSeconds": 0.75,
    "sourceCrop": {
      "startSeconds": 0.06,
      "durationSeconds": 0.75
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -6.020864997729863,
    "rmsDBFS": -26.291472464897154,
    "bytes": 72044,
    "sha256": "9dba85b713f0e9f6be07cd3d2464337238f176f229e313e53db0d19d526ee23a",
    "sourceDurationSeconds": 0.9544791666666667,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset."
  },
  {
    "id": "weapon-reload",
    "sound": 100803,
    "user": "Fr3yr",
    "roles": [
      "reload"
    ],
    "category": "mechanical",
    "weaponIds": [],
    "recordingKind": "Authentic Glock 19 reload recorded by Fr3yr.",
    "note": "Represents physical firearm handling during internal-capacity reload. It does not require or create a separate inventory magazine.",
    "source": "https://freesound.org/people/Fr3yr/sounds/100803/",
    "creator": "Fr3yr",
    "performer": "Fr3yr",
    "title": "Glock19_magchange.wav",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
    "license": "CC-BY-3.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/weapon-reload.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/100/100803_1429149-hq.mp3",
    "sourceSha256": "e382d2af5996704c3b8ae0c2f7b5c5735a2d03fce699bc2a6ec4a1f77eff01e3",
    "sourceBytes": 64944,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/100803.html",
    "attribution": "Glock19_magchange.wav, by Fr3yr. Source: https://freesound.org/people/Fr3yr/sounds/100803/. CC-BY-3.0 (https://creativecommons.org/licenses/by/3.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0.95,
    "durationSeconds": 1.5,
    "sourceCrop": {
      "startSeconds": 0.95,
      "durationSeconds": 1.5
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -6.020334836919244,
    "rmsDBFS": -37.58465151556959,
    "bytes": 144044,
    "sha256": "35d023e8b7beb4e9c8c1f127faf63fa56dee3753fc6ed428caefabbcf6bde4a2",
    "sourceDurationSeconds": 2.6246666666666667,
    "sourceClippedSamples": 1,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset."
  },
  {
    "id": "weapon-dryfire",
    "sound": 758940,
    "user": "NASTYUSHKA",
    "roles": [
      "dryfire"
    ],
    "category": "mechanical",
    "weaponIds": [],
    "recordingKind": "Authentic Glock dry-fire recorded by NASTYUSHKA.",
    "note": "General empty-firearm mechanical reconstruction, not an exact firing-pin signature for every model.",
    "source": "https://freesound.org/people/NASTYUSHKA/sounds/758940/",
    "creator": "NASTYUSHKA",
    "performer": "NASTYUSHKA",
    "title": "Glock dry fire",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "license": "CC-BY-4.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/weapon-dryfire.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/758/758940_11771120-hq.mp3",
    "sourceSha256": "1200a8835e393dab366248db9f50330b98b6bb60b5a4b56432e94592fb3ca473",
    "sourceBytes": 31152,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/758940.html",
    "attribution": "Glock dry fire, by NASTYUSHKA. Source: https://freesound.org/people/NASTYUSHKA/sounds/758940/. CC-BY-4.0 (https://creativecommons.org/licenses/by/4.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0.3,
    "durationSeconds": 0.45,
    "sourceCrop": {
      "startSeconds": 0.3,
      "durationSeconds": 0.45
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -6.020334836919244,
    "rmsDBFS": -28.16278949030017,
    "bytes": 43244,
    "sha256": "d86ca53a80dc8aae516dd3ee8e85ca2b7b2cb6b96996c96e5dc1746b1a4f4f93",
    "sourceDurationSeconds": 1.2422708333333334,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset."
  },
  {
    "id": "ppsh-shot",
    "sound": 338323,
    "user": "Lubini",
    "roles": [
      "fire"
    ],
    "category": "smg",
    "weaponIds": [],
    "recordingKind": "Authentic PPSh-41 live-fire recording by Lubini in the Ukrainian Carpathians.",
    "note": "A single real discharge excerpt from the already bundled source, preserving its CC BY 4.0 attribution. Not a claim of exact Bizon, Kedr or Uzi audio.",
    "source": "https://freesound.org/people/Lubini/sounds/338323/",
    "creator": "Lubini",
    "performer": "Lubini",
    "title": "PPSh-41 - Soviet Submachine Gun.wav",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "license": "CC-BY-4.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/ppsh-shot.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/338/338323_5992196-hq.mp3",
    "sourceSha256": "24a75db03cc621a56349dcdbcf600bc9ca8c135a7e9cd46326e343f0dc04bdba",
    "sourceBytes": 154416,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/338323.html",
    "attribution": "PPSh-41 - Soviet Submachine Gun.wav, by Lubini. Source: https://freesound.org/people/Lubini/sounds/338323/. CC-BY-4.0 (https://creativecommons.org/licenses/by/4.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 1.6,
    "durationSeconds": 0.9,
    "sourceCrop": {
      "startSeconds": 1.6,
      "durationSeconds": 0.9
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -6.020334836919244,
    "rmsDBFS": -29.28052301021485,
    "bytes": 86444,
    "sha256": "208dd6a17cb153b65665c21c7c08120326d1f48d5e435df9629888b224cb9f07",
    "sourceDurationSeconds": 8.308083333333334,
    "sourceClippedSamples": 0,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset.",
    "shotsInClip": 1,
    "singleShotNote": "Single discharge isolated from a recorded firing sequence using the source waveform; no synthesized shot. Residual environmental reflections may remain."
  },
  {
    "id": "m16-single-shot",
    "sound": 238916,
    "user": "qubodup",
    "roles": [
      "fire"
    ],
    "category": "rifle",
    "weaponIds": [
      "m16a2",
      "m4a1",
      "colt723"
    ],
    "recordingKind": "Authentic M16 live-fire recording from US government footage.",
    "note": "A single real discharge excerpt from the already bundled source. Not an exact M4A1 or Colt 723 field recording.",
    "source": "https://freesound.org/people/qubodup/sounds/238916/",
    "creator": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "performer": "US government recording; excerpt prepared by Iwan Gabovitch / qubodup",
    "title": "Rifle Shooting",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "license": "CC0-1.0",
    "permitsCommercial": true,
    "type": "combat",
    "path": "/audio/combat/m16-single-shot.wav",
    "downloadUrl": "https://cdn.freesound.org/previews/238/238916_71257-hq.mp3",
    "sourceSha256": "5d0fdc6b392289ca0bc1f14092c2f027e53998f015c4c92ecb23e25d19dfc463",
    "sourceBytes": 98544,
    "licenseVerifiedDate": "2026-10-13",
    "evidenceFile": "docs/media-market-expansion/combat-audio/evidence/238916.html",
    "attribution": "Rifle Shooting, by US government recording; excerpt prepared by Iwan Gabovitch / qubodup. Source: https://freesound.org/people/qubodup/sounds/238916/. CC0-1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Adapted: excerpted, converted to mono PCM WAV, level-adjusted and edge-faded.",
    "excerptStartSeconds": 0,
    "durationSeconds": 0.24,
    "sourceCrop": {
      "startSeconds": 0,
      "durationSeconds": 0.24
    },
    "sampleRate": 48000,
    "channels": 1,
    "bitsPerSample": 16,
    "peakDBFS": -9.193524329079283,
    "rmsDBFS": -22.00429492351192,
    "bytes": 23084,
    "sha256": "c8fb2c1111b8a97e4bab6e02606decd4ecd6625600035a02892aadbbfc8a39b0",
    "sourceDurationSeconds": 5,
    "sourceClippedSamples": 364,
    "clippedSamples": 0,
    "adaptation": "A real recorded excerpt only: averaged stereo channels to mono where applicable, normalized to maximum -6.02 dBFS peak and -22 dBFS RMS, applied 1 ms entrance fade and up to 30 ms tail fade, encoded as 16-bit PCM WAV. No synthesis, generated audio, invented impulses, filtering, artificial reverb or pitch changes in the asset.",
    "shotsInClip": 1,
    "singleShotNote": "Single discharge isolated from a recorded firing sequence using the source waveform; no synthesized shot. Residual environmental reflections may remain."
  }
]
;
export const gunshotTracks = gunshotManifest;
export const combatEffectTracks = effects;
export function gunshotCategory(role) {
    if (['sidearm', 'pistol', 'revolver', 'machine-pistol'].includes(role))
        return 'pistol';
    if (role === 'smg' || role === 'submachine-gun')
        return 'smg';
    if (role === 'heavy-machine-gun')
        return role;
    if (role.includes('machine-gun'))
        return 'machine-gun';
    if (role === 'shotgun')
        return role;
    if (['precision', 'sniper', 'marksman', 'anti-materiel'].includes(role))
        return 'sniper';
    if (['rocket', 'guided'].includes(role))
        return 'rocket';
    if (['mortar', 'grenade-launcher', 'automatic-grenade'].includes(role))
        return role;
    if (['rifle', 'carbine', 'battle-rifle', 'assault-rifle'].includes(role))
        return 'rifle';
    return null;
}
function append(s, segment) {
    const c = s.combat, turn = c ? (c.encounterId || c.title) + '|' + c.round + '|' + s.time : 'handling|' + ((s.combatAudioSerial || 0) + 1);
    if (s.combatFireCue?.turn === turn) {
        const cue = s.combatFireCue;
        cue.segments ||= [{ weaponId: cue.weaponId, category: cue.category, shooter: cue.shooter, shots: cue.shots, role: cue.role }];
        const last = cue.segments.at(-1);
        if (last.weaponId === segment.weaponId && last.shooter === segment.shooter && last.role === segment.role)
            last.shots += segment.shots;
        else
            cue.segments.push(segment);
        cue.shots += segment.shots;
        if (segment.shooter === 'player') {
            cue.weaponId = segment.weaponId;
            cue.category = segment.category;
            cue.shooter = segment.shooter;
        }
        return;
    }
    s.combatAudioSerial = (s.combatAudioSerial || 0) + 1;
    s.combatFireCue = { id: s.combatAudioSerial, turn, ...segment, segments: [{ ...segment }] };
}
// Each segment is committed only after actual discharge. Reliability failures stay silent.
export function recordCombatFire(s, p, x, shots) { const category = gunshotCategory(itemById[x.id]?.role || ''); if (!s.combat || !category || !Number.isInteger(shots) || shots <= 0)
    return; append(s, { weaponId: x.id, category, shooter: p.id, shots, role: 'fire' }); }
export function recordCombatEffect(s, weaponId, category, role) { append(s, { weaponId, category, shooter: 'player', shots: 1, role }); }
const clock = { later: (fn, ms) => setTimeout(fn, ms), cancel: id => clearTimeout(id), now: () => Date.now() };
export function recordingsFor(segment, role) {
    const category = segment.category, exact = effects.filter(t => t.category === category && t.roles.includes(role) && t.weaponIds.includes(segment.weaponId));
    if (exact.length)
        return exact;
    const matching = effects.filter(t => t.category === category && t.roles.includes(role));
    if (category === 'rifle' && role === 'fire')
        return [...gunshotManifest.filter(t => t.id === 'ak47-shot'), ...matching];
    if (matching.length)
        return matching.some(t => !t.weaponIds.length) ? matching.filter(t => !t.weaponIds.length) : matching;
    // Only known single-discharge legacy assets remain in the firing pool.
    return role === 'fire' ? gunshotManifest.filter(t => t.category === category && !['smg', 'rifle', 'machine-gun'].includes(category)) : [];
}
// State cues feed one bounded recorded-effects channel. Timers are playback only,
// never simulation events. Each actual shot uses one isolated recorded discharge.
export class CombatSoundPlayer {
    makeClip;
    reportError;
    timing;
    seen = new Set();
    active = new Set();
    timers = new Set();
    unlocked = false;
    enabled = true;
    volume = .25;
    rotation = new Map();
    nextAt = 0;
    constructor(makeClip, reportError = () => { }, timing = clock) {
        this.makeClip = makeClip;
        this.reportError = reportError;
        this.timing = timing;
    }
    unlock() { this.unlocked = true; }
    setEnabled(enabled) { this.enabled = enabled; if (!enabled)
        this.stop(); }
    setVolume(v) { this.volume = Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0; if (!this.volume)
        this.stop();
    else
        this.mixLevels(); }
    consume(cue, campaignId) {
        if (!cue || !Number.isInteger(cue.id) || cue.id < 1 || cue.shots < 1)
            return false;
        const key = campaignId + '|' + cue.id;
        if (this.seen.has(key))
            return false;
        this.seen.add(key);
        while (this.seen.size > 128)
            this.seen.delete(this.seen.values().next().value);
        if (!this.enabled || !this.unlocked || !this.volume)
            return false;
        const now = this.timing.now?.() ?? Date.now();
        let offset = Math.max(0, this.nextAt - now);
        for (const segment of cue.segments || [cue]) {
            if (!Number.isInteger(segment.shots) || segment.shots < 1)
                continue;
            const role = segment.role || 'fire', explosive = ['rocket', 'mortar', 'grenade-launcher'].includes(segment.category);
            for (let n = 0; n < segment.shots; n++) {
                const launch = explosive && role === 'fire' ? 'launch' : role;
                this.schedule({ ...cue, ...segment }, launch, offset);
                if (explosive || segment.category === 'automatic-grenade')
                    this.schedule({ ...cue, ...segment, category: segment.category === 'automatic-grenade' ? 'grenade-launcher' : segment.category }, 'impact', offset + 360);
                if (role === 'fire' && segment.category === 'sniper' && /bolt/i.test(itemById[segment.weaponId]?.mechanism || ''))
                    this.schedule({ ...cue, ...segment, category: 'mechanical' }, 'cycle', offset + 380);
                offset += role === 'fire' ? 140 : 70;
            }
        }
        this.nextAt = now + offset;
        return true;
    }
    schedule(cue, role, ms) { if (!ms) {
        this.play(cue, role);
        return;
    } const timer = this.timing.later(() => { this.timers.delete(timer); if (this.enabled && this.volume)
        this.play(cue, role); }, ms); this.timers.add(timer); }
    play(cue, role) {
        const options = recordingsFor(cue, role);
        if (!options.length)
            return;
        const key = cue.category + '|' + role + '|' + cue.weaponId, n = this.rotation.get(key) || 0, track = options[n % options.length];
        this.rotation.set(key, n + 1);
        const clip = this.makeClip(track.path, cue);
        this.active.add(clip);
        this.mixLevels();
        clip.playbackRate = 1 + (n % 3 - 1) * .015;
        const ended = () => { clip.onended = null; clip.onerror = null; clip.pause(); clip.remove?.(); this.active.delete(clip); this.mixLevels(); };
        clip.onended = ended;
        clip.onerror = () => { this.reportError(english("phrase.6f6f00c45f0935")); ended(); };
        try {
            clip.play()?.catch(() => { this.reportError(english("phrase.a685128ecc857b")); this.stop(); });
        }
        catch {
            this.reportError(english("phrase.6a347d857b3315"));
            this.stop();
        }
    }
    mixLevels() { const gain = this.volume * .55 / Math.max(1, this.active.size); for (const clip of this.active)
        clip.volume = gain; }
    stop() { this.nextAt = 0; for (const timer of this.timers)
        this.timing.cancel(timer); this.timers.clear(); for (const clip of this.active) {
        clip.onended = null;
        clip.onerror = null;
        clip.pause();
        clip.remove?.();
    } this.active.clear(); }
    resetHistory() { this.stop(); this.seen.clear(); }
    dispose() { this.stop(); this.unlocked = false; }
}
