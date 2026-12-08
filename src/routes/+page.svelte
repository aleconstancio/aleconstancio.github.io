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

	const tools = $derived([
		{
			id: 'magi',
			label: copy.modules.magi.label,
			meta: copy.modules.magi.tagline,
			body: copy.modules.magi.description,
		},
		{
			id: 'probat',
			label: copy.modules.probat.label,
			meta: copy.modules.probat.tagline,
			body: copy.modules.probat.description,
		},
		{
			id: 'mycelium',
			label: copy.modules.mycelium.label,
			meta: copy.modules.mycelium.tagline,
			body: copy.modules.mycelium.description,
		},
	])
</script>

<svelte:head>
	<title>{copy.meta.title}</title>
</svelte:head>

<section class="hero shell">
	<div class="hero__copy">
		<p class="hero__location">{home.location}</p>
		<h1 class="display hero__name">{home.name}</h1>
		<p class="display hero__headline">{home.headline}</p>
		<p class="hero__lede">{home.lede}</p>
		<div class="hero__actions">
			<a class="button-forge" data-variant="primary" href="/work">{copy.actions.seeWork}</a>
			<a class="button-forge" href="/dossier">{copy.actions.downloadCv}</a>
			<a class="hero__text-link" href="/writing">{copy.actions.readEssays} →</a>
		</div>
	</div>
	<div class="hero__stage-spacer" aria-hidden="true"></div>
</section>

<section class="shell focus-bar" aria-label={copy.actions.roleLens}>
	<div class="focus-bar__controls" role="group" aria-label={copy.actions.roleLens}>
		<span class="focus-bar__label">{copy.actions.roleLens}</span>
		{#each roles as roleId}
			<button
				type="button"
				class="focus-tab"
				class:focus-tab--active={forge.role === roleId}
				aria-pressed={forge.role === roleId}
				onclick={() => forge.setRole(roleId)}
			>
				{copy.roles[roleId].label}
			</button>
		{/each}
	</div>
	<p class="focus-bar__thesis">{role.thesis}</p>
</section>

<section class="shell">
	<dl class="metrics">
		{#each home.stats as metric}
			<div class="metric">
				<dt class="metric__value">{metric.value}</dt>
				<dd class="metric__label">{metric.label}</dd>
			</div>
		{/each}
	</dl>
</section>

<section class="shell section" id="experience">
	<header class="section__head">
		<div>
			<h2 class="display section__title">{home.experienceTitle}</h2>
			<p class="section__lede">{home.experienceLede}</p>
		</div>
		<a class="section__more" href="/work">{home.experienceCta} →</a>
	</header>

	<div class="experience-list">
		{#each experience as entry}
			<article class="exp-row">
				<div class="exp-row__meta">
					<h3 class="exp-row__company field__company">{entry.company}</h3>
					<p class="exp-row__role">{entry.role}</p>
					<p class="exp-row__when mono">{entry.period} · {entry.location}</p>
				</div>
				<div class="exp-row__body">
					<p class="exp-row__summary">{entry.summary}</p>
					<ul class="exp-row__bullets">
						{#each entry.bullets.slice(0, 2) as bullet}
							<li>{bullet}</li>
						{/each}
					</ul>
					<p class="exp-row__tags mono">{entry.tags.join(' · ')}</p>
				</div>
			</article>
		{/each}
	</div>
</section>

<section class="shell section" id="tools">
	<header class="section__head">
		<div>
			<h2 class="display section__title">{home.toolsTitle}</h2>
			<p class="section__lede">{home.toolsLede}</p>
		</div>
		<a class="section__more" href="/modules">{home.toolsCta} →</a>
	</header>

	<div class="tools-grid">
		{#each tools as tool}
			<a class="tool-item" href={`/modules#${tool.id}`}>
				<span class="tool-item__meta">{tool.meta}</span>
				<h3 class="tool-item__title">{tool.label}</h3>
				<p class="tool-item__body">{tool.body}</p>
				<span class="tool-item__link">{copy.actions.viewModule} →</span>
			</a>
		{/each}
	</div>
</section>

<section class="shell section" id="writing">
	<header class="section__head">
		<div>
			<h2 class="display section__title">{home.essaysTitle}</h2>
			<p class="section__lede">{home.essaysLede}</p>
		</div>
		<a class="section__more" href="/writing">{home.essaysCta} →</a>
	</header>

	<div class="essays-grid">
		{#each essays as essay}
			<EssayCard {essay} />
		{/each}
	</div>
</section>

<section class="shell section contact-band">
	<div class="contact-band__inner">
		<div class="contact-band__copy">
			<h2 class="display contact-band__title">{home.contactTitle}</h2>
			<p class="contact-band__lede">{home.contactLede}</p>
		</div>
		<div class="contact-band__actions">
			<a class="button-forge" data-variant="primary" href="/dossier">{home.contactCta}</a>
			<a class="button-forge" href="mailto:alexandreconstancio14@gmail.com">alexandreconstancio14@gmail.com</a>
		</div>
	</div>
</section>

<style>
	.hero {
		display: grid;
		align-items: center;
		padding-block: clamp(3.5rem, 8vw, 6.5rem) clamp(2.5rem, 5vw, 4rem);
	}

	.hero__copy {
		max-inline-size: 42rem;
	}

	.hero__location {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.9rem;
	}

	.hero__name {
		margin: 0.9rem 0 0;
		font-size: clamp(2.6rem, 5.8vw, 4.75rem);
		letter-spacing: -0.035em;
	}

	.hero__headline {
		margin: 0.7rem 0 0;
		color: color-mix(in oklch, var(--foreground) 78%, var(--muted-foreground));
		font-size: clamp(1.35rem, 2.3vw, 1.95rem);
		font-weight: 400;
		line-height: 1.24;
		letter-spacing: -0.02em;
	}

	.hero__lede {
		margin: 1.5rem 0 0;
		max-inline-size: 56ch;
		color: var(--muted-foreground);
		font-size: 1.03rem;
		line-height: 1.66;
	}

	.hero__actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.7rem 1rem;
		margin-block-start: 2rem;
	}

	.hero__text-link {
		color: var(--muted-foreground);
		font-size: 0.9rem;
		font-weight: 500;
		text-decoration: none;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.hero__text-link:hover {
		color: var(--primary);
	}

	.hero__stage-spacer {
		display: none;
	}

	.focus-bar {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding-block: 1.15rem;
		border-block-start: 1px solid var(--rule);
	}

	.focus-bar__controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
	}

	.focus-bar__label {
		margin-inline-end: 0.4rem;
		color: var(--muted-foreground);
		font-size: 0.85rem;
	}

	.focus-tab {
		padding: 0.3rem 0.7rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: transparent;
		color: var(--muted-foreground);
		font-size: 0.82rem;
		cursor: pointer;
		transition:
			border-color var(--motion-snap) var(--ease-cybernetic),
			color var(--motion-snap) var(--ease-cybernetic),
			background-color var(--motion-snap) var(--ease-cybernetic);
	}

	.focus-tab:hover {
		border-color: var(--border-strong);
		color: var(--foreground);
	}

	.focus-tab--active {
		border-color: var(--primary);
		background: color-mix(in oklch, var(--primary) 14%, var(--background));
		color: var(--foreground);
	}

	.focus-bar__thesis {
		margin: 0;
		color: color-mix(in oklch, var(--foreground) 88%, var(--muted-foreground));
		font-size: 0.96rem;
		line-height: 1.5;
	}

	.metrics {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		margin: 0;
		border-block: 1px solid var(--rule);
	}

	.metric {
		padding: 1.3rem 1rem;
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
		font-size: clamp(1.35rem, 2.2vw, 1.85rem);
		font-weight: 500;
		letter-spacing: -0.025em;
	}

	.metric__label {
		margin: 0.4rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.84rem;
		line-height: 1.45;
	}

	.section {
		padding-block: clamp(4rem, 7.5vw, 6rem) 0;
	}

	.section__head {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 1rem 2rem;
		margin-block-end: 2rem;
	}

	.section__title {
		margin: 0;
		font-size: clamp(1.75rem, 3.2vw, 2.5rem);
	}

	.section__lede {
		margin: 0.5rem 0 0;
		max-inline-size: 54ch;
		color: var(--muted-foreground);
		font-size: 0.98rem;
		line-height: 1.55;
	}

	.section__more {
		color: var(--primary);
		font-size: 0.9rem;
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
	}

	.section__more:hover {
		text-decoration: underline;
	}

	.experience-list {
		display: grid;
		border-block-end: 1px solid var(--rule);
	}

	.exp-row {
		display: grid;
		gap: 1.2rem 2.5rem;
		padding-block: 1.9rem;
		border-block-start: 1px solid var(--rule);
	}

	.exp-row__company {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.3rem;
		font-weight: 500;
		letter-spacing: -0.02em;
	}

	.exp-row__role {
		margin: 0.25rem 0 0;
		color: var(--primary);
		font-size: 0.92rem;
		font-weight: 500;
	}

	.exp-row__when {
		margin: 0.45rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.78rem;
	}

	.exp-row__summary {
		margin: 0;
		color: var(--foreground);
		font-size: 0.98rem;
		line-height: 1.6;
	}

	.exp-row__bullets {
		display: grid;
		gap: 0.45rem;
		margin: 0.85rem 0 0;
		padding-inline-start: 1.1rem;
		color: var(--muted-foreground);
		font-size: 0.92rem;
		line-height: 1.55;
	}

	.exp-row__tags {
		margin: 0.95rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.78rem;
	}

	.tools-grid {
		display: grid;
		border-block-end: 1px solid var(--rule);
	}

	.tool-item {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		padding-block: 1.6rem;
		border-block-start: 1px solid var(--rule);
		color: inherit;
		text-decoration: none;
		transition: border-color var(--motion-snap) var(--ease-cybernetic);
	}

	.tool-item:hover .tool-item__title,
	.tool-item:hover .tool-item__link {
		color: var(--primary);
	}

	.tool-item__meta {
		color: var(--muted-foreground);
		font-size: 0.8rem;
	}

	.tool-item__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.45rem;
		font-weight: 500;
		letter-spacing: -0.025em;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.tool-item__body {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.94rem;
		line-height: 1.58;
	}

	.tool-item__link {
		margin-block-start: auto;
		padding-block-start: 0.5rem;
		color: var(--foreground);
		font-size: 0.86rem;
		font-weight: 500;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.essays-grid {
		display: grid;
		gap: 2rem;
	}

	.contact-band__inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.6rem 2.5rem;
		padding-block: 2.4rem 0;
		border-block-start: 1px solid var(--rule);
	}

	.contact-band__copy {
		max-inline-size: 40rem;
	}

	.contact-band__title {
		margin: 0;
		font-size: clamp(1.5rem, 2.6vw, 2.1rem);
	}

	.contact-band__lede {
		margin: 0.7rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.96rem;
		line-height: 1.6;
	}

	.contact-band__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
	}

	@media (min-width: 900px) {
		.hero {
			grid-template-columns: minmax(0, 1.35fr) minmax(18rem, 0.9fr);
			gap: 3rem;
		}

		.hero__stage-spacer {
			display: block;
			min-block-size: 20rem;
		}

		.focus-bar {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 1.5rem;
		}

		.focus-bar__thesis {
			text-align: end;
		}

		.metrics {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.metric {
			padding: 1.5rem;
			border-block-end: 0;
		}

		.metric:first-child {
			padding-inline-start: 0;
		}

		.metric + .metric {
			border-inline-start: 1px solid var(--rule);
		}

		.exp-row {
			grid-template-columns: minmax(15rem, 0.72fr) minmax(0, 1.28fr);
		}

		.tools-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.tool-item {
			padding: 1.8rem 1.6rem;
			border-block-end: 0;
		}

		.tool-item:first-child {
			padding-inline-start: 0;
		}

		.tool-item:last-child {
			padding-inline-end: 0;
		}

		.tool-item + .tool-item {
			border-inline-start: 1px solid var(--rule);
		}

		.essays-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 1.8rem;
		}
	}
</style>
