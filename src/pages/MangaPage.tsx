import { Bookmark, BookmarkCheck, Check, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { Credit } from '../components/Credit';
import { KitsuNotice } from '../components/KitsuNotice';
import { Cover } from '../components/MangaCard';
import { BLACK_JACK, chapterPath, chapters, pageCount } from '../blackJack';
import { findManga } from '../catalog';
import { nextToRead, toggleSaved } from '../library';
import { useDetails } from '../useDetails';
import { updateLibrary, useLibrary } from '../useLibrary';
import { NotFoundPage } from './NotFoundPage';

export function MangaPage() {
	const manga = findManga(useParams().slug);
	const { status, details } = useDetails();
	const library = useLibrary();
	if (!manga) return <NotFoundPage />;

	const about = details.get(manga.kitsu);
	const saved = library.saved.includes(manga.slug);
	const next = nextToRead(
		library,
		chapters.map((chapter) => chapter.number)
	);
	const facts = [
		about?.year && `Started in ${about.year}`,
		about?.status,
		about?.chapters && `${about.chapters} chapters`
	].filter(Boolean);

	return (
		<>
			<title>{`${manga.title} | Piko`}</title>
			<KitsuNotice />
			<div className="grid gap-6 sm:grid-cols-[13rem_1fr] sm:gap-10 lg:grid-cols-[17rem_1fr]">
				<div className="w-44 sm:w-auto">
					<Cover manga={manga} />
				</div>
				<div>
					<h1 className="text-3xl leading-tight font-extrabold sm:text-4xl">{manga.title}</h1>
					{manga.read === 'piko' && <p className="mt-2 text-lg">by {BLACK_JACK.author}</p>}
					{facts.length > 0 && <p className="mt-2 text-soft">{facts.join(', ')}</p>}
					{about && about.genres.length > 0 && (
						<ul className="mt-4 flex flex-wrap gap-2">
							{about.genres.map((genre) => (
								<li key={genre}>
									<Link
										to={`/manga?genre=${encodeURIComponent(genre)}`}
										className="block rounded-md bg-panel px-3 py-1.5 text-sm transition-colors hover:bg-raised"
									>
										{genre}
									</Link>
								</li>
							))}
						</ul>
					)}

					<div className="mt-6 flex flex-wrap gap-3">
						{manga.read === 'piko' ? (
							<Link to={chapterPath(next?.chapter ?? 1)} className="button-main">
								{next ? 'Continue reading' : 'Read chapter 1'}
							</Link>
						) : (
							<a href={manga.read.url} target="_blank" rel="noreferrer" className="button-main">
								Read on {manga.read.site} <ExternalLink className="size-4" aria-hidden />
							</a>
						)}
						<button
							type="button"
							className="button-plain"
							aria-pressed={saved}
							onClick={() => updateLibrary((now) => toggleSaved(now, manga.slug))}
						>
							{saved ? (
								<BookmarkCheck className="size-5 text-carrot" aria-hidden />
							) : (
								<Bookmark className="size-5" aria-hidden />
							)}
							{saved ? 'Saved' : 'Save for later'}
						</button>
					</div>
					{manga.read !== 'piko' && (
						<p className="mt-3 max-w-prose text-sm text-soft">
							{manga.read.site} is the official English publisher. It opens in a new tab, and some
							chapters may need a membership.
						</p>
					)}

					{status === 'loading' && (
						<div className="mt-8 max-w-prose animate-pulse space-y-3 motion-reduce:animate-none">
							<div className="h-4 rounded bg-panel" />
							<div className="h-4 rounded bg-panel" />
							<div className="h-4 w-2/3 rounded bg-panel" />
						</div>
					)}
					{about?.story && (
						<section className="mt-8">
							<h2 className="mb-2 text-xl font-bold">Story</h2>
							<p className="max-w-prose leading-relaxed whitespace-pre-line">{about.story}</p>
							<p className="mt-3 text-sm text-soft">
								Details from{' '}
								<a className="text-link" href={`https://kitsu.app/manga/${manga.kitsu}`}>
									Kitsu
								</a>
							</p>
						</section>
					)}
				</div>
			</div>

			{manga.read === 'piko' && (
				<section className="mt-14">
					<h2 className="text-2xl font-bold">Volume 1</h2>
					<p className="mt-1 mb-5 text-soft">Includes realistic surgery and injury scenes.</p>
					<ul className="divide-y divide-line border-y border-line">
						{chapters.map((chapter) => {
							const progress = library.progress[chapter.number];
							return (
								<li key={chapter.number}>
									<Link
										to={chapterPath(chapter.number)}
										className="group flex items-center gap-4 py-3.5"
									>
										<span className="w-6 text-right text-lg font-bold text-soft tabular-nums">
											{chapter.number}
										</span>
										<span className="min-w-0 flex-1 font-semibold group-hover:text-carrot-light">
											{chapter.title}
										</span>
										<span className="flex shrink-0 items-center gap-1.5 text-sm text-soft">
											{progress?.finished ? (
												<>
													<Check className="size-4 text-carrot" aria-hidden /> Read
												</>
											) : progress ? (
												`Page ${progress.page + 1} of ${pageCount(chapter)}`
											) : (
												`${pageCount(chapter)} pages`
											)}
										</span>
									</Link>
								</li>
							);
						})}
					</ul>
					<div className="mt-6">
						<Credit />
					</div>
				</section>
			)}
		</>
	);
}
