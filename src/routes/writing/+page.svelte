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
		padding-block: clamp(3rem, 7vw, 6rem) 0;
	}

	.page__head {
		max-inline-size: 58rem;
	}

	.page__title {
		margin: 0.8rem 0 0;
		font-size: clamp(2.4rem, 6vw, 4.6rem);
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
		gap: 0.4rem;
		margin-block-start: 1.4rem;
	}

	.page__meta .chip {
		text-decoration: none;
	}

	.graph {
		margin-block-start: 2.6rem;
	}

	.list {
		display: grid;
		gap: 0.8rem;
		margin-block-start: 2.5rem;
	}

	@media (min-width: 900px) {
		.list {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
