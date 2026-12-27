import { catalog } from './catalog';

/** What Piko shows about a manga, from the Kitsu API. */
export type Details = {
	poster?: string;
	story?: string;
	year?: string;
	status?: string;
	chapters?: number;
	genres: string[];
};

type Answer = {
	data: {
		id: string;
		attributes: {
			synopsis?: string | null;
			startDate?: string | null;
			status?: string | null;
			chapterCount?: number | null;
			posterImage?: { medium?: string; original?: string } | null;
		};
		relationships?: { categories?: { data?: { id: string }[] } };
	}[];
	included?: { id: string; attributes: { title: string } }[];
};

const API = 'https://kitsu.io/api/edge/manga';
const PER_REQUEST = 20; // The most Kitsu gives at once.

// Kitsu has hundreds of categories, so only the ones people browse by are kept.
const GENRES = new Set([
	'Action',
	'Adventure',
	'Comedy',
	'Drama',
	'Fantasy',
	'Historical',
	'Horror',
	'Martial Arts',
	'Medical',
	'Mystery',
	'Romance',
	'School Life',
	'Science Fiction',
	'Slice of Life',
	'Sports',
	'Super Power',
	'Supernatural',
	'Thriller'
]);

const STATUS: Record<string, string> = {
	current: 'still running',
	finished: 'finished',
	tba: 'not yet out',
	unreleased: 'not yet out',
	upcoming: 'coming soon'
};

/** Turns Kitsu's answer into details, by Kitsu number. */
export function readAnswer(answer: Answer): Map<number, Details> {
	const titles = new Map(answer.included?.map((item) => [item.id, item.attributes.title]));
	return new Map(
		answer.data.map(({ id, attributes, relationships }) => [
			Number(id),
			{
				poster: attributes.posterImage?.medium ?? attributes.posterImage?.original,
				story: attributes.synopsis?.trim() || undefined,
				year: attributes.startDate?.slice(0, 4),
				status: STATUS[attributes.status ?? ''],
				chapters: attributes.chapterCount ?? undefined,
				genres: (relationships?.categories?.data ?? [])
					.map((category) => titles.get(category.id) ?? '')
					.filter((title) => GENRES.has(title))
					.sort()
			}
		])
	);
}

async function request(ids: number[]) {
	const query = new URLSearchParams({
		'filter[id]': ids.join(','),
		'page[limit]': String(PER_REQUEST),
		include: 'categories',
		'fields[categories]': 'title',
		'fields[manga]': 'synopsis,startDate,status,chapterCount,posterImage,categories'
	});
	const response = await fetch(`${API}?${query}`, {
		headers: { Accept: 'application/vnd.api+json' },
		signal: AbortSignal.timeout(15_000)
	});
	if (!response.ok) throw new Error(`Kitsu answered ${response.status}`);
	return readAnswer((await response.json()) as Answer);
}

/** Gets the details of every manga in Piko's list. */
export async function loadDetails(): Promise<Map<number, Details>> {
	const ids = catalog.map((manga) => manga.kitsu);
	const groups: number[][] = [];
	for (let start = 0; start < ids.length; start += PER_REQUEST) {
		groups.push(ids.slice(start, start + PER_REQUEST));
	}
	const answers = await Promise.all(groups.map(request));
	return new Map(answers.flatMap((answer) => [...answer]));
}
