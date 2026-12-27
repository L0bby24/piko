import { BookOpen, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';
import { coverUrl } from '../blackJack';
import { mangaPath, type Manga } from '../catalog';
import { useDetails } from '../useDetails';

export function Cover({ manga, className = '' }: { manga: Manga; className?: string }) {
	const { status, details } = useDetails();
	// Piko has its own copy of the cover for the manga that can be read here.
	const src = manga.read === 'piko' ? coverUrl : details.get(manga.kitsu)?.poster;
	const box = `aspect-5/7 w-full rounded-lg bg-panel ${className}`;
	if (src) return <img src={src} alt="" loading="lazy" className={`${box} object-cover`} />;
	return (
		<div
			className={`${box} grid place-items-center p-3 text-center text-soft ${status === 'loading' ? 'animate-pulse motion-reduce:animate-none' : ''}`}
		>
			{status !== 'loading' && manga.title}
		</div>
	);
}

export function MangaCard({ manga }: { manga: Manga }) {
	return (
		<Link to={mangaPath(manga.slug)} className="group block rounded-lg">
			<div className="overflow-hidden rounded-lg">
				<Cover
					manga={manga}
					className="transition-[scale] duration-300 group-hover:scale-105 motion-reduce:transition-none"
				/>
			</div>
			<h3 className="mt-2.5 leading-snug font-semibold group-hover:text-carrot-light">
				{manga.title}
			</h3>
			<p className="mt-1 flex items-center gap-1.5 text-sm text-soft">
				{manga.read === 'piko' ? (
					<>
						<BookOpen className="size-4 text-carrot" aria-hidden /> Read here
					</>
				) : (
					<>
						<ExternalLink className="size-4" aria-hidden /> Read on {manga.read.site}
					</>
				)}
			</p>
		</Link>
	);
}

export function MangaGrid({ manga }: { manga: Manga[] }) {
	return (
		<ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-x-5">
			{manga.map((item) => (
				<li key={item.slug}>
					<MangaCard manga={item} />
				</li>
			))}
		</ul>
	);
}
