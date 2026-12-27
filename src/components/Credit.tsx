import { BLACK_JACK } from '../blackJack';

/** The title and author, which the manga's terms ask to be shown. */
export function Credit() {
	return (
		<p className="text-sm leading-relaxed text-soft">
			{BLACK_JACK.title}, {BLACK_JACK.author.toUpperCase()}. Shared under the{' '}
			<a className="text-link" href={BLACK_JACK.terms}>
				author's free use terms
			</a>
			.
		</p>
	);
}
