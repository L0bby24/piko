import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { chapters, openPages, pageCount } from './blackJack';
import { catalog } from './catalog';
import { readAnswer } from './kitsu';
import {
	emptyLibrary,
	isBookmarked,
	nextToRead,
	parseLibrary,
	readTo,
	toggleBookmark,
	toggleSaved
} from './library';

const numbers = [1, 2, 3];
const read = (chapter: number, page: number, at: number, library = emptyLibrary) =>
	readTo(library, chapter, page, page, 4, at);

describe('reading progress', () => {
	it('does not count a chapter that was only opened', () => {
		expect(read(1, 0, 1)).toBe(emptyLibrary);
	});

	it('remembers the page and finishes on the last one', () => {
		const halfway = read(1, 2, 1);
		expect(halfway.progress[1]).toEqual({ page: 2, finished: false, at: 1 });
		expect(read(1, 4, 2, halfway).progress[1]?.finished).toBe(true);
	});

	it('finishes when the last page is the second of two open pages', () => {
		expect(readTo(emptyLibrary, 1, 3, 4, 4, 1).progress[1]).toEqual({
			page: 3,
			finished: true,
			at: 1
		});
	});

	it('keeps a finished chapter finished when it is read again', () => {
		expect(read(1, 1, 2, read(1, 4, 1)).progress[1]).toEqual({ page: 1, finished: true, at: 2 });
	});
});

describe('what to read next', () => {
	it('is nothing for a new reader', () => {
		expect(nextToRead(emptyLibrary, numbers)).toBeUndefined();
	});

	it('is the chapter read most recently', () => {
		expect(nextToRead(read(1, 3, 2, read(3, 2, 1)), numbers)).toEqual({ chapter: 1, page: 3 });
	});

	it('moves on after a finished chapter, and stops at the end', () => {
		expect(nextToRead(read(1, 4, 1), numbers)).toEqual({ chapter: 2, page: 0 });
		expect(nextToRead(read(3, 4, 1), numbers)).toBeUndefined();
	});
});

describe('saving', () => {
	it('adds and removes a bookmark', () => {
		const added = toggleBookmark(emptyLibrary, 2, 5, 1);
		expect(isBookmarked(added, 2, 5)).toBe(true);
		expect(isBookmarked(added, 2, 4)).toBe(false);
		expect(toggleBookmark(added, 2, 5, 2).bookmarks).toEqual([]);
	});

	it('adds and removes a manga, newest first', () => {
		const two = toggleSaved(toggleSaved(emptyLibrary, 'naruto'), 'bleach');
		expect(two.saved).toEqual(['bleach', 'naruto']);
		expect(toggleSaved(two, 'naruto').saved).toEqual(['bleach']);
	});

	it('survives being saved and loaded', () => {
		const library = toggleSaved(toggleBookmark(read(1, 2, 1), 1, 2, 1), 'naruto');
		expect(parseLibrary(JSON.stringify(library))).toEqual(library);
	});

	it('starts fresh when the data is missing or damaged', () => {
		for (const text of [null, '', 'null', '{oops', '[]']) {
			expect(parseLibrary(text)).toEqual(emptyLibrary);
		}
	});
});

describe('Black Jack', () => {
	it('has a file for every page', () => {
		for (const chapter of chapters) {
			for (let page = chapter.first; page <= chapter.last; page++) {
				const file = `public/manga/black-jack/${String(page).padStart(3, '0')}.webp`;
				expect(existsSync(file), file).toBe(true);
			}
		}
	});

	it('opens facing pages together, so two-page drawings join up', () => {
		// The cover is alone. The first two-page drawing is on pages 4 and 5.
		expect(openPages(chapters[0]!).slice(0, 3)).toEqual([[0], [1, 2], [3, 4]]);
		// Chapter 4 has one on pages 136 and 137 of the volume.
		expect(openPages(chapters[3]!)).toContainEqual([136 - 111, 137 - 111]);
	});

	it('shows every page once', () => {
		for (const chapter of chapters) {
			expect(openPages(chapter).flat()).toEqual([...Array(pageCount(chapter)).keys()]);
		}
	});
});

describe('the manga list', () => {
	it('has no repeated manga', () => {
		expect(new Set(catalog.map((manga) => manga.slug)).size).toBe(catalog.length);
		expect(new Set(catalog.map((manga) => manga.kitsu)).size).toBe(catalog.length);
	});

	it("reads Kitsu's answer, even with missing details", () => {
		const details = readAnswer({
			data: [
				{
					id: '38',
					attributes: {
						synopsis: ' Pirates. ',
						startDate: '1997-07-22',
						status: 'current',
						chapterCount: null,
						posterImage: { medium: 'cover.jpg' }
					},
					relationships: { categories: { data: [{ id: '1' }, { id: '2' }] } }
				},
				{ id: '57', attributes: {} }
			],
			included: [
				{ id: '1', attributes: { title: 'Adventure' } },
				{ id: '2', attributes: { title: 'Fantasy World' } }
			]
		});
		expect(details.get(38)).toEqual({
			poster: 'cover.jpg',
			story: 'Pirates.',
			year: '1997',
			status: 'still running',
			chapters: undefined,
			genres: ['Adventure']
		});
		expect(details.get(57)?.genres).toEqual([]);
	});
});

it('keeps the reading mode, including the names older versions used', () => {
	const layoutOf = (layout: unknown) => parseLibrary(JSON.stringify({ layout })).layout;
	expect(layoutOf('ltr')).toBe('ltr');
	expect(layoutOf('strip')).toBe('strip');
	expect(layoutOf('scroll')).toBe('strip');
	expect(layoutOf('pages')).toBe('rtl');
	expect(layoutOf('sideways')).toBe('rtl');
});
