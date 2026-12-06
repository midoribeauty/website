// Soundtrack - Midori Beauty
// Seven instrumental tracks for the floating music player, played in
// random order (shuffled, played through once, then shuffled again).
// Files live in public/assets/audio/ as mp3. Titles below are the real
// song titles (the MB Collection, received from Anh 2026-12-06).
// If a file is missing, the player skips it; if none of the seven can
// be loaded, the player stays hidden.

export interface SoundtrackTrack {
	src: string;
	title: string;
}

export const soundtrack: SoundtrackTrack[] = [
	{ src: '/assets/audio/track-01.mp3', title: 'When the Mirror Turns Kind (Jazz Version 2)' },
	{ src: '/assets/audio/track-02.mp3', title: 'A Softer Light (Jazz Version)' },
	{ src: '/assets/audio/track-03.mp3', title: 'Come Home to Glow' },
	{ src: '/assets/audio/track-04.mp3', title: 'Kind Again (Jazz Version)' },
	{ src: '/assets/audio/track-05.mp3', title: 'Soft Morning Glow' },
	{ src: '/assets/audio/track-06.mp3', title: 'Amber Glow' },
	{ src: '/assets/audio/track-07.mp3', title: 'When the Mirror Turns Kind (Jazz Version 1)' },
];
