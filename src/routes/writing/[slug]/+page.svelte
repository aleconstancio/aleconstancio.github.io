<script lang="ts">
	import EssayCard from '$lib/components/EssayCard.svelte'
	import { forge } from '$lib/state.svelte'
	import { onMount } from 'svelte'

	let { data } = $props()

	const copy = $derived(forge.copy)
	const writing = $derived(copy.writing)
	const meta = $derived(data.essay.meta[forge.lang])
	const html = $derived(data.essay.html[forge.lang])
	const related = $derived(data.related[forge.lang])
	const isPt = $derived(forge.lang === 'pt')

	let progress = $state(0)

	onMount(() => {
		const update = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight
			progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
		}
		update()
		window.addEventListener('scroll', update, { passive: true })
		return () => window.removeEventListener('scroll', update)
	})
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

<div class="progress" aria-hidden="true">
	<div class="progress__bar" style:transform={`scaleX(${progress})`}></div>
</div>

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
	.progress {
		position: fixed;
		inset-block-start: var(--shell-height);
		inset-inline: 0;
		z-index: 35;
		block-size: 2px;
		pointer-events: none;
	}

	.progress__bar {
		inline-size: 100%;
		block-size: 100%;
		background: var(--primary);
		transform-origin: left center;
	}

	.article {
		padding-block: clamp(2.8rem, 6.5vw, 5.5rem) 0;
		max-inline-size: 80rem;
	}

	.article__head {
		max-inline-size: 64rem;
	}

	.article__back {
		display: inline-block;
		color: var(--muted-foreground);
		font-size: 0.74rem;
		letter-spacing: 0.04em;
		text-decoration: none;
	}

	.article__back:hover {
		color: var(--primary);
	}

	.article__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.9rem;
		margin-block-start: 1.4rem;
		color: var(--muted-foreground);
		font-size: 0.74rem;
		letter-spacing: 0.04em;
	}

	.article__title {
		margin: 0.85rem 0 0;
		max-inline-size: 28ch;
		font-size: clamp(2.1rem, 5.2vw, 4rem);
	}

	.article__summary {
		margin: 1.25rem 0 0;
		max-inline-size: 62ch;
		color: var(--muted-foreground);
		font-family: var(--font-serif);
		font-size: 1.15rem;
		line-height: 1.6;
	}

	.article__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-block-start: 1.25rem;
	}

	.article__body {
		margin: clamp(2.5rem, 5vw, 4rem) auto 0;
	}

	.article__foot {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		max-inline-size: 68ch;
		margin: 3rem auto 0;
		padding-block-start: 1.6rem;
		border-block-start: 1px solid var(--rule);
	}

	.related {
		margin-block-start: 4.5rem;
	}

	.related__grid {
		display: grid;
		gap: 1rem;
		margin-block-start: 1.3rem;
	}

	@media (min-width: 800px) {
		.related__grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
