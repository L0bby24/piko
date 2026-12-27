import { Link } from 'react-router';
import { KitsuNotice } from '../components/KitsuNotice';
import { MangaGrid } from '../components/MangaCard';
import {
	BLACK_JACK,
	chapterPath,
	chapters,
	coverUrl,
	findChapter,
	pageCount,
	pageUrl
} from '../blackJack';
import { catalog, mangaPath } from '../catalog';
import { nextToRead } from '../library';
import { useLibrary } from '../useLibrary';

const popular = catalog.filter((manga) => manga.read !== 'piko').slice(0, 12);
const numbers = chapters.map((chapter) => chapter.number);

export function HomePage() {
	return (
		<>
			<title>Piko</title>
			<Feature />
			<section className="mt-14">
				<div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
					<h2 className="text-2xl font-bold">Popular manga</h2>
					<Link to="/manga" className="text-link py-1 font-medium">
						See all {catalog.length} manga
					</Link>
				</div>
				<KitsuNotice />
				<MangaGrid manga={popular} />
			</section>
		</>
	);
}

/** The manga that can be read right here, opened where the reader stopped. */
function Feature() {
	const next = nextToRead(useLibrary(), numbers);
	const chapter = findChapter(next?.chapter ?? 1)!;

	return (
		<section className="grid items-center gap-6 md:grid-cols-[3fr_2fr] md:gap-10">
			<Link
				to={chapterPath(chapter.number)}
				tabIndex={-1}
				aria-hidden
				className="flex aspect-video flex-row-reverse overflow-hidden rounded-xl bg-panel"
			>
				{/* The opening two-page drawing, which reads from right to left. */}
				{[3, 4].map((page) => (
					<img
						key={page}
						src={pageUrl(chapters[0]!, page)}
						alt=""
						className="h-full w-1/2 object-cover"
					/>
				))}
			</Link>
			<div className="flex items-start gap-5">
				<img src={coverUrl} alt="" className="hidden w-24 rounded-md sm:block md:hidden xl:block" />
				<div>
					<h1 className="text-3xl leading-tight font-extrabold sm:text-4xl">
						{next ? chapter.title : BLACK_JACK.title}
					</h1>
					<p className="mt-3 text-lg text-soft">
						{next ? (
							<>
								{BLACK_JACK.title}, chapter {chapter.number}
								{next.page > 0 && `. You're on page ${next.page + 1} of ${pageCount(chapter)}.`}
							</>
						) : (
							<>
								by {BLACK_JACK.author}. A young doctor starts work at a big hospital and finds out
								how it really treats its patients.
							</>
						)}
					</p>
					<div className="mt-6 flex flex-wrap gap-3">
						<Link to={chapterPath(chapter.number)} className="button-main">
							{!next
								? 'Read chapter 1'
								: next.page > 0
									? 'Continue reading'
									: `Read chapter ${chapter.number}`}
						</Link>
						<Link to={mangaPath(BLACK_JACK.slug)} className="button-plain">
							All chapters
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
