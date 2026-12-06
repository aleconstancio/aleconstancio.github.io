<script lang="ts">
	import EssayCard from '$lib/components/EssayCard.svelte'
	import { forge } from '$lib/state.svelte'

	let { data } = $props()

	const copy = $derived(forge.copy)
	const writing = $derived(copy.writing)
	const meta = $derived(data.essay.meta[forge.lang])
	const html = $derived(data.essay.html[forge.lang])
	const related = $derived(data.related[forge.lang])
	const isPt = $derived(forge.lang === 'pt')
</script>

<svelte:head>
	<title>{meta.title} — {copy.meta.title}</title>
	<meta name="description" content={meta.summary} />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.summary} />
	<meta property="og:type" content="article" />
	<meta property="article:published_time" content={meta.date} />
	<link rel="canonical" href={`https://aleconstancio.github.io/writing/${data.essay.slug}/`} />
</svelte:head>

<article class="article shell">
	<header class="article__head">
		<a class="article__back mono" href="/writing">← {writing.eyebrow}</a>
		<div class="article__meta mono">
			<time datetime={meta.date}>{meta.date}</time>
			<span>{meta.minutes} {writing.minRead}</span>
			<span>{isPt ? 'Português' : 'English'}</span>
		</div>
		<h1 class="display article__title">{meta.title}</h1>
		<p class="article__summary">{meta.summary}</p>
		<div class="article__tags">
			{#each meta.tags as tag}
				<span class="chip">{tag}</span>
			{/each}
		</div>
	</header>

	<div class="article__body prose-forge">
		{@html html}
	</div>

	<footer class="article__foot">
		<a class="button-forge" href="/writing">← {copy.actions.allEssays}</a>
		<a class="button-forge" href="mailto:alexandreconstancio14@gmail.com">Email ↗</a>
	</footer>
</article>

{#if related.length > 0}
	<section class="related shell">
		<p class="eyebrow">{writing.related}</p>
		<div class="related__grid">
			{#each related as essay, index}
				<EssayCard {essay} {index} />
			{/each}
		</div>
	</section>
{/if}

<style>
	.article {
		padding-block: clamp(3rem, 7vw, 6rem) 0;
		max-inline-size: 80rem;
	}

	.article__head {
		max-inline-size: 64rem;
	}

	.article__back {
		display: inline-block;
		color: var(--muted-foreground);
		font-size: 0.65rem;
		letter-spacing: 0.04em;
		text-decoration: none;
	}

	.article__back:hover {
		color: var(--primary);
	}

	.article__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-block-start: 1.4rem;
		color: var(--muted-foreground);
		font-size: 0.62rem;
		letter-spacing: 0.04em;
	}

	.article__title {
		margin: 0.8rem 0 0;
		max-inline-size: 28ch;
		font-size: clamp(2.1rem, 5.4vw, 4.2rem);
	}

	.article__summary {
		margin: 1.2rem 0 0;
		max-inline-size: 62ch;
		color: var(--muted-foreground);
		font-family: var(--font-serif);
		font-size: 1.05rem;
		line-height: 1.6;
	}

	.article__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
		margin-block-start: 1.2rem;
	}

	.article__body {
		margin: clamp(2.5rem, 5vw, 4rem) auto 0;
	}

	.article__foot {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		max-inline-size: 68ch;
		margin: 3rem auto 0;
		padding-block-start: 1.5rem;
		border-block-start: 1px solid var(--rule);
	}

	.related {
		margin-block-start: 5rem;
	}

	.related__grid {
		display: grid;
		gap: 0.8rem;
		margin-block-start: 1.2rem;
	}

	@media (min-width: 800px) {
		.related__grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
