/** Turning pages from right to left or left to right, or one long strip to scroll down. */
export type Layout = 'rtl' | 'ltr' | 'strip';

/** Everything Piko remembers for the reader. Pages are counted from 0. */
export type Library = {
	layout: Layout;
	/** Slugs of the manga saved to read later, newest first. */
	saved: string[];
	/** Black Jack chapters, by chapter number. */
	progress: Record<number, { page: number; finished: boolean; at: number }>;
	bookmarks: { chapter: number; page: number; at: number }[];
};

export const emptyLibrary: Library = { layout: 'rtl', saved: [], progress: {}, bookmarks: [] };

/**
 * Remembers the page. "lastShown" is the last page on the screen, which can be one further when
 * two pages are open. A finished chapter stays finished when it is opened again.
 */
export function readTo(
	library: Library,
	chapter: number,
	page: number,
	lastShown: number,
	lastPage: number,
	at: number
): Library {
	const before = library.progress[chapter];
	const finished = lastShown >= lastPage || (before?.finished ?? false);
	// Opening a chapter and leaving at once doesn't count as reading it.
	if (page === 0 && !before && !finished) return library;
	if (before?.page === page && before.finished === finished) return library;
	return { ...library, progress: { ...library.progress, [chapter]: { page, finished, at } } };
}

export const isBookmarked = (library: Library, chapter: number, page: number) =>
	library.bookmarks.some((mark) => mark.chapter === chapter && mark.page === page);

export function toggleBookmark(
	library: Library,
	chapter: number,
	page: number,
	at: number
): Library {
	const bookmarks = isBookmarked(library, chapter, page)
		? library.bookmarks.filter((mark) => mark.chapter !== chapter || mark.page !== page)
		: [{ chapter, page, at }, ...library.bookmarks];
	return { ...library, bookmarks };
}

export const toggleSaved = (library: Library, slug: string): Library => ({
	...library,
	saved: library.saved.includes(slug)
		? library.saved.filter((item) => item !== slug)
		: [slug, ...library.saved]
});

/**
 * What to read next: the chapter read most recently, or the one after it when that one is
 * finished. Nothing when the reader hasn't started or has caught up.
 */
export function nextToRead(library: Library, chapterNumbers: number[]) {
	const latest = Object.entries(library.progress).sort(([, a], [, b]) => b.at - a.at)[0];
	if (!latest) return undefined;
	const chapter = Number(latest[0]);
	const { page, finished } = latest[1];
	if (!finished) return { chapter, page };
	const following = chapterNumbers[chapterNumbers.indexOf(chapter) + 1];
	if (following === undefined) return undefined;
	const saved = library.progress[following];
	return { chapter: following, page: saved && !saved.finished ? saved.page : 0 };
}

function parseLayout(layout: unknown): Layout {
	// Older versions of Piko called the long strip "scroll".
	if (layout === 'strip' || layout === 'scroll') return 'strip';
	return layout === 'ltr' ? 'ltr' : 'rtl';
}

/** Reads saved data, ignoring anything missing or damaged. */
export function parseLibrary(text: string | null): Library {
	try {
		const saved = JSON.parse(text ?? '{}') as Partial<Library> | null;
		return {
			layout: parseLayout(saved?.layout),
			saved: Array.isArray(saved?.saved) ? saved.saved : [],
			progress: saved?.progress && typeof saved.progress === 'object' ? { ...saved.progress } : {},
			bookmarks: Array.isArray(saved?.bookmarks) ? saved.bookmarks : []
		};
	} catch {
		return emptyLibrary;
	}
}
