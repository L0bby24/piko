import { copyFileSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	// GitHub Pages serves the site from /piko/
	base: process.env.BASE_PATH ?? '/',
	server: { port: 5174 },
	plugins: [
		react(),
		tailwindcss(),
		{
			// GitHub Pages shows 404.html for addresses it doesn't know, such as
			// /piko/saved, so the same page is saved under that name too.
			name: 'pages-fallback',
			apply: 'build',
			closeBundle: () => copyFileSync('dist/index.html', 'dist/404.html')
		}
	],
	test: { environment: 'jsdom' }
});
