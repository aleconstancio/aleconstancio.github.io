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
	<title>{writing.eyebrow} — {copy.meta.title}</title>
	<meta name="description" content={writing.lede} />
</svelte:head>

<section class="page shell">
	<header class="page__head">
		<p class="eyebrow">{writing.eyebrow}</p>
		<h1 class="display page__title">{writing.title}</h1>
		<p class="page__lede">{writing.lede}</p>
		<div class="page__meta">
			<a class="chip" href="/rss.xml" target="_blank" rel="noreferrer">{writing.rss} ↗</a>
			<span class="chip">{essays.length} {forge.lang === 'pt' ? 'ensaios' : 'essays'}</span>
		</div>
	</header>

	<div class="graph">
		<LatticeGraph {essays} />
	</div>

	<div class="list">
		{#each essays as essay, index}
			<EssayCard {essay} {index} />
		{/each}
	</div>
</section>

<style>
	.page {
		padding-block: clamp(2.8rem, 6.5vw, 5.5rem) 0;
	}

	.page__head {
		max-inline-size: 58rem;
	}

	.page__title {
		margin: 0.8rem 0 0;
		font-size: clamp(2.4rem, 6vw, 4.4rem);
	}

	.page__lede {
		margin: 1.3rem 0 0;
		max-inline-size: 58ch;
		color: var(--muted-foreground);
		font-size: 1rem;
		line-height: 1.65;
	}

	.page__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin-block-start: 1.4rem;
	}

	.page__meta .chip {
		text-decoration: none;
	}

	.page__meta a.chip:hover {
		border-color: var(--primary);
		color: var(--foreground);
	}

	.graph {
		margin-block-start: 0;
	}

	.list {
		display: grid;
		gap: 1rem;
		margin-block-start: 2.2rem;
	}

	@media (min-width: 768px) {
		.graph {
			margin-block-start: 2.5rem;
		}
	}

	@media (min-width: 960px) {
		.list {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
