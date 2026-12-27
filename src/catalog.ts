export type Manga = {
	slug: string;
	title: string;
	/** The manga's number on Kitsu, where its cover and details come from. */
	kitsu: number;
	/** The official page to read it, or "piko" when it can be read right here. */
	read: 'piko' | { site: string; url: string };
};

const viz = (slug: string, title: string, kitsu: number, page = slug): Manga => ({
	slug,
	title,
	kitsu,
	read: { site: 'VIZ', url: `https://www.viz.com/shonenjump/chapters/${page}` }
});

export const catalog: Manga[] = [
	{ slug: 'black-jack', title: 'Give My Regards to Black Jack', kitsu: 3556, read: 'piko' },
	viz('one-piece', 'One Piece', 38),
	viz('jujutsu-kaisen', 'Jujutsu Kaisen', 40815),
	viz('spy-x-family', 'Spy x Family', 54448),
	viz('demon-slayer', 'Demon Slayer', 37280, 'demon-slayer-kimetsu-no-yaiba'),
	viz('my-hero-academia', 'My Hero Academia', 26004),
	viz('naruto', 'Naruto', 35),
	viz('haikyu', 'Haikyu!!', 12619),
	viz('one-punch-man', 'One-Punch Man', 24147),
	viz('dragon-ball', 'Dragon Ball', 111),
	viz('dragon-ball-super', 'Dragon Ball Super', 35985),
	viz('bleach', 'Bleach', 37),
	viz('death-note', 'Death Note', 57),
	viz('hunter-x-hunter', 'Hunter x Hunter', 68),
	viz('kagurabachi', 'Kagurabachi', 69379),
	viz('dandadan', 'Dandadan', 59289),
	viz('sakamoto-days', 'Sakamoto Days', 58159),
	viz('kaiju-no-8', 'Kaiju No. 8', 56808),
	viz('blue-box', 'Blue Box', 59240),
	viz('black-clover', 'Black Clover', 27527),
	viz('dr-stone', 'Dr. Stone', 38860),
	viz('assassination-classroom', 'Assassination Classroom', 19682),
	viz('mashle', 'Mashle: Magic and Muscles', 55857),
	viz('blue-exorcist', 'Blue Exorcist', 24155),
	viz('witch-watch', 'Witch Watch', 58718),
	viz('boruto-two-blue-vortex', 'Boruto: Two Blue Vortex', 68713),
	viz('yuyu-hakusho', 'YuYu Hakusho', 138)
];

export const findManga = (slug: string | undefined) => catalog.find((manga) => manga.slug === slug);

export const mangaPath = (slug: string) => `/manga/${slug}`;
