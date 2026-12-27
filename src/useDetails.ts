import { useEffect, useSyncExternalStore } from 'react';
import { loadDetails, type Details } from './kitsu';

type State = { status: 'loading' | 'ready' | 'failed'; details: Map<number, Details> };

let state: State = { status: 'loading', details: new Map() };
let started = false;
const listeners = new Set<() => void>();

function change(next: State) {
	state = next;
	listeners.forEach((listener) => listener());
}

export async function reloadDetails() {
	started = true;
	change({ status: 'loading', details: new Map() });
	try {
		change({ status: 'ready', details: await loadDetails() });
	} catch {
		change({ status: 'failed', details: new Map() });
	}
}

function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

/** The details from Kitsu, asked for once and then shared by every page. */
export function useDetails() {
	useEffect(() => {
		if (!started) void reloadDetails();
	}, []);
	return useSyncExternalStore(subscribe, () => state);
}
