import { ArrowLeft, Bookmark, BookmarkCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import {
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
	useSyncExternalStore,
	type TouchEvent
} from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';
import { Credit } from '../components/Credit';
import { LayoutMenu } from '../components/LayoutMenu';
import { PagePicture } from '../components/PagePicture';
import {
	BLACK_JACK,
	chapterPath,
	findChapter,
	openPages,
	pageCount,
	pageUrl,
	type Chapter
} from '../blackJack';
import { mangaPath } from '../catalog';
import { isBookmarked, readTo, toggleBookmark } from '../library';
import { updateLibrary, useLibrary } from '../useLibrary';
import { NotFoundPage } from './NotFoundPage';

// Wide screens have room for two pages side by side, like an open book.
const wideScreen = window.matchMedia('(min-width: 64rem) and (orientation: landscape)');

function useWideScreen() {
	return useSyncExternalStore(
		(listener) => {
			wideScreen.addEventListener('change', listener);
			return () => wideScreen.removeEventListener('change', listener);
		},
		() => wideScreen.matches
	);
}

export function ReaderPage() {
	const number = useParams().chapter ?? '';
	const [search] = useSearchParams();
	const chapter = /^\d+$/.test(number) ? findChapter(Number(number)) : undefined;
	if (!chapter) {
		return (
			<main className="mx-auto max-w-(--site-width) px-4 py-12 sm:px-6">
				<NotFoundPage />
			</main>
		);
	}
	// The key starts a fresh reader for each chapter and each bookmark.
	const asked = search.get('page');
	return <Reader key={`${chapter.number}-${asked}`} chapter={chapter} asked={asked} />;
}

function Reader({ chapter, asked }: { chapter: Chapter; asked: string | null }) {
	const library = useLibrary();
	const navigate = useNavigate();
	const wide = useWideScreen();
	const scrolling = library.layout === 'strip';
	const rightToLeft = library.layout === 'rtl';
	const total = pageCount(chapter);
	const lastPage = total - 1;
	const following = findChapter(chapter.number + 1);

	const [page, setPage] = useState(() => {
		const saved = library.progress[chapter.number];
		const start = asked ? Number(asked) - 1 : saved && !saved.finished ? saved.page : 0;
		return Number.isInteger(start) ? Math.min(Math.max(start, 0), lastPage) : 0;
	});
	const pageRef = useRef(page);
	const pageElements = useRef<(HTMLElement | null)[]>([]);
	const touch = useRef<{ x: number; y: number } | null>(null);

	// What is open right now: one page, or two facing pages on a wide screen.
	const groups =
		wide && !scrolling ? openPages(chapter) : Array.from({ length: total }, (_, index) => [index]);
	const position = groups.findIndex((group) => group.includes(page));
	const open = groups[position]!;
	const lastShown = open.at(-1)!;
	const atEnd = lastShown === lastPage;
	// With two pages open, a bookmark on either one counts.
	const marked = open.find((index) => isBookmarked(library, chapter.number, index));

	useEffect(() => {
		pageRef.current = page;
		updateLibrary((now) => readTo(now, chapter.number, page, lastShown, lastPage, Date.now()));
	}, [page, lastShown, lastPage, chapter.number]);

	// Go to the current page on opening, and keep it when the layout changes.
	useLayoutEffect(() => {
		if (!scrolling || pageRef.current === 0) window.scrollTo(0, 0);
		else pageElements.current[pageRef.current]?.scrollIntoView();
	}, [scrolling]);

	// While scrolling, the current page is the last one to reach the top quarter of the screen.
	useEffect(() => {
		if (!scrolling) return;
		let frame = 0;
		const update = () => {
			frame = 0;
			const { scrollHeight } = document.documentElement;
			if (window.scrollY + window.innerHeight >= scrollHeight - 2) return setPage(lastPage);
			const line = window.innerHeight / 4;
			const passed = pageElements.current.findLastIndex(
				(element) => element && element.getBoundingClientRect().top <= line
			);
			setPage(Math.max(passed, 0));
		};
		const onScroll = () => {
			frame ||= requestAnimationFrame(update);
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			window.removeEventListener('scroll', onScroll);
			cancelAnimationFrame(frame);
		};
	}, [scrolling, lastPage]);

	function move(step: 1 | -1) {
		const target = groups[position + step]?.[0];
		if (target === undefined) {
			// Turning past the last page opens the next chapter.
			if (step === 1 && following) void navigate(chapterPath(following.number));
			return;
		}
		setPage(target);
		if (!scrolling || target === 0) window.scrollTo(0, 0);
		else pageElements.current[target]?.scrollIntoView();
	}

	// Read from right to left, the left arrow goes forward. Otherwise the right arrow does.
	useEffect(() => {
		function onKey(event: KeyboardEvent) {
			if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
			if (event.key === 'ArrowLeft') move(rightToLeft ? 1 : -1);
			else if (event.key === 'ArrowRight') move(rightToLeft ? -1 : 1);
			else return;
			event.preventDefault();
		}
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});

	// Get the next pages ready, so turning to them feels instant.
	const upcoming = scrolling ? undefined : groups[position + 1]?.join();
	useEffect(() => {
		if (!upcoming) return;
		for (const next of upcoming.split(',')) new Image().src = pageUrl(chapter, Number(next));
	}, [upcoming, chapter]);

	function onTouchStart(event: TouchEvent) {
		const zoomed = (window.visualViewport?.scale ?? 1) > 1.05;
		const finger = event.touches[0];
		touch.current =
			finger && event.touches.length === 1 && !zoomed
				? { x: finger.clientX, y: finger.clientY }
				: null;
	}

	function onTouchEnd(event: TouchEvent) {
		const start = touch.current;
		const finger = event.changedTouches[0];
		touch.current = null;
		if (!start || !finger) return;
		const across = finger.clientX - start.x;
		const down = finger.clientY - start.y;
		if (Math.abs(across) < 50 || Math.abs(across) < Math.abs(down) * 1.5) return;
		move(across > 0 === rightToLeft ? 1 : -1);
	}

	const picture = (index: number, eager: boolean) => (
		<PagePicture
			key={index}
			src={pageUrl(chapter, index)}
			alt={`Page ${index + 1} of ${total}`}
			eager={eager}
		/>
	);

	const nextButton = (
		<button
			type="button"
			className="button-plain disabled:opacity-40"
			disabled={atEnd && !following}
			onClick={() => move(1)}
		>
			{rightToLeft && <ChevronLeft className="size-5" aria-hidden />}
			{atEnd && following ? 'Next chapter' : 'Next'}
			{!rightToLeft && <ChevronRight className="size-5" aria-hidden />}
		</button>
	);
	const previousButton = (
		<button
			type="button"
			className="button-plain disabled:opacity-40"
			disabled={position === 0}
			onClick={() => move(-1)}
		>
			{!rightToLeft && <ChevronLeft className="size-5" aria-hidden />}
			Previous
			{rightToLeft && <ChevronRight className="size-5" aria-hidden />}
		</button>
	);
	const forwardSide = rightToLeft ? 'left' : 'right';

	return (
		<>
			<title>{`${chapter.title} | Piko`}</title>
			<header className="sticky top-0 z-20 border-b border-line bg-page">
				<div className="mx-auto flex h-14 max-w-(--site-width) items-center gap-1 px-1.5 sm:gap-2 sm:px-4">
					<Link
						to={mangaPath(BLACK_JACK.slug)}
						className="button-icon"
						aria-label="All chapters"
						title="All chapters"
					>
						<ArrowLeft className="size-5" aria-hidden />
					</Link>
					<div className="min-w-0 flex-1">
						<h1 className="truncate leading-tight font-semibold">
							{chapter.number}. {chapter.title}
						</h1>
						<p className="truncate text-sm leading-tight text-soft tabular-nums">
							{open.length > 1
								? `Pages ${open[0]! + 1} and ${lastShown + 1}`
								: `Page ${open[0]! + 1}`}{' '}
							of {total}
						</p>
					</div>
					<LayoutMenu layout={library.layout} />
					<button
						type="button"
						className="button-icon"
						aria-label="Bookmark this page"
						title="Bookmark this page"
						aria-pressed={marked !== undefined}
						onClick={() =>
							updateLibrary((now) =>
								toggleBookmark(now, chapter.number, marked ?? open[0]!, Date.now())
							)
						}
					>
						{marked !== undefined ? (
							<BookmarkCheck className="size-5 text-carrot" aria-hidden />
						) : (
							<Bookmark className="size-5" aria-hidden />
						)}
					</button>
				</div>
				{/* The bar grows the way the pages turn. */}
				<div
					className={`absolute bottom-[-1px] h-0.5 bg-carrot ${rightToLeft ? 'right-0' : 'left-0'}`}
					style={{ width: `${((lastShown + 1) / total) * 100}%` }}
				/>
			</header>

			<main className="pb-16">
				{scrolling ? (
					<div className="mx-auto max-w-3xl">
						{groups.map(([index]) => (
							<div
								key={index}
								ref={(element) => {
									pageElements.current[index!] = element;
								}}
								className="scroll-mt-14"
							>
								{picture(index!, index === page)}
							</div>
						))}
					</div>
				) : (
					<div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
						{/* On a wide screen, both pages fit the height of the window. */}
						<div
							className={`relative mx-auto flex max-w-3xl lg:landscape:max-w-[calc((100dvh-3.6rem)*2000/1414)] ${rightToLeft ? 'flex-row-reverse' : ''}`}
						>
							{open.map((index) => (
								<div key={index} className="mx-auto w-full lg:landscape:w-1/2">
									{picture(index, true)}
								</div>
							))}
							<button
								type="button"
								tabIndex={-1}
								aria-hidden
								onClick={() => move(rightToLeft ? 1 : -1)}
								className="absolute inset-y-0 left-0 w-1/2 cursor-w-resize"
							/>
							<button
								type="button"
								tabIndex={-1}
								aria-hidden
								onClick={() => move(rightToLeft ? -1 : 1)}
								className="absolute inset-y-0 right-0 w-1/2 cursor-e-resize"
							/>
						</div>
						<div className="mx-auto mt-4 flex max-w-3xl items-center justify-between gap-3 px-4">
							{rightToLeft ? nextButton : previousButton}
							{rightToLeft ? previousButton : nextButton}
						</div>
						{position === 0 && (
							<p className="mt-4 px-4 text-center text-soft">
								{rightToLeft && 'Manga reads from right to left. '}Tap the {forwardSide} side of the
								page
								<span className="hidden lg:inline"> or press the {forwardSide} arrow key</span> to
								go on.
							</p>
						)}
					</div>
				)}

				<div className="mx-auto mt-10 max-w-3xl px-4">
					{(scrolling || atEnd) && (
						<div className="mb-10">
							<h2 className="text-xl font-bold">
								{following ? `Next: ${following.title}` : "That's the end of volume 1"}
							</h2>
							<Link
								to={following ? chapterPath(following.number) : '/manga'}
								className="button-main mt-4"
							>
								{following ? `Read chapter ${following.number}` : 'Find another manga'}
							</Link>
						</div>
					)}
					<div className="border-t border-line pt-5">
						<Credit />
					</div>
				</div>
			</main>
		</>
	);
}
