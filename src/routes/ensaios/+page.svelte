<script lang="ts">
	import EssayCard from '$lib/components/EssayCard.svelte'
	import type { EssayAxis } from '$lib/content/essays'
	import { forge } from '$lib/state.svelte'

	let { data } = $props()

	const axes: ('all' | EssayAxis)[] = ['all', 'systems', 'product', 'theory']
	const copy = $derived(forge.copy)
	const writing = $derived(copy.essays)

	let activeAxis = $state<'all' | EssayAxis>('all')
	const essays = $derived(
		data.essays[forge.lang].filter(
			(essay) => activeAxis === 'all' || essay.axis === activeAxis,
		),
	)
</script>

<svelte:head>
	<title>{writing.title} — {copy.meta.title}</title>
	<meta name="description" content={writing.lede} />
</svelte:head>

<section class="page unigrid">
	<header class="page__head">
		<div class="page__title-row">
			<h1 class="page__title">{writing.title}</h1>
			<a class="page__rss mono" href="/rss.xml" target="_blank" rel="noreferrer">{writing.rss} ↗</a>
		</div>
		<p class="page__lede">{writing.lede}</p>

		<div class="axis-bar" role="group" aria-label={forge.lang === 'pt' ? 'Filtrar por eixo temático' : 'Filter by axis'}>
			{#each axes as axis}
				<button
					type="button"
					class="axis-btn"
					class:axis-btn--active={activeAxis === axis}
					aria-pressed={activeAxis === axis}
					onclick={() => (activeAxis = axis)}
				>
					{writing.axes[axis]}
				</button>
			{/each}
		</div>
	</header>

	<div class="list">
		{#each essays as essay}
			<EssayCard {essay} />
		{/each}
	</div>
</section>

<style>
	.page {
		padding-block: clamp(2.5rem, 6vw, 4.5rem) 0;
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
		font-size: clamp(2.2rem, 4.8vw, 3.4rem);
		font-weight: 600;
		letter-spacing: -0.03em;
	}

	.page__rss {
		color: var(--accent-blue);
		font-size: 0.78rem;
		text-decoration: none;
	}

	.page__rss:hover {
		text-decoration: underline;
	}

	.page__lede {
		margin: 0.9rem 0 0;
		max-inline-size: 58ch;
		color: var(--muted-foreground);
		font-size: 1.02rem;
		line-height: 1.6;
	}

	.axis-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin-block-start: 1.75rem;
		padding-block: 1rem;
		border-block: 1px solid var(--rule);
	}

	.axis-btn {
		padding: 0.35rem 0.8rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-size: 0.84rem;
		font-weight: 500;
		cursor: pointer;
	}

	.axis-btn:hover {
		border-color: var(--accent-blue);
		color: var(--foreground);
	}

	.axis-btn--active {
		border-color: var(--accent-blue);
		background: var(--accent-blue);
		color: #FFFFFF;
	}

	.list {
		display: grid;
		gap: 2rem;
		margin-block-start: 2.2rem;
	}

	@media (min-width: 900px) {
		.list {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 1.8rem;
		}
	}
</style>
