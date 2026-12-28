import { ArrowLeft, ArrowRight, ArrowDown, BookOpen, Check } from 'lucide-react';
import { useRef } from 'react';
import type { Layout } from '../library';
import { updateLibrary } from '../useLibrary';

const layouts = [
	{ id: 'rtl', name: 'Right to left', about: 'How this manga was drawn', Icon: ArrowLeft },
	{ id: 'ltr', name: 'Left to right', about: 'Turns like a Western comic', Icon: ArrowRight },
	{ id: 'strip', name: 'Long strip', about: 'Scroll down through the pages', Icon: ArrowDown }
] as const;

/** The button and menu for choosing how the pages move. */
export function LayoutMenu({ layout }: { layout: Layout }) {
	const menu = useRef<HTMLDivElement>(null);
	const { name } = layouts.find(({ id }) => id === layout)!;

	return (
		<>
			<button
				type="button"
				popoverTarget="reading-mode"
				className="inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-lg px-3 transition-colors hover:bg-raised"
				aria-label={`Reading mode: ${name}`}
				title="Reading mode"
			>
				<BookOpen className="size-5" aria-hidden />
				<span className="hidden sm:inline">{name}</span>
			</button>
			<div
				ref={menu}
				id="reading-mode"
				popover="auto"
				role="group"
				aria-label="Reading mode"
				className="w-72 rounded-xl border border-line bg-panel p-1.5 text-ink"
				style={{ inset: '3.75rem max(0.5rem, calc(50% - var(--site-width) / 2 + 1rem)) auto auto' }}
			>
				{layouts.map(({ id, name, about, Icon }) => (
					<button
						key={id}
						type="button"
						aria-pressed={id === layout}
						className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-raised"
						onClick={() => {
							updateLibrary((now) => ({ ...now, layout: id }));
							menu.current?.hidePopover();
						}}
					>
						<Icon className="size-5 shrink-0" aria-hidden />
						<span className="flex-1">
							<span className="block font-medium">{name}</span>
							<span className="block text-sm text-soft">{about}</span>
						</span>
						{id === layout && <Check className="size-5 shrink-0 text-carrot" aria-hidden />}
					</button>
				))}
			</div>
		</>
	);
}
