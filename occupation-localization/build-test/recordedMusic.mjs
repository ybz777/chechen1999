import { english } from './messages.mjs';
export function recordedMusicGroups(all) { const tracks = all.filter(t => t.type === 'music'); const groups = []; tracks.forEach((track, index) => { const label = track.category || english("phrase.598721d5364e5f"); let group = groups.find(g => g.label === label); if (!group) {
    group = { label, entries: [] };
    groups.push(group);
} group.entries.push({ track, index }); }); return groups; }
export function recordedTrackLabel(track) { const title = track.displayTitle || track.title.split(' · ')[0]; const period = track.periodLabel || track.recordingPeriod || track.recordingYear; return [title, track.performer, period].filter(Boolean).join(' · '); }
export function nextRecordedTrack(index, count, direction = 1) { return count > 0 ? ((index + direction) % count + count) % count : 0; }
