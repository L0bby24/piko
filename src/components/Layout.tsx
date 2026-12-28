import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router';

const links = [
	{ to: '/', text: 'Home' },
	{ to: '/manga', text: 'Manga' },
	{ to: '/saved', text: 'Saved' },
	{ to: '/about', text: 'About' }
];

export function Layout() {
	const { pathname } = useLocation();
	const navigation = useNavigationType();

	// Start new pages at the top, but let Back return to where the reader was.
	useEffect(() => {
		if (navigation !== 'POP') window.scrollTo(0, 0);
	}, [pathname, navigation]);

	return (
		<div className="flex min-h-dvh flex-col">
			<header className="border-b border-line">
				<div className="mx-auto flex max-w-(--site-width) flex-wrap items-center justify-between gap-x-6 px-4 sm:px-6">
					<Link to="/" className="py-3 text-2xl font-extrabold tracking-tight">
						Piko<span className="text-carrot">.</span>
					</Link>
					<nav aria-label="Main" className="-mx-2 flex">
						{links.map(({ to, text }) => (
							<NavLink
								key={to}
								to={to}
								end
								className="px-2.5 py-3.5 font-medium text-soft transition-colors hover:text-ink aria-[current=page]:text-carrot sm:px-3.5"
							>
								{text}
							</NavLink>
						))}
					</nav>
				</div>
			</header>
			<main className="mx-auto w-full max-w-(--site-width) flex-1 px-4 py-8 sm:px-6 sm:py-12">
				<Outlet />
			</main>
		</div>
	);
}
