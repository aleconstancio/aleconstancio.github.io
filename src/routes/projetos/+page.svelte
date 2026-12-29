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
	import { tick } from 'svelte'

	const lenses: ProjectLens[] = ['all', 'product', 'data', 'ai']
	const copy = $derived(forge.copy)
	const proj = $derived(copy.projects)
	const allEssays = $derived(essaysFor(forge.lang))

	let activeLens = $state<ProjectLens>('all')
	let openIds = $state<Record<string, boolean>>({})
	let listEl = $state<HTMLDivElement | null>(null)

	function matchesLens(item: ProjectRecord): boolean {
		return activeLens === 'all' || item.lenses.includes(activeLens)
	}

	const filteredItems = $derived(proj.items.filter(matchesLens))

	function setRowTransitionNames(enabled: boolean): void {
		if (!listEl) return
		for (const el of listEl.querySelectorAll<HTMLElement>('article[data-vt-id]')) {
			el.style.viewTransitionName = enabled ? `proj-${el.dataset.vtId}` : ''
			el.style.viewTransitionClass = enabled ? 'filter-item' : ''
		}
	}

	function setLens(next: ProjectLens): void {
		if (next === activeLens) return
		const reduce =
			typeof window !== 'undefined' &&
			window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
		if (typeof document === 'undefined' || !document.startViewTransition || reduce) {
			activeLens = next
			return
		}
		setRowTransitionNames(true)
		const vt = document.startViewTransition(async () => {
			activeLens = next
			await tick()
			setRowTransitionNames(true)
		})
		void vt.finished.finally(() => setRowTransitionNames(false)).catch(() => undefined)
	}

	function onToggle(id: string, event: Event): void {
		const isOpen = (event.currentTarget as HTMLDetailsElement).open
		if (Boolean(openIds[id]) === isOpen) return
		openIds = { ...openIds, [id]: isOpen }
		if (typeof history !== 'undefined') {
			const nextUrl = isOpen ? `#${id}` : window.location.pathname + window.location.search
			history.replaceState(null, '', nextUrl)
		}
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
		<p class="hatnote">{proj.hatnote}</p>

		<div class="page__controls">
			<FilterBar
				options={lenses}
				labels={proj.filters}
				value={activeLens}
				ariaLabel={forge.lang === 'pt' ? 'Filtro por categoria' : 'Filter by category'}
				onChange={setLens}
			/>
		</div>
	</header>

	<div bind:this={listEl} class="entry-list">
		{#each filteredItems as item (item.id)}
			{@const expanded = Boolean(openIds[item.id])}
			<article id={item.id} data-vt-id={item.id} class="wiki-entry">
				<details
					class="entry-disclosure"
					open={expanded}
					ontoggle={(event) => onToggle(item.id, event)}
				>
					<summary class="entry-summary">
						<div class="wiki-entry__grid">
							<div class="wiki-entry__main">
								<div class="wiki-entry__title-row">
									<h2 class="wiki-entry__title serif">{item.title}</h2>
									<span class="wiki-entry__toggle mono">
										<span>{expanded ? copy.actions.collapseAdr : copy.actions.inspectAdr}</span>
										<span class="entry-chev" aria-hidden="true">›</span>
									</span>
								</div>
								<p class="wiki-entry__thesis">{item.thesis}</p>

								<p class="inline-flow mono" aria-label={proj.adrLabels.flow}>
									{#each item.flow as node, idx}
										<span class="inline-flow__node" data-kind={node.kind}>{node.label}</span>
										{#if idx < item.flow.length - 1}
											<span class="inline-flow__sep" aria-hidden="true">→</span>
										{/if}
									{/each}
								</p>
							</div>

							<aside class="wiki-entry__infobox">
								<Infobox
									title={forge.lang === 'pt' ? 'Ficha técnica' : 'Spec sheet'}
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
											<dd class="mono infobox__stack">{item.stack.slice(0, 4).join(' · ')}</dd>
										</div>
										{#if item.demoTag || item.repo}
											<div class="infobox__row">
												<dt>{item.demoTag ? proj.adrLabels.proof : proj.adrLabels.source}</dt>
												<dd class="mono infobox__links">
													{#if item.demoTag}
														<span class="infobox__live">● {item.demoTag}</span>
													{/if}
													{#if item.demoTag && item.repo}
														<span aria-hidden="true"> · </span>
													{/if}
													{#if item.repo}
														<a class="wikilink" href={item.repo} target="_blank" rel="noreferrer">
															{proj.adrLabels.repo} ↗
														</a>
													{/if}
												</dd>
											</div>
										{/if}
									</dl>
								</Infobox>
							</aside>
						</div>
					</summary>

					<div class="entry-detail">
						<div class="entry-detail__notes">
							<p class="entry-detail__lead">{item.constraint}</p>
							<ul class="entry-detail__list">
								{#each item.decisions as dec}
									<li>{dec}</li>
								{/each}
							</ul>
							{#each [allEssays.filter((e) => e.projects.includes(item.id))] as linkedEssays}
								{#if linkedEssays.length > 0}
									<p class="entry-detail__essays">
										<span class="mono">{proj.adrLabels.relatedEssays}:</span>
										{#each linkedEssays as essay, eIdx}
											<a class="wikilink" href={`/ensaios/${essay.slug}`}>{essay.title}</a>{#if eIdx < linkedEssays.length - 1}<span aria-hidden="true"> · </span>{/if}
										{/each}
									</p>
								{/if}
							{/each}
						</div>

						{#if item.demo}
							<div class="entry-detail__sandbox">
								{#if item.demo === 'probat'}
									<ProbatSandbox />
								{:else if item.demo === 'magi'}
									<MagiModule />
								{:else if item.demo === 'mycelium'}
									<MyceliumProbe />
								{/if}
							</div>
						{/if}
					</div>
				</details>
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
		font-size: var(--t-xl);
		font-weight: 400;
		letter-spacing: -0.025em;
		line-height: 1.08;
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

	.entry-list {
		display: grid;
	}

	.wiki-entry {
		padding-block: 1.8rem;
		border-block-end: 1px solid var(--rule);
		scroll-margin-block-start: calc(var(--shell-height) + 1rem);
	}

	.entry-summary {
		list-style: none;
		cursor: pointer;
	}

	.entry-summary::-webkit-details-marker {
		display: none;
	}

	.entry-disclosure::details-content {
		block-size: 0;
		overflow: clip;
		opacity: 0;
		transform: translateY(-4px);
		transition:
			block-size var(--motion-reveal) var(--ease-technical),
			opacity var(--motion-reveal) var(--ease-technical),
			transform var(--motion-reveal) var(--ease-technical),
			content-visibility var(--motion-reveal) allow-discrete;
	}

	.entry-disclosure[open]::details-content {
		block-size: auto;
		opacity: 1;
		transform: translateY(0);
	}

	.entry-chev {
		display: inline-block;
		margin-inline-start: 0.28rem;
		transition: rotate var(--motion-reveal) var(--ease-technical);
	}

	.entry-disclosure[open] .entry-chev {
		rotate: 90deg;
	}

	.wiki-entry__grid {
		display: grid;
		gap: 1.5rem 2.5rem;
		align-items: start;
	}

	.wiki-entry__title-row {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.5rem 1.15rem;
	}

	.wiki-entry__title {
		margin: 0;
		font-size: clamp(1.38rem, 2.2vw, 1.7rem);
		font-weight: 500;
		letter-spacing: -0.018em;
		line-height: 1.2;
	}

	.wiki-entry__toggle {
		display: inline-flex;
		align-items: center;
		padding: 0.2rem 0.56rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: transparent;
		color: var(--foreground);
		font-size: var(--t-2xs);
		white-space: nowrap;
		transition:
			border-color var(--motion-snap) var(--ease-technical),
			color var(--motion-snap) var(--ease-technical);
	}

	.entry-summary:hover .wiki-entry__toggle {
		border-color: var(--accent-blue);
		color: var(--accent-blue);
	}

	.wiki-entry__thesis {
		margin: 0.55rem 0 0;
		max-inline-size: 62ch;
		color: var(--foreground);
		font-size: var(--t-base);
		line-height: 1.64;
	}

	.inline-flow {
		margin: 0.7rem 0 0;
		font-size: var(--t-xs);
		line-height: 1.65;
		color: var(--muted-foreground);
		max-inline-size: 62ch;
	}

	.infobox__links a {
		white-space: nowrap;
	}

	.inline-flow__node[data-kind='tech'] {
		color: var(--accent-blue);
	}

	.inline-flow__node[data-kind='human'] {
		color: var(--primary);
		font-weight: 500;
	}

	.inline-flow__sep {
		margin-inline: 0.35rem;
		color: var(--muted-foreground);
	}

	.infobox__stack {
		font-size: var(--t-xs) !important;
		line-height: 1.5;
	}

	.infobox__live {
		color: var(--primary) !important;
		font-size: var(--t-xs) !important;
		font-weight: 500;
	}

	.entry-detail {
		display: grid;
		gap: 1.25rem;
		margin-block-start: 1.2rem;
		padding-block-start: 1.1rem;
		border-block-start: 1px solid var(--rule);
	}

	.entry-detail__notes {
		display: grid;
		gap: 0.75rem;
		max-inline-size: 64ch;
	}

	.entry-detail__lead {
		margin: 0;
		color: var(--foreground);
		font-size: var(--t-sm);
		line-height: 1.62;
	}

	.entry-detail__list {
		display: grid;
		gap: 0.35rem;
		margin: 0;
		padding-inline-start: 1.15rem;
		list-style: disc;
		color: var(--muted-foreground);
		font-size: var(--t-sm);
		line-height: 1.58;
	}

	.entry-detail__essays {
		margin: 0;
		font-size: var(--t-sm);
		line-height: 1.5;
	}

	.entry-detail__essays .mono {
		color: var(--muted-foreground);
		font-size: var(--t-2xs);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-inline-end: 0.4rem;
	}

	.entry-detail__sandbox {
		padding: 1.2rem;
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
