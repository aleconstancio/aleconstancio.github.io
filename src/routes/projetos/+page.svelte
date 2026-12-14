<script lang="ts">
	import { page } from '$app/state'
	import FilterBar from '$lib/components/FilterBar.svelte'
	import Infobox from '$lib/components/Infobox.svelte'
	import MagiModule from '$lib/components/MagiModule.svelte'
	import MyceliumProbe from '$lib/components/MyceliumProbe.svelte'
	import ProbatSandbox from '$lib/components/ProbatSandbox.svelte'
	import { essaysFor } from '$lib/content/essays'
	import type { ProjectLens, ProjectRecord } from '$lib/content/site'
	import { forge } from '$lib/state.svelte'

	const lenses: ProjectLens[] = ['all', 'product', 'data', 'ai']
	const copy = $derived(forge.copy)
	const proj = $derived(copy.projects)
	const allEssays = $derived(essaysFor(forge.lang))

	let activeLens = $state<ProjectLens>('all')
	let openIds = $state<Record<string, boolean>>({ probat: true })

	function matchesLens(item: ProjectRecord): boolean {
		return activeLens === 'all' || item.lenses.includes(activeLens)
	}

	const filteredItems = $derived(proj.items.filter(matchesLens))

	function toggleAdr(id: string): void {
		openIds = { ...openIds, [id]: !openIds[id] }
	}

	$effect(() => {
		const lensParam = page.url.searchParams.get('lens')
		if (lensParam === 'product' || lensParam === 'data' || lensParam === 'ai' || lensParam === 'all') {
			activeLens = lensParam
		}
		const hash = page.url.hash.replace(/^#/, '')
		if (hash) {
			openIds = { ...openIds, [hash]: true }
		}
	})
</script>

<svelte:head>
	<title>{proj.title} — {copy.meta.title}</title>
	<meta name="description" content={proj.subtitle} />
</svelte:head>

<section class="page unigrid">
	<header class="page__header">
		<h1 class="page__title serif">{proj.title}</h1>
		<p class="page__subtitle">{proj.subtitle}</p>
		<p class="hatnote">{proj.hatnote}</p>

		<div class="page__controls">
			<FilterBar
				options={lenses}
				labels={proj.filters}
				value={activeLens}
				ariaLabel={forge.lang === 'pt' ? 'Filtro por categoria' : 'Filter by category'}
				onChange={(next) => (activeLens = next)}
			/>

			<nav class="jump-bar mono" aria-label={proj.jumpLabel}>
				<span class="jump-bar__label">{proj.jumpLabel}</span>
				{#each filteredItems as item, idx}
					<a class="wikilink" href={`#${item.id}`} onclick={() => (openIds = { ...openIds, [item.id]: true })}>
						{item.shortName}
					</a>
					{#if idx < filteredItems.length - 1}
						<span aria-hidden="true">·</span>
					{/if}
				{/each}
			</nav>
		</div>
	</header>

	<div class="entry-list">
		{#each filteredItems as item}
			{@const expanded = Boolean(openIds[item.id])}
			<article id={item.id} class="wiki-entry">
				<div class="wiki-entry__grid">
					<div class="wiki-entry__main">
						<div class="wiki-entry__title-row">
							<h2 class="wiki-entry__title serif">{item.title}</h2>
							<button
								type="button"
								class="wiki-entry__toggle mono"
								aria-expanded={expanded}
								onclick={() => toggleAdr(item.id)}
							>
								{expanded ? copy.actions.collapseAdr : copy.actions.inspectAdr}
							</button>
						</div>
						<p class="wiki-entry__thesis">{item.thesis}</p>

						<div class="adr-flow-block">
							<div class="adr-flow-head">
								<h3 class="adr-label mono">{proj.adrLabels.flow}</h3>
								<div class="adr-legend mono">
									<span class="legend-tech">■ {proj.adrLabels.techNode}</span>
									<span class="legend-human">■ {proj.adrLabels.humanNode}</span>
								</div>
							</div>
							<div class="flow-diagram">
								{#each item.flow as node, idx}
									<span class="flow-node" data-kind={node.kind}>{node.label}</span>
									{#if idx < item.flow.length - 1}
										<span class="flow-arrow mono" aria-hidden="true">→</span>
									{/if}
								{/each}
							</div>
						</div>

						{#if expanded}
							<div class="adr-body">
								<div>
									<h3 class="adr-label mono">{proj.adrLabels.constraint}</h3>
									<p class="adr-text">{item.constraint}</p>
								</div>

								<div>
									<h3 class="adr-label mono">{proj.adrLabels.decisions}</h3>
									<ul class="adr-decisions">
										{#each item.decisions as dec}
											<li>{dec}</li>
										{/each}
									</ul>
								</div>

								<div>
									<h3 class="adr-label mono">{proj.adrLabels.outcome}</h3>
									<p class="adr-text">{item.outcome}</p>
								</div>
							</div>
						{/if}
					</div>

					<aside class="wiki-entry__infobox">
						<Infobox
							title={item.shortName}
							badge={proj.statusLabels[item.status]}
							badgeStatus={item.status}
						>
							<dl class="infobox__rows">
								<div class="infobox__row">
									<dt>{proj.adrLabels.scope}</dt>
									<dd>{item.subtitle}</dd>
								</div>
								<div class="infobox__row">
									<dt>{proj.adrLabels.stack}</dt>
									<dd class="mono infobox__stack">{item.stack.join(' · ')}</dd>
								</div>
								{#if item.demoTag}
									<div class="infobox__row">
										<dt>{proj.adrLabels.proof}</dt>
										<dd class="mono infobox__live">● {item.demoTag}</dd>
									</div>
								{/if}
								{#if item.repo}
									<div class="infobox__row">
										<dt>{proj.adrLabels.source}</dt>
										<dd>
											<a class="wikilink mono" href={item.repo} target="_blank" rel="noreferrer">
												{proj.adrLabels.repo} ↗
											</a>
										</dd>
									</div>
								{/if}
								{#each [allEssays.filter((e) => e.projects.includes(item.id))] as linkedEssays}
									{#if linkedEssays.length > 0}
										<div class="infobox__row">
											<dt>{proj.adrLabels.relatedEssays}</dt>
											<dd>
												{#each linkedEssays as essay, eIdx}
													<a class="wikilink" href={`/ensaios/${essay.slug}`}>{essay.title}</a>{#if eIdx < linkedEssays.length - 1}<br />{/if}
												{/each}
											</dd>
										</div>
									{/if}
								{/each}
							</dl>
						</Infobox>
					</aside>
				</div>

				{#if expanded && item.demo}
					<div class="wiki-entry__sandbox">
						{#if item.demo === 'probat'}
							<ProbatSandbox />
						{:else if item.demo === 'magi'}
							<MagiModule />
						{:else if item.demo === 'mycelium'}
							<MyceliumProbe />
						{/if}
					</div>
				{/if}
			</article>
		{/each}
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

	.page__title {
		margin: 0;
		font-size: clamp(2.1rem, 4.2vw, 2.95rem);
		font-weight: 400;
		letter-spacing: -0.025em;
		line-height: 1.08;
	}

	.page__subtitle {
		margin: 0.3rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.86rem;
	}

	.page__controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1.5rem;
		margin-block-start: 1.25rem;
		padding-block-start: 0.9rem;
		border-block-start: 1px solid var(--rule);
	}

	.jump-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.72rem;
		color: var(--muted-foreground);
	}

	.jump-bar__label {
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.entry-list {
		display: grid;
	}

	.wiki-entry {
		padding-block: 1.9rem;
		border-block-end: 1px solid var(--rule);
		scroll-margin-block-start: calc(var(--shell-height) + 1rem);
	}

	.wiki-entry__grid {
		display: grid;
		gap: 1.5rem 2.5rem;
		align-items: start;
	}

	.wiki-entry__title-row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: baseline;
		gap: 0.5rem 1.25rem;
	}

	.wiki-entry__title {
		margin: 0;
		font-size: clamp(1.38rem, 2.2vw, 1.7rem);
		font-weight: 500;
		letter-spacing: -0.018em;
		line-height: 1.2;
	}

	.wiki-entry__toggle {
		padding: 0.24rem 0.6rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: transparent;
		color: var(--foreground);
		font-size: 0.7rem;
		cursor: pointer;
		transition: border-color var(--motion-snap), color var(--motion-snap);
	}

	.wiki-entry__toggle:hover {
		border-color: var(--primary);
		color: var(--primary);
	}

	.wiki-entry__thesis {
		margin: 0.55rem 0 0;
		max-inline-size: 62ch;
		color: var(--foreground);
		font-size: 0.95rem;
		line-height: 1.64;
	}

	.adr-flow-block {
		margin-block-start: 1rem;
		padding-block-start: 0.8rem;
		border-block-start: 1px solid var(--rule);
		max-inline-size: 62ch;
	}

	.adr-body {
		display: grid;
		gap: 1.15rem;
		margin-block-start: 1.25rem;
		padding-block-start: 1.1rem;
		border-block-start: 1px solid var(--rule);
		max-inline-size: 62ch;
	}

	.adr-label {
		margin: 0 0 0.35rem;
		color: var(--muted-foreground);
		font-size: 0.68rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.adr-text {
		margin: 0;
		color: var(--foreground);
		font-size: 0.91rem;
		line-height: 1.62;
	}

	.adr-flow-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.4rem 1rem;
		margin-block-end: 0.45rem;
	}

	.adr-legend {
		display: flex;
		gap: 0.85rem;
		font-size: 0.68rem;
	}

	.legend-tech {
		color: var(--accent-blue);
	}

	.legend-human {
		color: var(--primary);
	}

	.flow-diagram {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
	}

	.flow-node {
		padding: 0.34rem 0.62rem;
		border: 1px solid var(--accent-blue);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: var(--accent-blue);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 500;
	}

	.flow-node[data-kind='human'] {
		border-color: var(--primary);
		background: var(--primary-soft);
		color: var(--primary);
	}

	.flow-arrow {
		color: var(--muted-foreground);
		font-size: 0.78rem;
	}

	.adr-decisions {
		display: grid;
		gap: 0.35rem;
		margin: 0;
		padding-inline-start: 1.15rem;
		list-style: disc;
		color: var(--foreground);
		font-size: 0.9rem;
		line-height: 1.58;
	}

	.infobox__stack {
		font-size: 0.72rem !important;
		line-height: 1.5;
	}

	.infobox__live {
		color: var(--primary) !important;
		font-size: 0.74rem !important;
		font-weight: 500;
	}

	.wiki-entry__sandbox {
		margin-block-start: 1.4rem;
		padding: 1.25rem;
		border: 1px solid var(--border);
		border-inline-start: 2px solid var(--primary);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
	}

	@media (min-width: 860px) {
		.wiki-entry__grid {
			grid-template-columns: minmax(0, 1fr) minmax(17.5rem, 21rem);
		}
	}
</style>
