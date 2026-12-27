import { RotateCw } from 'lucide-react';
import { useState } from 'react';
import { BLACK_JACK } from '../blackJack';

type Props = { src: string; alt: string; eager?: boolean };

/** One manga page. Its space is reserved first, so the screen never jumps. */
export function PagePicture({ src, alt, eager }: Props) {
	const [attempt, setAttempt] = useState(0);
	const [failed, setFailed] = useState(false);

	if (failed) {
		return (
			<div className="grid aspect-[1000/1414] w-full place-content-center justify-items-center gap-3 bg-panel p-4 text-center">
				<p>This page didn't load. Check your internet connection.</p>
				<button
					type="button"
					className="button-plain relative z-10"
					onClick={() => {
						setFailed(false);
						setAttempt(attempt + 1);
					}}
				>
					<RotateCw className="size-4" aria-hidden /> Try again
				</button>
			</div>
		);
	}
	return (
		<img
			key={attempt}
			src={src}
			alt={alt}
			width={BLACK_JACK.pageWidth}
			height={BLACK_JACK.pageHeight}
			loading={eager ? 'eager' : 'lazy'}
			onError={() => setFailed(true)}
			className="block h-auto w-full bg-panel"
		/>
	);
}
