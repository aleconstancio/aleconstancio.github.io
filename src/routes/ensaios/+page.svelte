<script lang="ts">
	import { page } from '$app/state'
	import EssayCard from '$lib/components/EssayCard.svelte'
	import FilterBar from '$lib/components/FilterBar.svelte'
	import {
		ESSAY_TAGS,
		type EssayAxis,
		type EssayMocId,
		type EssayTag,
	} from '$lib/content/essays'
	import { forge } from '$lib/state.svelte'

	let { data } = $props()

	const axes: ('all' | EssayAxis)[] = ['all', 'software', 'data', 'ai', 'systems']
	const copy = $derived(forge.copy)
	const writing = $derived(copy.essays)

	let activeAxis = $state<'all' | EssayAxis>('all')
	let activeTag = $state<EssayTag | null>(null)
	let activeMoc = $state<EssayMocId | null>(null)

	$effect(() => {
		const rawTag = page.url.searchParams.get('tag')
		if (rawTag && (ESSAY_TAGS as readonly string[]).includes(rawTag)) {
			activeTag = rawTag as EssayTag
		}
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
		const rawMoc = page.url.searchParams.get('moc')
		if (rawMoc === 'contracts' || rawMoc === 'ethics' || rawMoc === 'governance') {
			activeMoc = rawMoc
		}
	})

	const essays = $derived(
		data.essays[forge.lang].filter(
			(essay) =>
				(activeAxis === 'all' || essay.axis === activeAxis) &&
				(!activeTag || essay.tags.includes(activeTag)) &&
				(!activeMoc || essay.mocs.includes(activeMoc)),
		),
	)

	function toggleTag(tag: EssayTag): void {
		activeTag = activeTag === tag ? null : tag
	}

	function toggleMoc(moc: EssayMocId): void {
		activeMoc = activeMoc === moc ? null : moc
	}

	function resetFilters(): void {
		activeAxis = 'all'
		activeTag = null
		activeMoc = null
	}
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
		<p class="page__subtitle">{writing.subtitle}</p>
		<p class="hatnote">{writing.hatnote}</p>

		<div class="moc-strip" aria-label={writing.trailsTitle}>
			<div class="moc-strip__head mono">
				<span>{writing.trailsTitle}</span>
				{#if activeMoc}
					<button type="button" class="moc-strip__clear mono" onclick={() => (activeMoc = null)}>
						[{writing.clearTrail}]
					</button>
				{/if}
			</div>
			<div class="moc-grid">
				{#each writing.mocs as moc}
					<button
						type="button"
						class="moc-card"
						aria-pressed={activeMoc === moc.id}
						onclick={() => toggleMoc(moc.id)}
					>
						<span class="moc-card__kicker mono">{moc.kicker}</span>
						<span class="moc-card__title serif">{moc.title}</span>
						<span class="moc-card__desc">{moc.description}</span>
					</button>
				{/each}
			</div>
		</div>

		<div class="controls">
			<div class="control-row">
				<span class="control-row__label mono">{writing.axisLabel}</span>
				<FilterBar
					options={axes}
					labels={writing.axes}
					value={activeAxis}
					ariaLabel={forge.lang === 'pt' ? 'Filtrar por eixo temático' : 'Filter by axis'}
					onChange={(next) => (activeAxis = next)}
				/>
			</div>

			<div class="control-row">
				<span class="control-row__label mono">{writing.tagLabel}</span>
				<div class="tag-bar" role="group" aria-label={writing.tagLabel}>
					{#each ESSAY_TAGS as tag}
						<button
							type="button"
							class="tag-pill mono"
							aria-pressed={activeTag === tag}
							onclick={() => toggleTag(tag)}
						>
							#{writing.tags[tag]}
						</button>
					{/each}
				</div>
			</div>
		</div>
	</header>

	<div class="directory">
		<div class="directory__head mono" aria-hidden="true">
			<span>{writing.columns.date}</span>
			<span>{writing.columns.title}</span>
			<span class="directory__head-end">{writing.columns.axis} · {writing.columns.length}</span>
		</div>
		{#if essays.length > 0}
			{#each essays as essay}
				<EssayCard {essay} />
			{/each}
		{:else}
			<div class="empty-state">
				<p>{writing.emptyFiltered}</p>
				<button type="button" class="btn-ink mono" onclick={resetFilters}>
					{copy.actions.reset}
				</button>
			</div>
		{/if}
	</div>
</section>

<style>
	.page {
		padding-block: clamp(2rem, 4.5vw, 3.25rem) 0;
	}

	.page__header {
		padding-block-end: 1.1rem;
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

	.page__subtitle {
		margin: 0.3rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.86rem;
	}

	.moc-strip {
		margin-block-start: 1.25rem;
		padding: 0.85rem 0.95rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
	}

	.moc-strip__head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		margin-block-end: 0.6rem;
		color: var(--muted-foreground);
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.moc-strip__clear {
		appearance: none;
		border: 0;
		padding: 0;
		background: transparent;
		color: var(--accent-blue);
		font-size: 0.68rem;
		cursor: pointer;
	}

	.moc-strip__clear:hover {
		color: var(--primary);
		text-decoration: underline;
	}

	.moc-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: 0.65rem;
	}

	.moc-card {
		appearance: none;
		display: grid;
		gap: 0.18rem;
		padding: 0.65rem 0.78rem;
		border: 1px solid var(--rule);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: inherit;
		text-align: start;
		cursor: pointer;
		transition: border-color var(--motion-snap) var(--ease-technical);
	}

	.moc-card:hover {
		border-color: var(--accent-blue);
	}

	.moc-card[aria-pressed='true'] {
		border-color: var(--primary);
	}

	.moc-card__kicker {
		color: var(--primary);
		font-size: 0.66rem;
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}

	.moc-card__title {
		color: var(--foreground);
		font-size: 1.02rem;
		font-weight: 500;
		line-height: 1.25;
	}

	.moc-card__desc {
		color: var(--muted-foreground);
		font-size: 0.78rem;
		line-height: 1.45;
	}

	.controls {
		display: grid;
		gap: 0.75rem;
		margin-block-start: 1.15rem;
		padding-block-start: 0.9rem;
		border-block-start: 1px solid var(--rule);
	}

	.control-row {
		display: grid;
		gap: 0.4rem 1rem;
		align-items: center;
	}

	.control-row__label {
		color: var(--muted-foreground);
		font-size: 0.68rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.tag-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.tag-pill {
		appearance: none;
		padding: 0.2rem 0.52rem;
		border: 1px solid transparent;
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--accent-blue);
		font-size: 0.71rem;
		cursor: pointer;
		transition:
			border-color var(--motion-snap) var(--ease-technical),
			color var(--motion-snap) var(--ease-technical),
			background-color var(--motion-snap) var(--ease-technical);
	}

	.tag-pill:hover {
		border-color: var(--accent-blue);
	}

	.tag-pill[aria-pressed='true'] {
		border-color: var(--primary);
		background: var(--background);
		color: var(--primary);
	}

	.directory {
		margin-block-start: 1.25rem;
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

	.empty-state {
		display: grid;
		justify-items: start;
		gap: 0.75rem;
		padding-block: 2rem;
		color: var(--muted-foreground);
		font-size: 0.92rem;
	}

	.empty-state p {
		margin: 0;
	}

	@media (min-width: 720px) {
		.control-row {
			grid-template-columns: 5.5rem minmax(0, 1fr);
		}

		.directory__head {
			display: grid;
			grid-template-columns: 6.2rem minmax(0, 1fr) 11.5rem;
			gap: 1.25rem;
		}
	}
</style>
