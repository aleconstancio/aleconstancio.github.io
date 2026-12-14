<script lang="ts">
	import { page } from '$app/state'
	import type { EssayMeta } from '$lib/content/essays'
	import type { Lang } from '$lib/content/site'
	import { forge } from '$lib/state.svelte'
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
	let pos = $state({ x: 0, y: 0 })
	let timer: ReturnType<typeof setTimeout> | null = null
	let currentAnchor: HTMLAnchorElement | null = null

	const copy = $derived(forge.copy)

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
			const essay = essays[forge.lang].find((e) => e.slug === slug)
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

	function hide(): void {
		if (timer) {
			clearTimeout(timer)
			timer = null
		}
		currentAnchor = null
		activeCard = null
	}

	$effect(() => {
		page.url.pathname
		page.url.hash
		hide()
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
			if (!anchor || anchor === currentAnchor) return
			if (anchor.closest('.wiki-preview')) return
			const href = anchor.getAttribute('href')
			if (!href) return
			const card = resolveTarget(href)
			if (!card) return

			hide()
			currentAnchor = anchor
			const rect = anchor.getBoundingClientRect()
			const width = 336
			const x = Math.min(Math.max(12, rect.left), window.innerWidth - width - 12)
			const showAbove = rect.bottom + 180 > window.innerHeight && rect.top > 180
			const y = showAbove ? rect.top - 8 : rect.bottom + 8

			timer = setTimeout(() => {
				pos = { x, y: showAbove ? y - 150 : y }
				activeCard = card
			}, 280)
		}

		function onOut(event: MouseEvent): void {
			if (!currentAnchor) return
			const related = event.relatedTarget as Node | null
			if (related && currentAnchor.contains(related)) return
			hide()
		}

		document.addEventListener('mouseover', onOver)
		document.addEventListener('mouseout', onOut)
		window.addEventListener('scroll', hide, { passive: true })

		return () => {
			hide()
			document.removeEventListener('mouseover', onOver)
			document.removeEventListener('mouseout', onOut)
			window.removeEventListener('scroll', hide)
		}
	})
</script>

{#if activeCard}
	<aside
		class="wiki-preview"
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
		pointer-events: none;
		display: grid;
		gap: 0.25rem;
	}

	.wiki-preview__kicker {
		margin: 0;
		color: var(--primary);
		font-size: 0.64rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.wiki-preview__title {
		margin: 0;
		font-size: 0.98rem;
		font-weight: 500;
		line-height: 1.25;
	}

	.wiki-preview__summary {
		margin: 0.1rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.78rem;
		line-height: 1.45;
	}

	.wiki-preview__meta {
		margin: 0.2rem 0 0;
		padding-block-start: 0.35rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.66rem;
	}
</style>
