<script lang="ts">
	import EssayCard from '$lib/components/EssayCard.svelte'
	import { roleOrder } from '$lib/content/site'
	import { forge } from '$lib/state.svelte'

	let { data } = $props()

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

		<aside class="hero__lens card-forge" aria-label={copy.actions.roleLens}>
			<p class="hero__lens-label mono">{copy.actions.roleLens}</p>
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
			<a class="module card-forge" href={`/modules#${module.id}`}>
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
			<a class="button-forge" href="/work">{home.field.cta} <span aria-hidden="true">→</span></a>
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
	<div class="dossier__panel card-forge">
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
		padding-block: clamp(3rem, 9vw, 7.5rem) 4rem;
	}

	.hero__eyebrow {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
		margin-block-end: 2rem;
	}

	.hero__role {
		color: var(--primary);
		font-size: 0.65rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.hero__title {
		max-inline-size: 17ch;
		font-size: clamp(2.8rem, 8.2vw, 6.6rem);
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
		gap: 2rem;
		margin-block-start: clamp(2rem, 4vw, 3.5rem);
	}

	.hero__lede {
		max-inline-size: 52ch;
	}

	.hero__lede p {
		margin: 0;
		color: color-mix(in oklch, var(--foreground) 82%, var(--muted-foreground));
		font-size: clamp(1rem, 0.4vw + 0.95rem, 1.15rem);
		line-height: 1.65;
	}

	.hero__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-block-start: 1.6rem;
	}

	.hero__lens {
		padding: 1.2rem;
		background: color-mix(in oklch, var(--surface-1) 72%, transparent);
		backdrop-filter: blur(8px);
	}

	.hero__lens-label {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.62rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.hero__lens-title {
		margin: 0.6rem 0 0.9rem;
		font-family: var(--font-display);
		font-size: 1.1rem;
		line-height: 1.25;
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
		font-size: 0.8rem;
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
		margin-block-start: 1rem;
		color: var(--primary);
		font-size: 0.65rem;
		letter-spacing: 0.04em;
		text-decoration: none;
	}

	.metrics {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1px;
		margin: clamp(2.5rem, 5vw, 4rem) 0 0;
		border-block-start: 1px solid var(--rule);
		background: var(--rule);
	}

	.metric {
		padding-block: 1.2rem;
		background: var(--background);
	}

	.metric__value {
		margin: 0;
		color: var(--foreground);
		font-family: var(--font-display);
		font-size: clamp(1.7rem, 3vw, 2.5rem);
		letter-spacing: -0.04em;
		line-height: 1;
	}

	.metric__label {
		margin: 0.45rem 0 0;
		max-inline-size: 22ch;
		color: var(--muted-foreground);
		font-size: 0.72rem;
		line-height: 1.45;
	}

	.section {
		padding-block: clamp(4rem, 8vw, 7rem) 0;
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
		margin: 0.7rem 0 0;
		font-size: clamp(1.9rem, 4vw, 3.1rem);
	}

	.section__lede {
		margin: 1rem 0 0;
		max-inline-size: 58ch;
		color: var(--muted-foreground);
		font-size: 0.92rem;
		line-height: 1.65;
	}

	.modules {
		display: grid;
		gap: 1px;
		margin-block-start: 2.4rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		overflow: hidden;
		background: var(--border-subtle);
	}

	.module {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		padding: 1.4rem;
		border: 0;
		border-radius: 0;
		background: var(--surface-0);
		color: inherit;
		text-decoration: none;
		transition: background-color var(--motion-snap) var(--ease-cybernetic);
	}

	.module:hover {
		background: var(--surface-1);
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
		inline-size: 2.1rem;
		block-size: 2.1rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
		color: var(--primary);
		font-size: 0.9rem;
	}

	.module[href$='probat'] .module__mark {
		color: var(--accent);
	}

	.module[href$='mycelium'] .module__mark {
		color: var(--info);
	}

	.module__index {
		color: var(--muted-foreground);
		font-size: 0.6rem;
		letter-spacing: 0.1em;
	}

	.module__title {
		margin: 0.3rem 0 0;
		font-family: var(--font-display);
		font-size: 1.5rem;
		font-weight: 500;
		letter-spacing: -0.03em;
	}

	.module__tagline {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.64rem;
		letter-spacing: 0.03em;
	}

	.module__body {
		margin: 0.4rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.8rem;
		line-height: 1.55;
	}

	.module__link {
		margin-block-start: auto;
		padding-block-start: 0.8rem;
		color: var(--primary);
		font-size: 0.62rem;
		letter-spacing: 0.05em;
	}

	.split {
		display: grid;
		gap: 2.5rem;
	}

	.split__head {
		align-self: start;
	}

	.field {
		display: grid;
		gap: 1px;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		overflow: hidden;
		background: var(--border-subtle);
	}

	.field__item {
		padding: 1.3rem;
		background: var(--surface-0);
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
		font-size: 1.05rem;
		font-weight: 500;
	}

	.field__period {
		color: var(--muted-foreground);
		font-size: 0.62rem;
	}

	.field__role {
		margin: 0.15rem 0 0;
		color: var(--primary);
		font-family: var(--font-mono);
		font-size: 0.65rem;
		letter-spacing: 0.03em;
	}

	.field__summary {
		margin: 0.7rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.8rem;
		line-height: 1.55;
	}

	.field__bullets {
		display: grid;
		gap: 0.35rem;
		margin: 0.8rem 0 0;
		padding: 0;
		list-style: none;
	}

	.field__bullets li {
		position: relative;
		padding-inline-start: 0.9rem;
		color: color-mix(in oklch, var(--foreground) 78%, var(--muted-foreground));
		font-size: 0.76rem;
		line-height: 1.5;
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
		gap: 0.3rem;
		margin-block-start: 0.9rem;
	}

	.essays {
		display: grid;
		gap: 0.8rem;
		margin-block-start: 2.2rem;
	}

	.dossier__panel {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding: clamp(1.4rem, 3vw, 2.4rem);
		background:
			radial-gradient(600px 240px at 12% 10%, oklch(0.72 0.17 55 / 0.12), transparent 70%),
			var(--surface-0);
	}

	.dossier__panel .section__title {
		max-inline-size: 18ch;
	}

	.dossier__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	@media (min-width: 768px) {
		.metrics {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.hero__grid {
			grid-template-columns: minmax(0, 1.5fr) minmax(18rem, 0.8fr);
			align-items: start;
		}

		.modules {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.split {
			grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
			gap: 3rem;
		}

		.essays {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
