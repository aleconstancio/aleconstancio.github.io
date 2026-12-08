<script lang="ts">
	import EssayCard from '$lib/components/EssayCard.svelte'
	import { roleOrder, type RoleId } from '$lib/content/site'
	import { forge } from '$lib/state.svelte'

	let { data } = $props()

	const roles: RoleId[] = ['forge', 'ai', 'data', 'lead']
	const copy = $derived(forge.copy)
	const home = $derived(copy.home)
	const role = $derived(copy.roles[forge.role])
	const essays = $derived(data.essays[forge.lang].slice(0, 3))
	const experience = $derived(
		[...copy.work.experience]
			.sort((a, b) => roleOrder[forge.role].indexOf(a.id) - roleOrder[forge.role].indexOf(b.id))
			.slice(0, 2),
	)

	const modules = $derived([
		{
			id: 'magi',
			label: copy.modules.magi.label,
			tagline: copy.modules.magi.tagline,
			body: copy.modules.magi.description,
			mark: 'M',
		},
		{
			id: 'probat',
			label: copy.modules.probat.label,
			tagline: copy.modules.probat.tagline,
			body: copy.modules.probat.description,
			mark: 'P',
		},
		{
			id: 'mycelium',
			label: copy.modules.mycelium.label,
			tagline: copy.modules.mycelium.tagline,
			body: copy.modules.mycelium.description,
			mark: 'Ω',
		},
	])
</script>

<svelte:head>
	<title>{copy.meta.title}</title>
</svelte:head>

<section class="hero shell">
	<div class="hero__eyebrow">
		<p class="eyebrow">{home.eyebrow}</p>
		<p class="hero__role mono">{role.label} · {role.short}</p>
	</div>

	<h1 class="display hero__title">
		<span>{home.titleLead}</span>
		<em>{home.titleAccent}</em>
		<span>{home.titleTail}</span>
	</h1>

	<div class="hero__grid">
		<div class="hero__lede">
			<p>{home.lede}</p>
			<div class="hero__actions">
				<a class="button-forge" data-variant="primary" href="/work">
					{home.field.cta}
					<span aria-hidden="true">↗</span>
				</a>
				<a class="button-forge" href="/writing">{copy.actions.readEssays}</a>
			</div>
		</div>

		<aside class="hero__lens" aria-label={copy.actions.roleLens}>
			<div class="hero__lens-head">
				<p class="hero__lens-label mono">{copy.actions.roleLens}</p>
				<div class="hero__lens-tabs" role="group" aria-label={copy.actions.roleLens}>
					{#each roles as roleId}
						<button
							type="button"
							class="lens-tab mono"
							class:lens-tab--active={forge.role === roleId}
							aria-pressed={forge.role === roleId}
							onclick={() => forge.setRole(roleId)}
						>
							{copy.roles[roleId].label}
						</button>
					{/each}
				</div>
			</div>
			<p class="hero__lens-title">{role.thesis}</p>
			<ul class="hero__lens-list">
				{#each role.bullets as bullet}
					<li>{bullet}</li>
				{/each}
			</ul>
			<a class="hero__lens-link mono" href="/dossier">{copy.home.dossier.cta} →</a>
		</aside>
	</div>

	<dl class="metrics">
		{#each home.stats as metric}
			<div class="metric">
				<dt class="metric__value mono">{metric.value}</dt>
				<dd class="metric__label">{metric.label}</dd>
			</div>
		{/each}
	</dl>
</section>

<section class="shell section" id="modules">
	<header class="section__head">
		<p class="eyebrow">{home.tripartite.eyebrow}</p>
		<h2 class="display section__title">{home.tripartite.title}</h2>
		<p class="section__lede">{home.tripartite.lede}</p>
	</header>

	<div class="modules">
		{#each modules as module, index}
			<a class="module" href={`/modules#${module.id}`}>
				<div class="module__top">
					<span class="module__mark mono" data-index={index}>{module.mark}</span>
					<span class="module__index mono">0{index + 1}</span>
				</div>
				<h3 class="module__title">{module.label}</h3>
				<p class="module__tagline mono">{module.tagline}</p>
				<p class="module__body">{module.body}</p>
				<span class="module__link mono">{copy.actions.viewModule} →</span>
			</a>
		{/each}
	</div>
</section>

<section class="shell section" id="field">
	<div class="split">
		<header class="section__head split__head">
			<p class="eyebrow">{home.field.eyebrow}</p>
			<h2 class="display section__title">{home.field.title}</h2>
			<p class="section__lede">{home.field.lede}</p>
			<div class="split__meta mono">
				<span>{copy.work.education.institution}</span>
				<span>·</span>
				<span>{copy.work.education.degree}</span>
				<span>·</span>
				<span>{copy.work.education.period}</span>
			</div>
			<a class="button-forge split__cta" href="/work">{home.field.cta} <span aria-hidden="true">→</span></a>
		</header>

		<div class="field">
			{#each experience as entry}
				<article class="field__item">
					<div class="field__head">
						<h3 class="field__company">{entry.company}</h3>
						<span class="mono field__period">{entry.period}</span>
					</div>
					<p class="field__role">{entry.role}</p>
					<p class="field__summary">{entry.summary}</p>
					<ul class="field__bullets">
						{#each entry.bullets.slice(0, 2) as bullet}
							<li>{bullet}</li>
						{/each}
					</ul>
					<div class="field__tags">
						{#each entry.tags.slice(0, 4) as tag}
							<span class="chip">{tag}</span>
						{/each}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="shell section" id="essays">
	<header class="section__head section__head--row">
		<div>
			<p class="eyebrow">{home.essays.eyebrow}</p>
			<h2 class="display section__title">{home.essays.title}</h2>
			<p class="section__lede">{home.essays.lede}</p>
		</div>
		<a class="button-forge" href="/writing">{home.essays.cta} <span aria-hidden="true">→</span></a>
	</header>

	<div class="essays">
		{#each essays as essay, index}
			<EssayCard {essay} {index} />
		{/each}
	</div>
</section>

<section class="shell section dossier">
	<div class="dossier__panel">
		<div>
			<p class="eyebrow">{home.dossier.eyebrow}</p>
			<h2 class="display section__title">{home.dossier.title}</h2>
			<p class="section__lede">{home.dossier.lede}</p>
		</div>
		<div class="dossier__actions">
			<a class="button-forge" data-variant="primary" href="/dossier">{home.dossier.cta} ↗</a>
			<a class="button-forge" href="mailto:alexandreconstancio14@gmail.com">Email ↗</a>
		</div>
	</div>
</section>

<style>
	.hero {
		padding-block: clamp(2.8rem, 7vw, 6.2rem) 2.5rem;
	}

	.hero__eyebrow {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
		margin-block-end: 1.8rem;
	}

	.hero__role {
		margin: 0;
		color: var(--primary);
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.hero__title {
		max-inline-size: 16ch;
		font-size: clamp(2.7rem, 7.6vw, 6.2rem);
	}

	.hero__title em {
		display: inline;
		color: var(--primary);
		font-family: var(--font-serif);
		font-weight: 400;
		font-style: italic;
		letter-spacing: -0.04em;
	}

	.hero__title span {
		display: inline;
	}

	.hero__grid {
		display: grid;
		gap: 2.2rem;
		margin-block-start: clamp(2rem, 4vw, 3.2rem);
	}

	.hero__lede {
		max-inline-size: 52ch;
	}

	.hero__lede p {
		margin: 0;
		color: color-mix(in oklch, var(--foreground) 86%, var(--muted-foreground));
		font-size: clamp(1rem, 0.35vw + 0.96rem, 1.15rem);
		line-height: 1.65;
	}

	.hero__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		margin-block-start: 1.8rem;
	}

	.hero__lens {
		padding: 1.35rem;
		border: 1px solid var(--border-subtle);
		border-inline-start: 2px solid var(--primary);
		border-radius: var(--radius-md);
		background: color-mix(in oklch, var(--surface-1) 82%, transparent);
		backdrop-filter: blur(10px);
	}

	.hero__lens-head {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.hero__lens-label {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.6875rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.hero__lens-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}

	.lens-tab {
		padding: 0.25rem 0.55rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: color-mix(in oklch, var(--surface-0) 80%, transparent);
		color: var(--muted-foreground);
		font-size: 0.6875rem;
		cursor: pointer;
		transition:
			border-color var(--motion-snap) var(--ease-cybernetic),
			color var(--motion-snap) var(--ease-cybernetic),
			background-color var(--motion-snap) var(--ease-cybernetic);
	}

	.lens-tab:hover {
		border-color: var(--border-strong);
		color: var(--foreground);
	}

	.lens-tab--active {
		border-color: var(--primary);
		background: color-mix(in oklch, var(--primary) 16%, var(--surface-0));
		color: var(--foreground);
	}

	.hero__lens-title {
		margin: 0.95rem 0 0.85rem;
		font-family: var(--font-display);
		font-size: 1.15rem;
		font-weight: 500;
		line-height: 1.28;
	}

	.hero__lens-list {
		display: grid;
		gap: 0.55rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.hero__lens-list li {
		position: relative;
		padding-inline-start: 1rem;
		color: var(--muted-foreground);
		font-size: 0.86rem;
		line-height: 1.5;
	}

	.hero__lens-list li::before {
		content: '';
		position: absolute;
		inset-block-start: 0.55em;
		inset-inline-start: 0;
		inline-size: 0.35rem;
		block-size: 0.35rem;
		border-radius: 50%;
		background: var(--primary);
	}

	.hero__lens-link {
		display: inline-block;
		margin-block-start: 1.1rem;
		color: var(--primary);
		font-size: 0.72rem;
		letter-spacing: 0.04em;
		text-decoration: none;
	}

	.hero__lens-link:hover {
		text-decoration: underline;
	}

	.metrics {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		margin: clamp(2.8rem, 5vw, 4.2rem) 0 0;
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
		color: var(--foreground);
		font-family: var(--font-display);
		font-size: clamp(1.8rem, 3vw, 2.5rem);
		letter-spacing: -0.04em;
		line-height: 1;
	}

	.metric__label {
		margin: 0.5rem 0 0;
		max-inline-size: 24ch;
		color: var(--muted-foreground);
		font-size: 0.8rem;
		line-height: 1.45;
	}

	.section {
		padding-block: clamp(4rem, 7.5vw, 6.5rem) 0;
	}

	.section__head {
		max-inline-size: 48rem;
	}

	.section__head--row {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 1.5rem;
		max-inline-size: none;
	}

	.section__title {
		margin: 0.75rem 0 0;
		font-size: clamp(1.9rem, 3.8vw, 3rem);
	}

	.section__lede {
		margin: 1rem 0 0;
		max-inline-size: 56ch;
		color: var(--muted-foreground);
		font-size: 0.96rem;
		line-height: 1.65;
	}

	.modules {
		display: grid;
		margin-block-start: 2.4rem;
		border-block: 1px solid var(--rule);
	}

	.module {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		padding: 1.6rem 0;
		border-block-end: 1px solid var(--rule);
		color: inherit;
		text-decoration: none;
		transition: background-color var(--motion-snap) var(--ease-cybernetic);
	}

	.module:last-child {
		border-block-end: 0;
	}

	.module:hover {
		background: color-mix(in oklch, var(--surface-1) 46%, transparent);
	}

	.module__top {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.module__mark {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: 2.2rem;
		block-size: 2.2rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		color: var(--primary);
		font-size: 0.95rem;
	}

	.module[href$='probat'] .module__mark {
		color: var(--accent);
	}

	.module[href$='mycelium'] .module__mark {
		color: var(--info);
	}

	.module__index {
		color: var(--muted-foreground);
		font-size: 0.72rem;
		letter-spacing: 0.1em;
	}

	.module__title {
		margin: 0.35rem 0 0;
		font-family: var(--font-display);
		font-size: 1.5rem;
		font-weight: 500;
		letter-spacing: -0.03em;
	}

	.module__tagline {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.72rem;
		letter-spacing: 0.03em;
	}

	.module__body {
		margin: 0.35rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.88rem;
		line-height: 1.6;
	}

	.module__link {
		margin-block-start: auto;
		padding-block-start: 0.9rem;
		color: var(--primary);
		font-size: 0.72rem;
		letter-spacing: 0.04em;
	}

	.split {
		display: grid;
		gap: 2.5rem;
	}

	.split__head {
		align-self: start;
	}

	.split__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-block-start: 1.4rem;
		padding-block: 0.7rem;
		border-block: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.72rem;
	}

	.split__cta {
		margin-block-start: 1.5rem;
	}

	.field {
		display: grid;
		border-block: 1px solid var(--rule);
	}

	.field__item {
		padding-block: 1.6rem;
		border-block-end: 1px solid var(--rule);
	}

	.field__item:last-child {
		border-block-end: 0;
	}

	.field__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.field__company {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.2rem;
		font-weight: 500;
	}

	.field__period {
		color: var(--muted-foreground);
		font-size: 0.72rem;
	}

	.field__role {
		margin: 0.25rem 0 0;
		color: var(--primary);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		letter-spacing: 0.03em;
	}

	.field__summary {
		margin: 0.8rem 0 0;
		color: color-mix(in oklch, var(--foreground) 82%, var(--muted-foreground));
		font-size: 0.9rem;
		line-height: 1.6;
	}

	.field__bullets {
		display: grid;
		gap: 0.4rem;
		margin: 0.85rem 0 0;
		padding: 0;
		list-style: none;
	}

	.field__bullets li {
		position: relative;
		padding-inline-start: 1rem;
		color: var(--muted-foreground);
		font-size: 0.84rem;
		line-height: 1.55;
	}

	.field__bullets li::before {
		content: '—';
		position: absolute;
		inset-inline-start: 0;
		color: var(--border-strong);
	}

	.field__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-block-start: 1rem;
	}

	.essays {
		display: grid;
		gap: 1rem;
		margin-block-start: 2.2rem;
	}

	.dossier__panel {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.6rem;
		padding: clamp(1.6rem, 3vw, 2.5rem);
		border: 1px solid var(--border-subtle);
		border-inline-start: 2px solid var(--primary);
		border-radius: var(--radius-md);
		background: color-mix(in oklch, var(--surface-1) 72%, transparent);
	}

	.dossier__panel .section__title {
		max-inline-size: 18ch;
	}

	.dossier__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
	}

	@media (min-width: 768px) {
		.metrics {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.metric {
			padding: 1.5rem 1.5rem;
			border-block-end: 0;
		}

		.metric:first-child {
			padding-inline-start: 0;
		}

		.metric + .metric {
			border-inline-start: 1px solid var(--rule);
		}

		.hero__grid {
			grid-template-columns: minmax(0, 1.35fr) minmax(20rem, 0.85fr);
			align-items: start;
		}

		.modules {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.module {
			padding: 1.75rem 1.5rem;
			border-block-end: 0;
		}

		.module:first-child {
			padding-inline-start: 0;
		}

		.module:last-child {
			padding-inline-end: 0;
		}

		.module + .module {
			border-inline-start: 1px solid var(--rule);
		}

		.split {
			grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
			gap: 3.5rem;
		}

		.split__head {
			position: sticky;
			top: calc(var(--shell-height) + 2rem);
		}

		.essays {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
