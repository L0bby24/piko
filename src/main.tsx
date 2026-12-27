import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import './index.css';
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { MangaListPage } from './pages/MangaListPage';
import { MangaPage } from './pages/MangaPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ReaderPage } from './pages/ReaderPage';
import { SavedPage } from './pages/SavedPage';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<BrowserRouter basename={import.meta.env.BASE_URL}>
			<Routes>
				<Route element={<Layout />}>
					<Route index element={<HomePage />} />
					<Route path="manga" element={<MangaListPage />} />
					<Route path="manga/:slug" element={<MangaPage />} />
					<Route path="saved" element={<SavedPage />} />
					<Route path="about" element={<AboutPage />} />
					<Route path="*" element={<NotFoundPage />} />
				</Route>
				<Route path="manga/black-jack/:chapter" element={<ReaderPage />} />
			</Routes>
		</BrowserRouter>
	</StrictMode>
);
