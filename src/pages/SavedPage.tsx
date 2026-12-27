import { BookmarkX } from 'lucide-react';
import { Link } from 'react-router';
import { MangaGrid } from '../components/MangaCard';
import { chapterPath, chapters, findChapter, pageCount, pageUrl } from '../blackJack';
import { findManga } from '../catalog';
import { toggleBookmark } from '../library';
import { updateLibrary, useLibrary } from '../useLibrary';

export function SavedPage() {
	const library = useLibrary();
	const saved = library.saved.flatMap((slug) => findManga(slug) ?? []);
	const reading = chapters.filter(({ number }) => {
		const progress = library.progress[number];
		return progress && !progress.finished;
	});

	return (
		<>
			<title>Saved | Piko</title>
			<h1 className="text-3xl font-extrabold sm:text-4xl">Saved</h1>
			<p className="mt-2 text-soft">Kept only in this browser. You don't need an account.</p>

			<section className="mt-10">
				<h2 className="mb-5 text-2xl font-bold">Your manga</h2>
				{saved.length > 0 ? (
					<MangaGrid manga={saved} />
				) : (
					<p className="max-w-prose text-soft">
						Nothing saved yet. Open a{' '}
						<Link to="/manga" className="text-link">
							manga
						</Link>{' '}
						and choose “Save for later”.
					</p>
				)}
			</section>

			{reading.length > 0 && (
				<section className="mt-14">
					<h2 className="mb-5 text-2xl font-bold">Still reading</h2>
					<ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
						{reading.map((chapter) => {
							const { page } = library.progress[chapter.number]!;
							return (
								<PageRow
									key={chapter.number}
									chapter={chapter.number}
									page={page}
									to={chapterPath(chapter.number)}
									text={`Page ${page + 1} of ${pageCount(chapter)}`}
								/>
							);
						})}
					</ul>
				</section>
			)}

			<section className="mt-14">
				<h2 className="mb-5 text-2xl font-bold">Bookmarks</h2>
				{library.bookmarks.length > 0 ? (
					<ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
						{library.bookmarks.map((mark) => (
							<PageRow
								key={`${mark.chapter}-${mark.page}`}
								chapter={mark.chapter}
								page={mark.page}
								to={chapterPath(mark.chapter, mark.page)}
								text={`Page ${mark.page + 1}`}
								onRemove={() =>
									updateLibrary((now) => toggleBookmark(now, mark.chapter, mark.page, Date.now()))
								}
							/>
						))}
					</ul>
				) : (
					<p className="max-w-prose text-soft">
						No bookmarks yet. While reading in Piko, use the bookmark button at the top to save a
						page.
					</p>
				)}
			</section>
		</>
	);
}

type RowProps = { chapter: number; page: number; to: string; text: string; onRemove?: () => void };

function PageRow({ chapter: number, page, to, text, onRemove }: RowProps) {
	const chapter = findChapter(number);
	if (!chapter) return null;
	return (
		<li className="flex items-center gap-2 rounded-lg bg-panel pr-2">
			<Link to={to} className="group flex min-w-0 flex-1 items-center gap-4 rounded-lg">
				<img
					src={pageUrl(chapter, page)}
					alt=""
					loading="lazy"
					className="h-24 w-17 shrink-0 rounded-l-lg object-cover"
				/>
				<span className="min-w-0 py-2">
					<span className="block truncate font-semibold group-hover:text-carrot-light">
						{chapter.title}
					</span>
					<span className="text-sm text-soft">
						Chapter {number}. {text}
					</span>
				</span>
			</Link>
			{onRemove && (
				<button
					type="button"
					className="button-icon"
					aria-label={`Remove bookmark: chapter ${number}, page ${page + 1}`}
					onClick={onRemove}
				>
					<BookmarkX className="size-5" aria-hidden />
				</button>
			)}
		</li>
	);
}
