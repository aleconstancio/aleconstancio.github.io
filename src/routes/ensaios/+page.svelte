<script lang="ts">
	import { page } from '$app/state'
	import EssayCard from '$lib/components/EssayCard.svelte'
	import FilterBar from '$lib/components/FilterBar.svelte'
	import type { EssayAxis } from '$lib/content/essays'
	import { forge } from '$lib/state.svelte'
	import { tick } from 'svelte'

	let { data } = $props()

	const axes: ('all' | EssayAxis)[] = ['all', 'software', 'data', 'ai', 'systems']
	const copy = $derived(forge.copy)
	const writing = $derived(copy.essays)

	let activeAxis = $state<'all' | EssayAxis>('all')
	let dirEl = $state<HTMLDivElement | null>(null)

	function setRowTransitionNames(enabled: boolean): void {
		if (!dirEl) return
		for (const el of dirEl.querySelectorAll<HTMLElement>('[data-essay-slug]')) {
			el.style.viewTransitionName = enabled ? `essay-${el.dataset.essaySlug}` : ''
			el.style.viewTransitionClass = enabled ? 'filter-item' : ''
		}
	}

	function setAxis(next: 'all' | EssayAxis): void {
		if (next === activeAxis) return
		const reduce =
			typeof window !== 'undefined' &&
			window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
		if (typeof document === 'undefined' || !document.startViewTransition || reduce) {
			activeAxis = next
			return
		}
		setRowTransitionNames(true)
		const vt = document.startViewTransition(async () => {
			activeAxis = next
			await tick()
			setRowTransitionNames(true)
		})
		void vt.finished.finally(() => setRowTransitionNames(false)).catch(() => undefined)
	}

	$effect(() => {
		const rawAxis = page.url.searchParams.get('axis')
		if (
			rawAxis === 'software' ||
			rawAxis === 'data' ||
			rawAxis === 'ai' ||
			rawAxis === 'systems' ||
			rawAxis === 'all'
		) {
			activeAxis = rawAxis
		}
	})

	const essays = $derived(
		data.essays[forge.lang].filter(
			(essay) => activeAxis === 'all' || essay.axis === activeAxis,
		),
	)
</script>

<svelte:head>
	<title>{writing.title} — {copy.meta.title}</title>
	<meta name="description" content={writing.subtitle} />
</svelte:head>

<section class="page unigrid">
	<header class="page__header">
		<div class="page__title-row">
			<h1 class="page__title serif">{writing.title}</h1>
			<a class="wikilink mono page__rss" href="/rss.xml" target="_blank" rel="noreferrer">{writing.rss} ↗</a>
		</div>
		<p class="hatnote">{writing.subtitle}</p>

		<div class="axis-bar">
			<FilterBar
				options={axes}
				labels={writing.axes}
				value={activeAxis}
				ariaLabel={forge.lang === 'pt' ? 'Filtrar por eixo temático' : 'Filter by axis'}
				onChange={setAxis}
			/>
		</div>
	</header>

	<div bind:this={dirEl} class="directory">
		<div class="directory__head mono" aria-hidden="true">
			<span>{writing.columns.date}</span>
			<span>{writing.columns.title}</span>
			<span class="directory__head-end">{writing.columns.axis} · {writing.columns.length}</span>
		</div>
		{#each essays as essay (essay.slug)}
			<div data-essay-slug={essay.slug}>
				<EssayCard {essay} />
			</div>
		{/each}
	</div>
</section>

<style>
	.page {
		padding-block: clamp(2rem, 4.5vw, 3.25rem) 0;
	}

	.page__header {
		padding-block-end: 1.05rem;
		border-block-end: 1px solid var(--border);
	}

	.page__title-row {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
	}

	.page__title {
		margin: 0;
		font-size: clamp(2.1rem, 4.2vw, 2.95rem);
		font-weight: 400;
		letter-spacing: -0.025em;
		line-height: 1.08;
	}

	.page__rss {
		font-size: 0.74rem;
	}

	.axis-bar {
		margin-block-start: 1.15rem;
		padding-block-start: 0.85rem;
		border-block-start: 1px solid var(--rule);
	}

	.directory {
		margin-block-start: 1.15rem;
	}

	.directory__head {
		display: none;
		padding-block: 0.45rem 0.6rem;
		border-block-end: 1px solid var(--border);
		color: var(--muted-foreground);
		font-size: 0.68rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.directory__head-end {
		text-align: right;
	}

	@media (min-width: 720px) {
		.directory__head {
			display: grid;
			grid-template-columns: 6.2rem minmax(0, 1fr) 11.5rem;
			gap: 1.25rem;
		}
	}
</style>
