<script lang="ts">
	import EssayCard from '$lib/components/EssayCard.svelte'
	import { forge } from '$lib/state.svelte'

	let { data } = $props()

	const copy = $derived(forge.copy)
	const writing = $derived(copy.essays)
	const meta = $derived(data.essay.meta[forge.lang])
	const html = $derived(data.essay.html[forge.lang])
	const related = $derived(data.related[forge.lang])
	const linkedProjects = $derived(
		copy.projects.items.filter((p) => meta.projects.includes(p.id)),
	)
	const isPt = $derived(forge.lang === 'pt')
</script>

<svelte:head>
	<title>{meta.title} — {copy.meta.title}</title>
	<meta name="description" content={meta.summary} />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.summary} />
	<meta property="og:type" content="article" />
	<meta property="article:published_time" content={meta.date} />
	<link rel="canonical" href={`https://aleconstancio.github.io/ensaios/${data.essay.slug}/`} />
</svelte:head>

<article class="tufte unigrid">
	<header class="tufte__head">
		<a class="tufte__back" href="/ensaios">← {copy.actions.backToEssays}</a>
		<div class="tufte__meta mono">
			<time datetime={meta.date}>{meta.date}</time>
			<span>·</span>
			<span>{meta.minutes} {writing.minRead}</span>
			<span>·</span>
			<span class="tufte__axis">{writing.axes[meta.axis]}</span>
			<span>·</span>
			<span>{isPt ? 'Português' : 'English'}</span>
		</div>
		<h1 class="tufte__title">{meta.title}</h1>
		<p class="tufte__summary">{meta.summary}</p>
	</header>

	<div class="tufte__grid">
		<div class="tufte__main prose-tufte">
			{@html html}
		</div>

		<aside class="tufte__margin" aria-label={writing.sidenoteTitle}>
			<div class="margin-block">
				<h2 class="margin-block__title mono">{writing.sidenoteTitle}</h2>
				<p class="margin-block__text">
					{isPt
						? 'Leitura em largura controlada (65–72 caracteres) com referência cruzada direta para os sistemas onde a tese se materializa.'
						: 'Controlled 65–72 character reading measure with direct cross-references to the systems where the thesis materializes in code.'}
				</p>
			</div>

			{#if linkedProjects.length > 0}
				<div class="margin-block">
					<h2 class="margin-block__title mono">{writing.linkedSystemsTitle}</h2>
					<ul class="margin-links">
						{#each linkedProjects as project}
							<li>
								<a href={`/projetos#${project.id}`}>
									<span class="margin-links__name">{project.title}</span>
									<span class="margin-links__status mono">{project.status}</span>
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/if}

			<div class="margin-block">
				<h2 class="margin-block__title mono">Tags</h2>
				<p class="margin-tags mono">{meta.tags.join(' · ')}</p>
			</div>
		</aside>
	</div>

	<footer class="tufte__foot">
		<a class="btn-secondary" href="/ensaios">← {copy.actions.allEssays}</a>
		<a class="btn-secondary" href="/projetos">{copy.actions.exploreSystems} →</a>
	</footer>
</article>

{#if related.length > 0}
	<section class="related unigrid">
		<h2 class="related__title">{writing.related}</h2>
		<div class="related__grid">
			{#each related as essay}
				<EssayCard {essay} />
			{/each}
		</div>
	</section>
{/if}

<style>
	.tufte {
		padding-block: clamp(2.5rem, 6vw, 4.5rem) 0;
	}

	.tufte__head {
		max-inline-size: 46rem;
		padding-block-end: 2rem;
		border-block-end: 1px solid var(--rule);
	}

	.tufte__back {
		color: var(--accent-blue);
		font-size: 0.88rem;
		font-weight: 500;
		text-decoration: none;
	}

	.tufte__back:hover {
		text-decoration: underline;
	}

	.tufte__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin-block-start: 1.25rem;
		color: var(--muted-foreground);
		font-size: 0.74rem;
	}

	.tufte__axis {
		color: var(--accent-blue);
	}

	.tufte__title {
		margin: 0.65rem 0 0;
		font-size: clamp(2rem, 4.4vw, 3rem);
		font-weight: 600;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}

	.tufte__summary {
		margin: 1rem 0 0;
		color: var(--muted-foreground);
		font-size: 1.125rem;
		line-height: 1.55;
	}

	.tufte__grid {
		display: grid;
		gap: 2.5rem 4rem;
		margin-block-start: 2.4rem;
	}

	.tufte__main {
		max-inline-size: 68ch;
	}

	.tufte__margin {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.margin-block {
		padding-block-start: 0.85rem;
		border-block-start: 1px solid var(--rule);
	}

	.margin-block__title {
		margin: 0 0 0.5rem;
		color: var(--muted-foreground);
		font-size: 0.72rem;
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}

	.margin-block__text {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.86rem;
		line-height: 1.55;
	}

	.margin-links {
		display: grid;
		gap: 0.65rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.margin-links a {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		text-decoration: none;
	}

	.margin-links__name {
		color: var(--accent-blue);
		font-size: 0.88rem;
		font-weight: 500;
	}

	.margin-links a:hover .margin-links__name {
		text-decoration: underline;
	}

	.margin-links__status {
		color: var(--muted-foreground);
		font-size: 0.7rem;
	}

	.margin-tags {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.76rem;
	}

	.tufte__foot {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		max-inline-size: 68ch;
		margin-block-start: 3rem;
		padding-block-start: 1.5rem;
		border-block-start: 1px solid var(--rule);
	}

	.related {
		margin-block-start: 4rem;
	}

	.related__title {
		margin: 0 0 1.25rem;
		font-size: 1.35rem;
		font-weight: 600;
	}

	.related__grid {
		display: grid;
		gap: 1.8rem;
	}

	@media (min-width: 960px) {
		.tufte__grid {
			grid-template-columns: minmax(0, 68ch) minmax(16rem, 1fr);
			align-items: start;
		}

		.tufte__margin {
			position: sticky;
			top: calc(var(--shell-height) + 1.5rem);
		}

		.related__grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
