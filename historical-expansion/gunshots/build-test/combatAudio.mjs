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
export const gunshotTracks = gunshotManifest;
export function gunshotCategory(role) {
    if (role === 'sidearm' || role === 'pistol' || role === 'revolver' || role === 'machine-pistol')
        return 'pistol';
    if (role === 'smg')
        return 'smg';
    if (role.includes('machine-gun'))
        return 'machine-gun';
    if (role === 'shotgun')
        return 'shotgun';
    if (['rifle', 'precision', 'sniper', 'marksman', 'anti-materiel', 'carbine', 'battle-rifle', 'assault-rifle'].includes(role))
        return 'rifle';
    return null;
}
// Called only after the engine resolves actual firearm discharge. A spent round
// caused by a reliability failure is intentionally silent, as are explosives.
export function recordCombatFire(s, p, x, shots) {
    const combat = s.combat, category = gunshotCategory(itemById[x.id]?.role || 'rifle');
    if (!combat || !category || !Number.isInteger(shots) || shots <= 0)
        return;
    const turn = (combat.encounterId || combat.title) + '|' + combat.round + '|' + s.time;
    const cue = s.combatFireCue;
    if (cue?.turn === turn) {
        cue.shots += shots;
        // One cue per resolved round keeps a large squad from creating an audio pileup.
        // When the player fires, their weapon takes precedence over support fire.
        if (p.id === 'player') {
            cue.weaponId = x.id;
            cue.category = category;
            cue.shooter = p.id;
        }
        return;
    }
    s.combatAudioSerial = (s.combatAudioSerial || 0) + 1;
    s.combatFireCue = { id: s.combatAudioSerial, turn, weaponId: x.id, category, shooter: p.id, shots };
}
// Single independent media channel: no reference to the music player, no delayed
// stale sounds after mute, and at most two pending rounds behind the active clip.
export class CombatSoundPlayer {
    makeClip;
    reportError;
    seen = new Set();
    queue = [];
    active = null;
    unlocked = false;
    enabled = true;
    volume = .25;
    rotation = new Map();
    constructor(makeClip, reportError = () => { }) {
        this.makeClip = makeClip;
        this.reportError = reportError;
    }
    unlock() { this.unlocked = true; }
    setEnabled(enabled) { this.enabled = enabled; if (!enabled)
        this.stop(); }
    setVolume(volume) { this.volume = Number.isFinite(volume) ? Math.max(0, Math.min(1, volume)) : 0; if (!this.volume)
        this.stop();
    else if (this.active)
        this.active.volume = this.volume * .75; }
    consume(cue, campaignId) {
        if (!cue || !Number.isInteger(cue.id) || cue.id < 1 || cue.shots < 1 || !gunshotTracks.some(t => t.category === cue.category))
            return false;
        const key = campaignId + '|' + cue.id;
        if (this.seen.has(key))
            return false;
        this.seen.add(key);
        while (this.seen.size > 128)
            this.seen.delete(this.seen.values().next().value);
        if (!this.enabled || !this.unlocked || this.volume <= 0)
            return false;
        if (this.active) {
            this.queue.push({ cue, key });
            if (this.queue.length > 2)
                this.queue.shift();
            return true;
        }
        this.start({ cue, key });
        return true;
    }
    start(request) {
        const options = gunshotTracks.filter(t => t.category === request.cue.category);
        if (!options.length || !this.enabled || !this.volume)
            return;
        const next = this.rotation.get(request.cue.category) || 0, track = options[next % options.length];
        this.rotation.set(request.cue.category, next + 1);
        const clip = this.makeClip(track.path, request.cue);
        this.active = clip;
        clip.volume = this.volume * .75;
        const ended = () => { if (this.active !== clip)
            return; clip.onended = null; clip.onerror = null; clip.pause(); clip.remove?.(); this.active = null; const next = this.queue.shift(); if (next)
            this.start(next); };
        clip.onended = ended;
        clip.onerror = () => { this.reportError('A combat recording could not load.'); ended(); };
        try {
            const result = clip.play();
            result?.catch(() => { if (this.active !== clip)
                return; this.queue = []; this.reportError('Press an audio control to allow combat recordings in this browser.'); ended(); });
        }
        catch {
            this.queue = [];
            this.reportError('Combat recording playback is unavailable.');
            ended();
        }
    }
    stop() { this.queue = []; if (this.active) {
        this.active.onended = null;
        this.active.onerror = null;
        this.active.pause();
        this.active.remove?.();
        this.active = null;
    } }
    resetHistory() { this.stop(); this.seen.clear(); }
    dispose() { this.stop(); this.unlocked = false; }
}
