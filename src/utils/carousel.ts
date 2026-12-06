/**
 * Prev/next buttons for scroll-snap carousels.
 *
 * Markup: a scrollable track with an id, and buttons with
 * `data-carousel-dir="-1" | "1"` and `aria-controls="<track id>"`.
 *
 * Uses one delegated listener on the document so it keeps working after
 * Swup swaps page content in. Call once at site start-up.
 */
export function setupCarouselControls(): void {
	document.addEventListener("click", (event) => {
		const button = (event.target as Element | null)?.closest<HTMLElement>(
			"[data-carousel-dir]",
		);
		if (!button) return;

		const trackId = button.getAttribute("aria-controls");
		const track = trackId ? document.getElementById(trackId) : null;
		const firstCard = track?.firstElementChild;
		if (!track || !firstCard) return;

		const dir = Number(button.dataset.carouselDir) || 1;
		const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
		const step = firstCard.getBoundingClientRect().width + gap;
		const behavior: ScrollBehavior = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches
			? "auto"
			: "smooth";

		const atStart = track.scrollLeft <= 4;
		const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;

		// Wrap around at either end.
		if (dir > 0 && atEnd) {
			track.scrollTo({ left: 0, behavior });
		} else if (dir < 0 && atStart) {
			track.scrollTo({ left: track.scrollWidth, behavior });
		} else {
			track.scrollBy({ left: dir * step, behavior });
		}
	});
}
