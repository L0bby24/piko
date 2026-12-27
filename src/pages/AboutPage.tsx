import { Link } from 'react-router';
import { BLACK_JACK } from '../blackJack';
import { mangaPath } from '../catalog';

export function AboutPage() {
	return (
		<div className="max-w-prose space-y-10 text-lg leading-relaxed [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold">
			<title>About | Piko</title>
			<div>
				<h1 className="text-3xl font-extrabold sm:text-4xl">About Piko</h1>
				<p className="mt-4">
					Piko helps you find manga and read it legally. It has no ads and no accounts. Most manga
					open on their publisher's official site, and one can be read right here because its author
					allows it.
				</p>
			</div>
			<section>
				<h2>The manga you can read here</h2>
				<p>
					<Link className="text-link" to={mangaPath(BLACK_JACK.slug)}>
						{BLACK_JACK.title}
					</Link>{' '}
					is by {BLACK_JACK.author}, who lets anyone share it under these{' '}
					<a className="text-link" href={BLACK_JACK.terms}>
						free use terms
					</a>
					. The pages come from the official English files. They were made smaller so they load
					faster, and the blank pages between chapters were left out.
				</p>
			</section>
			<section>
				<h2>Covers and stories</h2>
				<p>
					Manga details come from{' '}
					<a className="text-link" href="https://kitsu.app">
						Kitsu
					</a>
					. Covers belong to their authors and publishers. Piko isn't connected to Kitsu, VIZ or any
					publisher.
				</p>
			</section>
			<section>
				<h2>Your reading history</h2>
				<p>
					Your saved manga, progress and bookmarks stay in your browser. Piko doesn't send them
					anywhere. If you clear your browser's data, they're gone.
				</p>
			</section>
		</div>
	);
}
