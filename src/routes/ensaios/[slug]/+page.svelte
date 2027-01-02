<script lang="ts">
	import EssayCard from '$lib/components/EssayCard.svelte'
	import Infobox from '$lib/components/Infobox.svelte'
	import { SITE_ORIGIN } from '$lib/content/profile'
	import { portfolio } from '$lib/state.svelte'

	let { data } = $props()

	const copy = $derived(portfolio.copy)
	const writing = $derived(copy.essays)
	const meta = $derived(data.essay.meta[portfolio.lang])
	const html = $derived(data.essay.html[portfolio.lang])
	const headings = $derived(data.essay.headings[portfolio.lang])
	const related = $derived(data.related[portfolio.lang])
	const linkedProjects = $derived(
		copy.projects.items.filter((p) => meta.projects.includes(p.id)),
	)
	const isPt = $derived(portfolio.lang === 'pt')
	const badgeLabel = $derived(
		`${writing.kinds[meta.kind]} · ${writing.maturity[meta.maturity]}`.toUpperCase(),
	)

	let activeHeadingId = $state<string>('')
	const activeHeadingText = $derived(
		headings.find((h) => h.id === activeHeadingId)?.text ?? '',
	)

	$effect(() => {
		const list = headings
		if (typeof window === 'undefined' || list.length === 0) return
		activeHeadingId = list[0]?.id ?? ''
		const elements = list
			.map((h) => document.getElementById(h.id))
			.filter((el): el is HTMLElement => Boolean(el))
		if (elements.length === 0) return

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeHeadingId = entry.target.id
					}
				}
			},
			{ rootMargin: '-18% 0px -70% 0px', threshold: 0 },
		)
		for (const el of elements) observer.observe(el)
		return () => observer.disconnect()
	})
</script>

<svelte:head>
	<title>{meta.title} — {copy.meta.title}</title>
	<meta name="description" content={meta.summary} />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.summary} />
	<meta property="og:type" content="article" />
	<meta property="article:published_time" content={meta.date} />
	<link rel="canonical" href={`${SITE_ORIGIN}/ensaios/${data.essay.slug}/`} />
</svelte:head>

<article class="tufte unigrid">
	<div class="read-progress" aria-hidden="true"></div>
	<div class="mob-meta mono">
		<span>{meta.date} · {meta.minutes} {writing.minRead}</span>
		{#if activeHeadingText}
			<span class="mob-meta__sec">§ {activeHeadingText}</span>
		{/if}
	</div>

	<header class="tufte__head">
		<div class="tufte__nav-row">
			<a class="wikilink mono tufte__back" href="/ensaios">← {copy.actions.backToEssays}</a>
			<button
				type="button"
				class="tufte__lang mono"
				onclick={() => portfolio.toggleLang()}
			>
				{isPt ? 'Read in EN' : 'Ler em PT'}
			</button>
		</div>
		<h1 class="tufte__title serif">{meta.title}</h1>
		<p class="hatnote">{meta.summary}</p>
	</header>

	<div class="tufte__grid">
		<div class="tufte__main prose-tufte">
			{@html html}
		</div>

		<aside class="tufte__margin" aria-label={writing.sidenoteTitle}>
			<Infobox title={writing.axes[meta.axis]} badge={badgeLabel} badgeDot>
				<dl class="infobox__rows">
					<div class="infobox__row">
						<dt>{writing.metaLabels.published}</dt>
						<dd class="mono"><time datetime={meta.date}>{meta.date}</time></dd>
					</div>
					<div class="infobox__row">
						<dt>{writing.metaLabels.length}</dt>
						<dd class="mono">{meta.minutes} {writing.minRead}</dd>
					</div>
					<div class="infobox__row">
						<dt>{writing.metaLabels.language}</dt>
						<dd>{isPt ? 'Português' : 'English'}</dd>
					</div>
				</dl>

				{#if meta.note}
					<div class="infobox__section">
						<h2 class="infobox__section-title">{writing.sidenoteTitle}</h2>
						<p class="margin-note">{meta.note}</p>
					</div>
				{/if}

				{#if headings.length > 0}
					<div class="infobox__section">
						<h2 class="infobox__section-title">{writing.tocTitle}</h2>
						<ol class="margin-toc">
							{#each headings as heading}
								<li>
									<a
										class="wikilink"
										class:margin-toc__active={activeHeadingId === heading.id}
										href={`#${heading.id}`}
									>
										{heading.text}
									</a>
								</li>
							{/each}
						</ol>
					</div>
				{/if}

				{#if linkedProjects.length > 0}
					<div class="infobox__section">
						<h2 class="infobox__section-title">{writing.linkedSystemsTitle}</h2>
						<ul class="margin-links">
							{#each linkedProjects as project}
								<li>
									<a class="wikilink" href={`/projetos#${project.id}`}>{project.shortName}</a>
									<span class="margin-links__status mono">{copy.projects.statusLabels[project.status].toLowerCase()}</span>
								</li>
							{/each}
						</ul>
					</div>
				{/if}
			</Infobox>
		</aside>
	</div>

	{#if related.length > 0}
		<section class="related">
			<h2 class="related__title serif">{writing.related}</h2>
			<div class="related__list">
				{#each related as essay}
					<EssayCard {essay} />
				{/each}
			</div>
		</section>
	{/if}
</article>

<style>
	.tufte {
		padding-block: clamp(2rem, 4.5vw, 3.25rem) 0;
	}

	.tufte__head {
		padding-block-end: 1.15rem;
		border-block-end: 1px solid var(--border);
	}

	.tufte__nav-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.tufte__back {
		font-size: 0.74rem;
	}

	.tufte__lang {
		appearance: none;
		padding: 0.18rem 0.5rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: transparent;
		color: var(--muted-foreground);
		font-size: 0.7rem;
		cursor: pointer;
	}

	.tufte__lang:hover {
		border-color: var(--foreground);
		color: var(--foreground);
	}

	.tufte__title {
		margin: 0.75rem 0 0;
		max-inline-size: 28ch;
		font-size: clamp(2rem, 4.2vw, 3rem);
		font-weight: 400;
		letter-spacing: -0.025em;
		line-height: 1.08;
	}

	.tufte__grid {
		display: grid;
		gap: 2rem 2.75rem;
		margin-block-start: 1.75rem;
		align-items: start;
	}

	.tufte__main {
		max-inline-size: 64ch;
	}

	.margin-note {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.82rem;
		line-height: 1.55;
	}

	.margin-toc {
		margin: 0;
		padding-inline-start: 1.1rem;
		list-style: decimal;
		display: grid;
		gap: 0.22rem;
		font-size: 0.8rem;
		line-height: 1.45;
		color: var(--muted-foreground);
	}

	.margin-toc li::marker {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--muted-foreground);
	}

	.margin-toc__active {
		color: var(--foreground);
		font-weight: 600;
	}

	.read-progress {
		position: fixed;
		inset-block-start: var(--shell-height);
		inset-inline: 0;
		block-size: 2px;
		z-index: 39;
		background: var(--accent-blue);
		transform-origin: 0 50%;
		transform: scaleX(0);
		animation: essay-progress linear both;
		animation-timeline: scroll(root);
		pointer-events: none;
	}

	@keyframes essay-progress {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}

	.mob-meta {
		position: sticky;
		top: var(--shell-height);
		z-index: 20;
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem;
		padding-block: 0.45rem;
		margin-block-end: 0.75rem;
		border-block-end: 1px solid var(--rule);
		background: color-mix(in srgb, var(--background) 95%, transparent);
		backdrop-filter: blur(6px);
		color: var(--muted-foreground);
		font-size: var(--t-2xs);
	}

	.mob-meta__sec {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		color: var(--foreground);
	}

	@media (min-width: 880px) {
		.mob-meta {
			display: none;
		}
	}

	.margin-links {
		display: grid;
		gap: 0.35rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.margin-links li {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.65rem;
		font-size: 0.82rem;
	}

	.margin-links__status {
		color: var(--muted-foreground);
		font-size: 0.68rem;
	}

	.related {
		margin-block-start: 3rem;
		padding-block-start: 1.25rem;
		border-block-start: 1px solid var(--border);
	}

	.related__title {
		margin: 0 0 0.5rem;
		font-size: 1.45rem;
		font-weight: 400;
		letter-spacing: -0.02em;
	}

	.related__list {
		display: grid;
	}

	@media (min-width: 880px) {
		.tufte__grid {
			grid-template-columns: minmax(0, 1fr) minmax(17.5rem, 21rem);
		}

		.tufte__margin {
			position: sticky;
			top: calc(var(--shell-height) + 1.5rem);
		}
	}
</style>
