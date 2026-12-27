import { useSyncExternalStore } from 'react';
import { parseLibrary, type Library } from './library';

const KEY = 'piko-manga';

function load() {
	try {
		return parseLibrary(localStorage.getItem(KEY));
	} catch {
		// Some private windows block saving. Piko still works, it just won't remember.
		return parseLibrary(null);
	}
}

let library = load();
const listeners = new Set<() => void>();

export function updateLibrary(change: (library: Library) => Library) {
	const next = change(library);
	if (next === library) return;
	library = next;
	try {
		localStorage.setItem(KEY, JSON.stringify(library));
	} catch {
		// See load().
	}
	listeners.forEach((listener) => listener());
}

// Another tab saved something, so show it here too.
window.addEventListener('storage', (event) => {
	if (event.key !== KEY && event.key !== null) return;
	library = load();
	listeners.forEach((listener) => listener());
});

function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

export const useLibrary = () => useSyncExternalStore(subscribe, () => library);
