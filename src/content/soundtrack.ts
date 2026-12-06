// Soundtrack - Midori Beauty
// Seven instrumental tracks for the floating music player, played in
// random order (shuffled, played through once, then shuffled again).
// Files live in public/assets/audio/ as mp3. Titles below are
// placeholders - replace them with the real song titles when the
// audio files arrive. If a file is missing, the player skips it;
// if none of the seven can be loaded, the player stays hidden.

export interface SoundtrackTrack {
	src: string;
	title: string;
}

export const soundtrack: SoundtrackTrack[] = [
	{ src: '/assets/audio/track-01.mp3', title: 'Bài 1' },
	{ src: '/assets/audio/track-02.mp3', title: 'Bài 2' },
	{ src: '/assets/audio/track-03.mp3', title: 'Bài 3' },
	{ src: '/assets/audio/track-04.mp3', title: 'Bài 4' },
	{ src: '/assets/audio/track-05.mp3', title: 'Bài 5' },
	{ src: '/assets/audio/track-06.mp3', title: 'Bài 6' },
	{ src: '/assets/audio/track-07.mp3', title: 'Bài 7' },
];
