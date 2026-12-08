<script lang="ts">
	import EssayCard from '$lib/components/EssayCard.svelte'
	import LatticeGraph from '$lib/components/LatticeGraph.svelte'
	import { forge } from '$lib/state.svelte'

	let { data } = $props()

	const copy = $derived(forge.copy)
	const writing = $derived(copy.writing)
	const essays = $derived(data.essays[forge.lang])
</script>

<svelte:head>
	<title>{writing.title} — {copy.meta.title}</title>
	<meta name="description" content={writing.lede} />
</svelte:head>

<section class="page shell">
	<header class="page__head">
		<div class="page__title-row">
			<h1 class="display page__title">{writing.title}</h1>
			<a class="page__rss" href="/rss.xml" target="_blank" rel="noreferrer">{writing.rss} ↗</a>
		</div>
		<p class="page__lede">{writing.lede}</p>
	</header>

	<div class="graph">
		<LatticeGraph {essays} />
	</div>

	<div class="list">
		{#each essays as essay}
			<EssayCard {essay} />
		{/each}
	</div>
</section>

<style>
	.page {
		padding-block: clamp(3rem, 6.5vw, 5.5rem) 0;
	}

	.page__head {
		max-inline-size: 78rem;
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
		font-size: clamp(2.4rem, 5.5vw, 4rem);
	}

	.page__rss {
		color: var(--muted-foreground);
		font-size: 0.9rem;
		text-decoration: none;
	}

	.page__rss:hover {
		color: var(--primary);
	}

	.page__lede {
		margin: 1rem 0 0;
		max-inline-size: 56ch;
		color: var(--muted-foreground);
		font-size: 1.04rem;
		line-height: 1.62;
	}

	.graph {
		margin-block-start: 0;
	}

	.list {
		display: grid;
		gap: 2rem;
		margin-block-start: 2.5rem;
	}

	@media (min-width: 768px) {
		.graph {
			margin-block-start: 2.4rem;
		}
	}

	@media (min-width: 960px) {
		.list {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 1.8rem;
		}
	}
</style>
