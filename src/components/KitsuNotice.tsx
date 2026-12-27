import { RotateCw } from 'lucide-react';
import { reloadDetails, useDetails } from '../useDetails';

/** Shown when Kitsu can't be reached. The list still works, only without covers and stories. */
export function KitsuNotice() {
	const { status } = useDetails();
	if (status !== 'failed') return null;
	return (
		<div
			role="status"
			className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-panel p-4"
		>
			<p>Covers and stories didn't load. You can still open every manga.</p>
			<button type="button" className="button-plain" onClick={() => void reloadDetails()}>
				<RotateCw className="size-4" aria-hidden /> Try again
			</button>
		</div>
	);
}
