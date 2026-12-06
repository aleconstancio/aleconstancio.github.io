import { onNavigate } from '$app/navigation'

function reducedMotion(): boolean {
	return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/**
 * Wrap SvelteKit navigations in a view transition whose only animated surface
 * is `.forge-stage` (see app.css). Chrome and the background stay in the root
 * snapshot, so the incoming page can never flash the page background.
 */
export function installViewTransitions(): void {
	onNavigate((navigation) => {
		if (typeof document === 'undefined' || !document.startViewTransition) return
		if (reducedMotion()) return
		if (!navigation.from?.url || !navigation.to?.url) return
		if (navigation.from.url.pathname === navigation.to.url.pathname) return

		return new Promise<void>((resolve) => {
			const transition = document.startViewTransition?.(async () => {
				resolve()
				await navigation.complete
			})
			void transition?.finished.catch(() => undefined)
		})
	})
}
