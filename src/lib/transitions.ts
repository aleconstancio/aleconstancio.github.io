import { onNavigate } from '$app/navigation'
import { tick } from 'svelte'

function reducedMotion(): boolean {
	return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function runFilterTransition(
	container: HTMLElement | null,
	selector: string,
	prefix: string,
	dataKey: 'vtId' | 'essaySlug',
	apply: () => void,
): void {
	if (typeof document === 'undefined' || !document.startViewTransition || reducedMotion() || !container) {
		apply()
		return
	}

	const setNames = (enabled: boolean): void => {
		for (const el of container.querySelectorAll<HTMLElement>(selector)) {
			const id = el.dataset[dataKey]
			el.style.viewTransitionName = enabled && id ? `${prefix}-${id}` : ''
			el.style.viewTransitionClass = enabled ? 'filter-item' : ''
		}
	}

	setNames(true)
	const vt = document.startViewTransition(async () => {
		apply()
		await tick()
		setNames(true)
	})
	void vt.finished.finally(() => setNames(false)).catch(() => undefined)
}

/**
 * Wrap SvelteKit navigations in a view transition whose only animated surface
 * is `.portfolio-stage` (see app.css). Chrome and the background stay in the root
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
