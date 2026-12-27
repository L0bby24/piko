import { Link } from 'react-router';

export function NotFoundPage() {
	return (
		<>
			<title>Page not found | Piko</title>
			<h1 className="text-3xl font-extrabold sm:text-4xl">This page doesn't exist</h1>
			<p className="mt-3 text-lg text-soft">The link may be old or mistyped.</p>
			<Link to="/manga" className="button-main mt-6">
				See all manga
			</Link>
		</>
	);
}
