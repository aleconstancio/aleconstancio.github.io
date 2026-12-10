<script lang="ts">
	import EssayCard from '$lib/components/EssayCard.svelte'
	import TrackMatrix from '$lib/components/TrackMatrix.svelte'
	import { forge } from '$lib/state.svelte'

	let { data } = $props()

	const copy = $derived(forge.copy)
	const home = $derived(copy.home)
	const featuredProjects = $derived(
		copy.projects.items.filter((item) => item.id === 'postgres-rls' || item.id === 'probat'),
	)
	const recentEssays = $derived(data.essays[forge.lang].slice(0, 2))
</script>

<svelte:head>
	<title>{copy.meta.title}</title>
</svelte:head>

<section class="hero unigrid">
	<div class="hero__copy">
		<p class="hero__location">{home.location}</p>
		<h1 class="hero__name">{home.name}</h1>
		<p class="hero__thesis">{home.thesis}</p>
		<p class="hero__lede">{home.lede}</p>
		<div class="hero__actions">
			<a class="btn-primary" href="/projetos">{copy.actions.exploreSystems}</a>
			<a class="btn-secondary" href={copy.cv.primaryHref} download>{copy.actions.downloadCv} (PDF)</a>
		</div>
	</div>

	<div class="hero__instrument">
		<TrackMatrix />
	</div>
</section>

<section class="unigrid">
	<dl class="metrics">
		{#each home.stats as metric}
			<div class="metric">
				<dt class="metric__value">{metric.value}</dt>
				<dd class="metric__label">{metric.label}</dd>
			</div>
		{/each}
	</dl>
</section>

<section class="unigrid section">
	<h2 class="section__title">{home.toolboxTitle}</h2>
	<div class="toolbox">
		{#each home.toolbox as group}
			<div class="toolbox__col">
				<h3 class="toolbox__cat mono">{group.category}</h3>
				<ul class="toolbox__list">
					{#each group.items as item}
						<li>{item}</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<section class="unigrid section">
	<div class="section__head">
		<h2 class="section__title">{home.timelineTitle}</h2>
		<p class="section__sub mono">{home.educationLine}</p>
	</div>

	<div class="timeline">
		{#each copy.timeline as entry}
			<article class="tl-row">
				<div class="tl-row__when mono">
					<span>{entry.period}</span>
					<span>{entry.location}</span>
				</div>
				<div class="tl-row__body">
					<div class="tl-row__head">
						<h3 class="tl-row__company">{entry.company}</h3>
						<span class="tl-row__role">{entry.role}</span>
					</div>
					<p class="tl-row__summary">{entry.summary}</p>
				</div>
			</article>
		{/each}
	</div>
</section>

<section class="unigrid section">
	<div class="overflow-grid">
		<div>
			<div class="overflow__head">
				<h2 class="section__title">{home.overflowProjectsTitle}</h2>
				<a class="overflow__link" href="/projetos">{copy.actions.allProjects} →</a>
			</div>
			<div class="overflow__list">
				{#each featuredProjects as project}
					<a class="proj-preview" href={`/projetos#${project.id}`}>
						<div class="proj-preview__top">
							<span class="proj-preview__status mono">{copy.projects.statusLabels[project.status]}</span>
							<span class="proj-preview__sub">{project.subtitle}</span>
						</div>
						<h3 class="proj-preview__title">{project.title}</h3>
						<p class="proj-preview__thesis">{project.thesis}</p>
					</a>
				{/each}
			</div>
		</div>

		<div>
			<div class="overflow__head">
				<h2 class="section__title">{home.overflowEssaysTitle}</h2>
				<a class="overflow__link" href="/ensaios">{copy.actions.allEssays} →</a>
			</div>
			<div class="overflow__list">
				{#each recentEssays as essay}
					<EssayCard {essay} />
				{/each}
			</div>
		</div>
	</div>
</section>

<section id="curriculos" class="unigrid section">
	<div class="contact-band">
		<div class="contact-band__intro">
			<h2 class="section__title">{home.contactTitle}</h2>
			<p class="contact-band__lede">{home.contactLede}</p>
			<div class="contact-band__links">
				<a class="btn-primary" href="mailto:alexandreconstancio14@gmail.com">alexandreconstancio14@gmail.com</a>
				<a class="btn-secondary" href="https://www.linkedin.com/in/alexandreconstancio/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
				<a class="btn-secondary" href="https://github.com/aleconstancio" target="_blank" rel="noreferrer">GitHub ↗</a>
			</div>
		</div>

		<div class="contact-band__cvs">
			<h3 class="toolbox__cat mono">{home.cvSectionTitle}</h3>
			<div class="cv-grid">
				{#each copy.cv.variants as cv}
					<a class="cv-link" href={cv.href} download>
						<span class="cv-link__label">{cv.label}</span>
						<span class="cv-link__hint">{cv.hint}</span>
					</a>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.hero {
		display: grid;
		align-items: center;
		gap: 2rem 3rem;
		padding-block: clamp(2.5rem, 6vw, 4.5rem) clamp(2.2rem, 4.5vw, 3.5rem);
	}

	.hero__location {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.84rem;
		font-weight: 500;
	}

	.hero__name {
		margin: 0.7rem 0 0;
		font-size: clamp(2.4rem, 5vw, 3.85rem);
		font-weight: 600;
		letter-spacing: -0.035em;
		line-height: 1.04;
	}

	.hero__thesis {
		margin: 0.9rem 0 0;
		max-inline-size: 46ch;
		color: var(--foreground);
		font-size: clamp(1.125rem, 1.5vw, 1.35rem);
		font-weight: 500;
		line-height: 1.35;
		letter-spacing: -0.015em;
	}

	.hero__lede {
		margin: 1.1rem 0 0;
		max-inline-size: 56ch;
		color: var(--muted-foreground);
		font-size: 0.98rem;
		line-height: 1.62;
	}

	.hero__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem;
		margin-block-start: 1.75rem;
	}

	.metrics {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		margin: 0;
		border-block: 1px solid var(--rule);
	}

	.metric {
		padding: 1.25rem 1rem;
		border-block-end: 1px solid var(--rule);
	}

	.metric:nth-child(odd) {
		padding-inline-start: 0;
	}

	.metric:nth-child(even) {
		border-inline-start: 1px solid var(--rule);
	}

	.metric:nth-last-child(-n + 2) {
		border-block-end: 0;
	}

	.metric__value {
		margin: 0;
		font-size: clamp(1.3rem, 2vw, 1.75rem);
		font-weight: 600;
		letter-spacing: -0.025em;
	}

	.metric__label {
		margin: 0.35rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.84rem;
		line-height: 1.45;
	}

	.section {
		padding-block: clamp(3.5rem, 6vw, 5rem) 0;
	}

	.section__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 2rem;
	}

	.section__title {
		margin: 0;
		font-size: clamp(1.45rem, 2.4vw, 1.9rem);
		font-weight: 600;
		letter-spacing: -0.025em;
	}

	.section__sub {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.75rem;
	}

	.toolbox {
		display: grid;
		margin-block-start: 1.4rem;
		border-block: 1px solid var(--rule);
	}

	.toolbox__col {
		padding-block: 1.3rem;
		border-block-end: 1px solid var(--rule);
	}

	.toolbox__col:last-child {
		border-block-end: 0;
	}

	.toolbox__cat {
		margin: 0;
		color: var(--accent-blue);
		font-size: 0.72rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.toolbox__list {
		margin: 0.75rem 0 0;
		padding: 0;
		list-style: none;
		display: grid;
		gap: 0.35rem;
		color: var(--foreground);
		font-size: 0.9rem;
		line-height: 1.45;
	}

	.timeline {
		display: grid;
		margin-block-start: 1.4rem;
		border-block-end: 1px solid var(--rule);
	}

	.tl-row {
		display: grid;
		gap: 0.6rem 2rem;
		padding-block: 1.35rem;
		border-block-start: 1px solid var(--rule);
	}

	.tl-row__when {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		color: var(--muted-foreground);
		font-size: 0.74rem;
	}

	.tl-row__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.35rem 0.9rem;
	}

	.tl-row__company {
		margin: 0;
		font-size: 1.12rem;
		font-weight: 600;
	}

	.tl-row__role {
		color: var(--accent-blue);
		font-size: 0.9rem;
		font-weight: 500;
	}

	.tl-row__summary {
		margin: 0.45rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.94rem;
		line-height: 1.58;
	}

	.overflow-grid {
		display: grid;
		gap: 3rem;
	}

	.overflow__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 1rem;
		margin-block-end: 1.25rem;
	}

	.overflow__link {
		color: var(--accent-blue);
		font-size: 0.88rem;
		font-weight: 500;
		text-decoration: none;
	}

	.overflow__link:hover {
		text-decoration: underline;
	}

	.overflow__list {
		display: grid;
		gap: 1.4rem;
	}

	.proj-preview {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		padding-block: 1.25rem 0;
		border-block-start: 1px solid var(--rule);
		color: inherit;
		text-decoration: none;
		transition: border-color var(--motion-snap) var(--ease-technical);
	}

	.proj-preview:hover {
		border-block-start-color: var(--accent-blue);
	}

	.proj-preview__top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.proj-preview__status {
		padding: 0.1rem 0.4rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--accent-blue);
		font-size: 0.6875rem;
	}

	.proj-preview__sub {
		color: var(--muted-foreground);
		font-size: 0.82rem;
	}

	.proj-preview__title {
		margin: 0;
		font-size: 1.15rem;
		font-weight: 600;
		transition: color var(--motion-snap);
	}

	.proj-preview:hover .proj-preview__title {
		color: var(--accent-blue);
	}

	.proj-preview__thesis {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.92rem;
		line-height: 1.55;
	}

	.contact-band {
		display: grid;
		gap: 2rem;
		padding-block-start: 2rem;
		border-block-start: 1px solid var(--rule);
	}

	.contact-band__lede {
		margin: 0.75rem 0 0;
		max-inline-size: 54ch;
		color: var(--muted-foreground);
		font-size: 0.96rem;
		line-height: 1.6;
	}

	.contact-band__links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		margin-block-start: 1.25rem;
	}

	.cv-grid {
		display: grid;
		gap: 0.55rem;
		margin-block-start: 0.8rem;
	}

	.cv-link {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding: 0.7rem 0.9rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		text-decoration: none;
		transition: border-color var(--motion-snap) var(--ease-technical);
	}

	.cv-link:hover {
		border-color: var(--primary);
	}

	.cv-link__label {
		color: var(--foreground);
		font-size: 0.86rem;
		font-weight: 600;
	}

	.cv-link:hover .cv-link__label {
		color: var(--primary);
	}

	.cv-link__hint {
		color: var(--muted-foreground);
		font-size: 0.76rem;
	}

	@media (min-width: 860px) {
		.hero {
			grid-template-columns: minmax(0, 1.08fr) minmax(22rem, 0.92fr);
		}

		.contact-band {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
			gap: 3rem;
		}

		.cv-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.metrics {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.metric {
			padding: 1.4rem;
			border-block-end: 0;
		}

		.metric:first-child {
			padding-inline-start: 0;
		}

		.metric + .metric {
			border-inline-start: 1px solid var(--rule);
		}

		.toolbox {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.toolbox__col {
			padding: 1.4rem;
			border-block-end: 0;
		}

		.toolbox__col:first-child {
			padding-inline-start: 0;
		}

		.toolbox__col:last-child {
			padding-inline-end: 0;
		}

		.toolbox__col + .toolbox__col {
			border-inline-start: 1px solid var(--rule);
		}

		.tl-row {
			grid-template-columns: minmax(12rem, 0.42fr) minmax(0, 1.58fr);
		}

		.overflow-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 3rem;
		}
	}
</style>
