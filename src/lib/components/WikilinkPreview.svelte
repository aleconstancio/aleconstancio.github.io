<script lang="ts">
	import { page } from '$app/state'
	import type { EssayMeta } from '$lib/content/essays'
	import type { Lang } from '$lib/content/site'
	import { portfolio } from '$lib/state.svelte'
	import { onMount } from 'svelte'

	interface Props {
		essays: Record<Lang, EssayMeta[]>
	}

	interface PreviewCard {
		kicker: string
		title: string
		summary: string
		meta: string
	}

	let { essays }: Props = $props()

	let activeCard = $state<PreviewCard | null>(null)
	let visible = $state(false)
	let pos = $state({ x: 0, y: 0 })
	let cardEl = $state<HTMLElement | null>(null)
	let timer: ReturnType<typeof setTimeout> | null = null
	let hideTimer: ReturnType<typeof setTimeout> | null = null
	let currentAnchor: HTMLAnchorElement | null = null

	const copy = $derived(portfolio.copy)

	function resolveTarget(href: string): PreviewCard | null {
		if (!href.startsWith('/')) return null

		const [rawPath, rawHash] = href.split('#')
		const path = rawPath?.replace(/\/$/, '') || '/'

		if (path === '/projetos' && rawHash) {
			const project = copy.projects.items.find((p) => p.id === rawHash)
			if (!project) return null
			return {
				kicker: copy.projects.statusLabels[project.status],
				title: project.title,
				summary: project.summary,
				meta: project.stack.slice(0, 4).join(' · '),
			}
		}

		if (path.startsWith('/ensaios/') && !rawHash) {
			const slug = path.replace('/ensaios/', '')
			const essay = essays[portfolio.lang].find((e) => e.slug === slug)
			if (!essay) return null
			return {
				kicker: `${copy.essays.axes[essay.axis]} · ${copy.essays.kinds[essay.kind]}`,
				title: essay.title,
				summary: essay.summary,
				meta: `${essay.date} · ${essay.minutes} ${copy.essays.minRead}`,
			}
		}

		return null
	}

	function hideImmediate(): void {
		if (timer) {
			clearTimeout(timer)
			timer = null
		}
		if (hideTimer) {
			clearTimeout(hideTimer)
			hideTimer = null
		}
		currentAnchor = null
		visible = false
		activeCard = null
	}

	function hideSmooth(): void {
		if (timer) {
			clearTimeout(timer)
			timer = null
		}
		currentAnchor = null
		visible = false
		if (hideTimer) clearTimeout(hideTimer)
		hideTimer = setTimeout(() => {
			if (!visible) activeCard = null
		}, 160)
	}

	function placeRelative(anchor: HTMLAnchorElement): void {
		const rect = anchor.getBoundingClientRect()
		const width = Math.min(336, window.innerWidth - 24)
		const cardHeight = cardEl?.offsetHeight || 136
		const x = Math.min(Math.max(12, rect.left), window.innerWidth - width - 12)
		const showAbove = rect.bottom + cardHeight + 16 > window.innerHeight && rect.top > cardHeight + 16
		const y = showAbove ? rect.top - cardHeight - 8 : rect.bottom + 8
		pos = { x, y }
	}

	function showFor(anchor: HTMLAnchorElement, delay: number): void {
		const href = anchor.getAttribute('href')
		if (!href) return
		const card = resolveTarget(href)
		if (!card) return
		if (hideTimer) {
			clearTimeout(hideTimer)
			hideTimer = null
		}
		if (timer) {
			clearTimeout(timer)
			timer = null
		}
		currentAnchor = anchor
		placeRelative(anchor)
		timer = setTimeout(() => {
			activeCard = card
			requestAnimationFrame(() => {
				if (currentAnchor === anchor) {
					placeRelative(anchor)
					visible = true
				}
			})
		}, delay)
	}

	$effect(() => {
		page.url.pathname
		page.url.hash
		hideImmediate()
	})

	onMount(() => {
		if (
			typeof window === 'undefined' ||
			window.matchMedia('(hover: none)').matches ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			return
		}

		function onOver(event: MouseEvent): void {
			const anchor = (event.target as HTMLElement | null)?.closest('a.wikilink') as HTMLAnchorElement | null
			if (!anchor || anchor === currentAnchor || anchor.closest('.wiki-preview')) return
			showFor(anchor, 190)
		}

		function onOut(event: MouseEvent): void {
			if (!currentAnchor) return
			const related = event.relatedTarget as Node | null
			if (related && currentAnchor.contains(related)) return
			hideSmooth()
		}

		function onFocusIn(event: FocusEvent): void {
			const anchor = (event.target as HTMLElement | null)?.closest('a.wikilink') as HTMLAnchorElement | null
			if (!anchor || anchor.closest('.wiki-preview')) return
			showFor(anchor, 140)
		}

		function onFocusOut(): void {
			hideSmooth()
		}

		document.addEventListener('mouseover', onOver)
		document.addEventListener('mouseout', onOut)
		document.addEventListener('focusin', onFocusIn)
		document.addEventListener('focusout', onFocusOut)
		window.addEventListener('scroll', hideSmooth, { passive: true })

		return () => {
			hideImmediate()
			document.removeEventListener('mouseover', onOver)
			document.removeEventListener('mouseout', onOut)
			document.removeEventListener('focusin', onFocusIn)
			document.removeEventListener('focusout', onFocusOut)
			window.removeEventListener('scroll', hideSmooth)
		}
	})
</script>

{#if activeCard}
	<aside
		bind:this={cardEl}
		class="wiki-preview"
		class:wiki-preview--visible={visible}
		role="status"
		aria-live="polite"
		style={`left:${pos.x}px;top:${pos.y}px;`}
	>
		<p class="wiki-preview__kicker mono">{activeCard.kicker}</p>
		<p class="wiki-preview__title serif">{activeCard.title}</p>
		<p class="wiki-preview__summary">{activeCard.summary}</p>
		<p class="wiki-preview__meta mono">{activeCard.meta}</p>
	</aside>
{/if}

<style>
	.wiki-preview {
		position: fixed;
		z-index: 70;
		inline-size: min(21rem, calc(100vw - 1.5rem));
		padding: 0.75rem 0.85rem;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: var(--foreground);
		box-shadow: 0 1px 0 var(--rule), 0 12px 28px -18px rgb(0 0 0 / 0.35);
		pointer-events: none;
		display: grid;
		gap: 0.25rem;
		opacity: 0;
		transform: translateY(4px) scale(0.985);
		transition:
			opacity var(--motion-snap) var(--ease-exit),
			transform var(--motion-snap) var(--ease-exit);
	}

	.wiki-preview--visible {
		opacity: 1;
		transform: translateY(0) scale(1);
		transition:
			opacity var(--motion-reveal) var(--ease-technical),
			transform var(--motion-reveal) var(--ease-technical);
	}

	.wiki-preview__kicker {
		margin: 0;
		color: var(--muted-foreground);
		font-size: var(--t-2xs);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.wiki-preview__title {
		margin: 0;
		font-size: var(--t-base);
		font-weight: 500;
		line-height: 1.25;
	}

	.wiki-preview__summary {
		margin: 0.1rem 0 0;
		color: var(--muted-foreground);
		font-size: var(--t-xs);
		line-height: 1.45;
	}

	.wiki-preview__meta {
		margin: 0.2rem 0 0;
		padding-block-start: 0.35rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: var(--t-2xs);
	}
</style>
