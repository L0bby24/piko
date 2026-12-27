/**
 * "Give My Regards to Black Jack" by Shuho Sato, volume 1. The author lets anyone share it
 * when the title and author are shown: https://densho810.com/free/
 */
export const BLACK_JACK = {
	slug: 'black-jack',
	title: 'Give My Regards to Black Jack',
	author: 'Shuho Sato',
	terms: 'https://densho810.com/free/',
	pageWidth: 1000,
	pageHeight: 1414
};

export type Chapter = { number: number; title: string; first: number; last: number };

/** First and last are page numbers in the volume. Blank pages between chapters are left out. */
export const chapters: Chapter[] = [
	{ number: 1, title: 'Night of the Intern', first: 1, last: 58 },
	{ number: 2, title: 'Eels and Godhands', first: 61, last: 84 },
	{ number: 3, title: 'The Price of Being 75', first: 87, last: 108 },
	{ number: 4, title: 'Summer Clouds', first: 111, last: 142 },
	{ number: 5, title: 'Surgery, Internists, Departments, and Saito', first: 145, last: 164 },
	{ number: 6, title: 'The First Lie', first: 167, last: 186 },
	{ number: 7, title: 'The Top-Tier Trap', first: 189, last: 209 }
];

export const pageCount = (chapter: Chapter) => chapter.last - chapter.first + 1;

export const findChapter = (number: number) =>
	chapters.find((chapter) => chapter.number === number);

export const pageUrl = (chapter: Chapter, page: number) =>
	`${import.meta.env.BASE_URL}manga/black-jack/${String(chapter.first + page).padStart(3, '0')}.webp`;

export const coverUrl = `${import.meta.env.BASE_URL}manga/black-jack/001.webp`;

/** Pages in links are counted from 1, and everywhere in the code from 0. */
export const chapterPath = (number: number, page?: number) =>
	`/manga/black-jack/${number}${page === undefined ? '' : `?page=${page + 1}`}`;

/**
 * Groups pages the way an open book shows them. The cover is alone, then pages 2 and 3 of the
 * volume face each other, then 4 and 5, so two-page drawings join up.
 */
export function openPages(chapter: Chapter): number[][] {
	const groups: number[][] = [];
	for (let page = 0; page < pageCount(chapter); page++) {
		const facesPrevious = (chapter.first + page) % 2 === 1;
		const previous = groups.at(-1);
		if (facesPrevious && previous?.length === 1) previous.push(page);
		else groups.push([page]);
	}
	return groups;
}
