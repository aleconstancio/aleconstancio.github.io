<script lang="ts">
	import { page } from '$app/state'
	import MagiModule from '$lib/components/MagiModule.svelte'
	import MyceliumProbe from '$lib/components/MyceliumProbe.svelte'
	import ProbatSandbox from '$lib/components/ProbatSandbox.svelte'
	import type { ProjectLens, ProjectRecord } from '$lib/content/site'
	import { forge } from '$lib/state.svelte'
	import { onMount } from 'svelte'

	const lenses: ProjectLens[] = ['all', 'data', 'fullstack', 'ai']
	const copy = $derived(forge.copy)
	const proj = $derived(copy.projects)

	let activeLens = $state<ProjectLens>('all')
	let openIds = $state<Record<string, boolean>>({
		'easydental-erp': true,
		probat: true,
		magi: true,
		mycelium: true,
	})

	function matchesLens(item: ProjectRecord): boolean {
		return activeLens === 'all' || item.lenses.includes(activeLens)
	}

	const productionItems = $derived(
		proj.items.filter((item) => item.layer === 'production' && matchesLens(item)),
	)
	const labItems = $derived(
		proj.items.filter((item) => item.layer === 'lab' && matchesLens(item)),
	)

	function toggleAdr(id: string): void {
		openIds = { ...openIds, [id]: !openIds[id] }
	}

	onMount(() => {
		const hash = page.url.hash.replace(/^#/, '')
		if (hash) {
			openIds = { ...openIds, [hash]: true }
		}
	})
</script>

<svelte:head>
	<title>{proj.title} — {copy.meta.title}</title>
	<meta name="description" content={proj.lede} />
</svelte:head>

<section class="page unigrid">
	<header class="page__head">
		<h1 class="page__title">{proj.title}</h1>
		<p class="page__lede">{proj.lede}</p>

		<div class="lens-bar" role="group" aria-label={forge.lang === 'pt' ? 'Filtro por camada' : 'Filter by layer'}>
			{#each lenses as lens}
				<button
					type="button"
					class="lens-btn"
					class:lens-btn--active={activeLens === lens}
					aria-pressed={activeLens === lens}
					onclick={() => (activeLens = lens)}
				>
					{proj.filters[lens]}
				</button>
			{/each}
		</div>
	</header>

	{#if productionItems.length > 0}
		<section class="layer-block" aria-labelledby="production-title">
			<div class="layer-block__head">
				<h2 id="production-title" class="layer-block__title">{proj.productionTitle}</h2>
				<p class="layer-block__lede">{proj.productionLede}</p>
			</div>

			<div class="adr-list">
				{#each productionItems as item}
					{@const expanded = Boolean(openIds[item.id])}
					<article id={item.id} class="adr">
						<div class="adr__summary">
							<div class="adr__meta">
								<span class="status-tag mono" data-status={item.status}>{item.status}</span>
								<span class="adr__subtitle">{item.subtitle}</span>
							</div>
							<div class="adr__title-row">
								<h3 class="adr__title">{item.title}</h3>
								<button
									type="button"
									class="adr__toggle mono"
									aria-expanded={expanded}
									onclick={() => toggleAdr(item.id)}
								>
									{expanded ? copy.actions.collapseAdr : copy.actions.inspectAdr}
								</button>
							</div>
							<p class="adr__thesis">{item.thesis}</p>
							<p class="adr__stack mono">{item.stack.join(' · ')}</p>
						</div>

						{#if expanded}
							<div class="adr__detail">
								<div class="adr__cols">
									<div>
										<h4 class="adr__label mono">{proj.adrLabels.constraint}</h4>
										<p class="adr__text">{item.constraint}</p>
									</div>
									<div>
										<h4 class="adr__label mono">{proj.adrLabels.outcome}</h4>
										<p class="adr__text">{item.outcome}</p>
									</div>
								</div>

								<div class="adr__flow-block">
									<div class="adr__flow-head">
										<h4 class="adr__label mono">{proj.adrLabels.flow}</h4>
										<div class="adr__legend mono">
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

								<div>
									<h4 class="adr__label mono">{proj.adrLabels.decisions}</h4>
									<ul class="adr__decisions">
										{#each item.decisions as dec}
											<li>{dec}</li>
										{/each}
									</ul>
								</div>
							</div>
						{/if}
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if labItems.length > 0}
		<section id="lab" class="layer-block" aria-labelledby="lab-title">
			<div class="layer-block__head">
				<h2 id="lab-title" class="layer-block__title">{proj.labTitle}</h2>
				<p class="layer-block__lede">{proj.labLede}</p>
			</div>

			<div class="adr-list">
				{#each labItems as item}
					{@const expanded = Boolean(openIds[item.id])}
					<article id={item.id} class="adr">
						<div class="adr__summary">
							<div class="adr__meta">
								<span class="status-tag mono" data-status={item.status}>{item.status}</span>
								<span class="adr__subtitle">{item.subtitle}</span>
								{#if item.repo}
									<a class="adr__repo mono" href={item.repo} target="_blank" rel="noreferrer">
										{proj.adrLabels.repo} ↗
									</a>
								{/if}
							</div>
							<div class="adr__title-row">
								<h3 class="adr__title">{item.title}</h3>
								<button
									type="button"
									class="adr__toggle mono"
									aria-expanded={expanded}
									onclick={() => toggleAdr(item.id)}
								>
									{expanded ? copy.actions.collapseAdr : copy.actions.inspectAdr}
								</button>
							</div>
							<p class="adr__thesis">{item.thesis}</p>
							<p class="adr__stack mono">{item.stack.join(' · ')}</p>
						</div>

						{#if expanded}
							<div class="adr__detail">
								<div class="adr__cols">
									<div>
										<h4 class="adr__label mono">{proj.adrLabels.constraint}</h4>
										<p class="adr__text">{item.constraint}</p>
									</div>
									<div>
										<h4 class="adr__label mono">{proj.adrLabels.outcome}</h4>
										<p class="adr__text">{item.outcome}</p>
									</div>
								</div>

								<div class="adr__flow-block">
									<div class="adr__flow-head">
										<h4 class="adr__label mono">{proj.adrLabels.flow}</h4>
										<div class="adr__legend mono">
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

								<div>
									<h4 class="adr__label mono">{proj.adrLabels.decisions}</h4>
									<ul class="adr__decisions">
										{#each item.decisions as dec}
											<li>{dec}</li>
										{/each}
									</ul>
								</div>

								{#if item.demo === 'probat'}
									<div class="adr__demo">
										<ProbatSandbox />
									</div>
								{:else if item.demo === 'magi'}
									<div class="adr__demo">
										<MagiModule />
									</div>
								{:else if item.demo === 'mycelium'}
									<div class="adr__demo">
										<MyceliumProbe />
									</div>
								{/if}
							</div>
						{/if}
					</article>
				{/each}
			</div>
		</section>
	{/if}
</section>

<style>
	.page {
		padding-block: clamp(2.5rem, 6vw, 4.5rem) 0;
	}

	.page__head {
		max-inline-size: 64rem;
	}

	.page__title {
		margin: 0;
		font-size: clamp(2.2rem, 4.8vw, 3.4rem);
		font-weight: 600;
		letter-spacing: -0.03em;
	}

	.page__lede {
		margin: 0.9rem 0 0;
		max-inline-size: 58ch;
		color: var(--muted-foreground);
		font-size: 1.02rem;
		line-height: 1.6;
	}

	.lens-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin-block-start: 1.75rem;
		padding-block: 1rem;
		border-block: 1px solid var(--rule);
	}

	.lens-btn {
		padding: 0.35rem 0.8rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-size: 0.84rem;
		font-weight: 500;
		cursor: pointer;
		transition: border-color var(--motion-snap), color var(--motion-snap), background-color var(--motion-snap);
	}

	.lens-btn:hover {
		border-color: var(--accent-blue);
		color: var(--foreground);
	}

	.lens-btn--active {
		border-color: var(--accent-blue);
		background: var(--accent-blue);
		color: #FFFFFF;
	}

	.layer-block {
		padding-block: clamp(3rem, 5.5vw, 4.2rem) 0;
	}

	.layer-block__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 2rem;
		margin-block-end: 1.4rem;
	}

	.layer-block__title {
		margin: 0;
		font-size: clamp(1.45rem, 2.5vw, 1.9rem);
		font-weight: 600;
		letter-spacing: -0.025em;
	}

	.layer-block__lede {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.92rem;
	}

	.adr-list {
		display: grid;
		border-block-end: 1px solid var(--rule);
	}

	.adr {
		padding-block: 1.75rem;
		border-block-start: 1px solid var(--rule);
		scroll-margin-block-start: calc(var(--shell-height) + 1rem);
	}

	.adr__meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
	}

	.status-tag {
		padding: 0.12rem 0.45rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--accent-blue);
		font-size: 0.6875rem;
		letter-spacing: 0.04em;
	}

	.status-tag[data-status='CONSTRUCAO'] {
		border-color: var(--primary);
		color: var(--primary);
	}

	.adr__subtitle {
		color: var(--muted-foreground);
		font-size: 0.85rem;
	}

	.adr__repo {
		margin-inline-start: auto;
		color: var(--accent-blue);
		font-size: 0.78rem;
		text-decoration: none;
	}

	.adr__repo:hover {
		text-decoration: underline;
	}

	.adr__title-row {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem 1.5rem;
		margin-block-start: 0.65rem;
	}

	.adr__title {
		margin: 0;
		font-size: 1.35rem;
		font-weight: 600;
		letter-spacing: -0.02em;
	}

	.adr__toggle {
		padding: 0.28rem 0.65rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--foreground);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.adr__toggle:hover {
		border-color: var(--accent-blue);
		color: var(--accent-blue);
	}

	.adr__thesis {
		margin: 0.6rem 0 0;
		max-inline-size: 68ch;
		color: var(--foreground);
		font-size: 0.98rem;
		line-height: 1.58;
	}

	.adr__stack {
		margin: 0.65rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.76rem;
	}

	.adr__detail {
		display: grid;
		gap: 1.4rem;
		margin-block-start: 1.4rem;
		padding: 1.35rem;
		border: 1px solid var(--rule);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
	}

	.adr__cols {
		display: grid;
		gap: 1.2rem 2rem;
	}

	.adr__label {
		margin: 0 0 0.45rem;
		color: var(--muted-foreground);
		font-size: 0.72rem;
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}

	.adr__text {
		margin: 0;
		color: var(--foreground);
		font-size: 0.94rem;
		line-height: 1.58;
	}

	.adr__flow-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1rem;
		margin-block-end: 0.55rem;
	}

	.adr__legend {
		display: flex;
		gap: 0.9rem;
		font-size: 0.72rem;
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
		gap: 0.45rem;
	}

	.flow-node {
		padding: 0.4rem 0.7rem;
		border: 1px solid var(--accent-blue);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: var(--accent-blue);
		font-family: var(--font-mono);
		font-size: 0.76rem;
		font-weight: 500;
	}

	.flow-node[data-kind='human'] {
		border-color: var(--primary);
		background: var(--primary-soft);
		color: var(--primary);
	}

	.flow-arrow {
		color: var(--muted-foreground);
		font-size: 0.8rem;
	}

	.adr__decisions {
		display: grid;
		gap: 0.4rem;
		margin: 0;
		padding-inline-start: 1.15rem;
		color: var(--foreground);
		font-size: 0.92rem;
		line-height: 1.55;
	}

	.adr__demo {
		padding-block-start: 1.25rem;
		border-block-start: 1px solid var(--rule);
	}

	@media (min-width: 780px) {
		.adr__cols {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
