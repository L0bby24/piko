import { Search } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { KitsuNotice } from '../components/KitsuNotice';
import { MangaGrid } from '../components/MangaCard';
import { catalog } from '../catalog';
import { useDetails } from '../useDetails';

// "spyxfamily", "Spy x Family" and "spy-x-family" should all match.
const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '');

export function MangaListPage() {
	const { details } = useDetails();
	// Kept in the address, so Back returns to the same results.
	const [params, setParams] = useSearchParams();
	const search = params.get('search') ?? '';
	const genre = params.get('genre') ?? '';

	const genres = [...new Set([...details.values()].flatMap((item) => item.genres))].sort();
	const found = catalog.filter(
		(manga) =>
			plain(manga.title).includes(plain(search)) &&
			// Until the genres have loaded, show everything instead of nothing.
			(!genre || details.size === 0 || details.get(manga.kitsu)?.genres.includes(genre))
	);

	function update(name: string, value: string) {
		setParams(
			(now) => {
				if (value) now.set(name, value);
				else now.delete(name);
				return now;
			},
			{ replace: true }
		);
	}

	return (
		<>
			<title>Manga | Piko</title>
			<h1 className="text-3xl font-extrabold sm:text-4xl">Manga</h1>
			<div className="mt-6 mb-8 flex flex-wrap gap-3">
				<label className="relative min-w-56 flex-1 sm:max-w-sm">
					<span className="sr-only">Search by title</span>
					<Search
						className="pointer-events-none absolute top-3 left-3 size-5 text-soft"
						aria-hidden
					/>
					<input
						type="search"
						placeholder="Search by title"
						value={search}
						onChange={(event) => update('search', event.target.value)}
						className="h-11 w-full rounded-lg bg-panel pr-3 pl-10 placeholder:text-soft"
					/>
				</label>
				<label>
					<span className="sr-only">Genre</span>
					<select
						value={genre}
						onChange={(event) => update('genre', event.target.value)}
						className="h-11 rounded-lg border-r-8 border-transparent bg-panel px-3"
					>
						<option value="">All genres</option>
						{genre && !genres.includes(genre) && <option>{genre}</option>}
						{genres.map((name) => (
							<option key={name}>{name}</option>
						))}
					</select>
				</label>
			</div>
			<KitsuNotice />
			{found.length > 0 ? (
				<MangaGrid manga={found} />
			) : (
				<div>
					<p className="text-lg">No manga found{search && ` for “${search}”`}.</p>
					<button
						type="button"
						className="button-plain mt-4"
						onClick={() => setParams({}, { replace: true })}
					>
						Show all manga
					</button>
				</div>
			)}
		</>
	);
}
