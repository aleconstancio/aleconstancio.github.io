<script lang="ts">
	import { roleOrder, type RoleId } from '$lib/content/site'
	import { forge } from '$lib/state.svelte'

	const roles: RoleId[] = ['forge', 'ai', 'data', 'lead']
	const copy = $derived(forge.copy)
	const work = $derived(copy.work)
	const role = $derived(copy.roles[forge.role])
	const experience = $derived(
		[...work.experience].sort(
			(a, b) => roleOrder[forge.role].indexOf(a.id) - roleOrder[forge.role].indexOf(b.id),
		),
	)
</script>

<svelte:head>
	<title>{work.title} — {copy.meta.title}</title>
	<meta name="description" content={work.lede} />
</svelte:head>

<section class="page shell">
	<header class="page__head">
		<h1 class="display page__title">{work.title}</h1>
		<p class="page__lede">{work.lede}</p>

		<div class="focus-bar">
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
		</div>
	</header>

	<section class="block" aria-labelledby="experience-title">
		<h2 id="experience-title" class="display block__title">{work.experienceTitle}</h2>

		<div class="timeline">
			{#each experience as entry}
				<article class="entry">
					<div class="entry__meta">
						<h3 class="entry__company">{entry.company}</h3>
						<p class="entry__role">{entry.role}</p>
						<p class="entry__when mono">{entry.period}</p>
						<p class="entry__when mono">{entry.location}</p>
					</div>
					<div class="entry__body">
						<p class="entry__summary">{entry.summary}</p>
						<ul class="entry__bullets">
							{#each entry.bullets as bullet}
								<li>{bullet}</li>
							{/each}
						</ul>
						<p class="entry__tags mono">{entry.tags.join(' · ')}</p>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="block" aria-labelledby="education-title">
		<h2 id="education-title" class="display block__title">{work.educationTitle}</h2>

		<div class="credentials">
			<article class="credential">
				<p class="credential__meta">{work.education.mode}</p>
				<h3 class="credential__title">{work.education.degree}</h3>
				<p class="credential__org mono">{work.education.institution} · {work.education.period}</p>
			</article>
			<article class="credential">
				<p class="credential__meta">{work.languagesLabel}</p>
				<ul class="credential__list">
					{#each work.languages as item}
						<li>{item}</li>
					{/each}
				</ul>
			</article>
		</div>
	</section>

	<section class="block" aria-labelledby="stack-title">
		<div class="block__head">
			<h2 id="stack-title" class="display block__title">{work.stackTitle}</h2>
			<p class="block__lede">{work.stackLede}</p>
		</div>

		<div class="stack">
			{#each work.stack as group}
				<div class="stack__row">
					<h3 class="stack__label">{group.label}</h3>
					<p class="stack__items">{group.items.join(' · ')}</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="block next-band">
		<div class="next-band__inner">
			<div>
				<h2 class="display next-band__title">{copy.modules.title}</h2>
				<p class="next-band__lede">{copy.modules.lede}</p>
			</div>
			<a class="button-forge" data-variant="primary" href="/modules">{copy.nav.modules} →</a>
		</div>
	</section>
</section>

<style>
	.page {
		padding-block: clamp(3rem, 6.5vw, 5.5rem) 0;
	}

	.page__head {
		max-inline-size: 64rem;
	}

	.page__title {
		margin: 0;
		font-size: clamp(2.4rem, 5.5vw, 4rem);
	}

	.page__lede {
		margin: 1rem 0 0;
		max-inline-size: 56ch;
		color: var(--muted-foreground);
		font-size: 1.04rem;
		line-height: 1.62;
	}

	.focus-bar {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		margin-block-start: 2rem;
		padding-block: 1.1rem;
		border-block: 1px solid var(--rule);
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
		font-size: 0.94rem;
	}

	.block {
		padding-block: clamp(3.5rem, 6.5vw, 5rem) 0;
	}

	.block__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.6rem 2rem;
	}

	.block__title {
		margin: 0;
		font-size: clamp(1.6rem, 3vw, 2.25rem);
	}

	.block__lede {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.94rem;
	}

	.timeline {
		display: grid;
		margin-block-start: 1.6rem;
		border-block-end: 1px solid var(--rule);
	}

	.entry {
		display: grid;
		gap: 1.2rem 2.5rem;
		padding-block: 1.9rem;
		border-block-start: 1px solid var(--rule);
	}

	.entry__company {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.3rem;
		font-weight: 500;
		letter-spacing: -0.02em;
	}

	.entry__role {
		margin: 0.25rem 0 0;
		color: var(--primary);
		font-size: 0.94rem;
		font-weight: 500;
	}

	.entry__when {
		margin: 0.35rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.78rem;
	}

	.entry__summary {
		margin: 0;
		color: var(--foreground);
		font-size: 0.98rem;
		line-height: 1.6;
	}

	.entry__bullets {
		display: grid;
		gap: 0.45rem;
		margin: 0.85rem 0 0;
		padding-inline-start: 1.1rem;
		color: var(--muted-foreground);
		font-size: 0.92rem;
		line-height: 1.58;
	}

	.entry__tags {
		margin: 0.95rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.78rem;
	}

	.credentials {
		display: grid;
		margin-block-start: 1.6rem;
		border-block: 1px solid var(--rule);
	}

	.credential {
		padding-block: 1.5rem;
		border-block-end: 1px solid var(--rule);
	}

	.credential:last-child {
		border-block-end: 0;
	}

	.credential__meta {
		margin: 0;
		color: var(--primary);
		font-size: 0.82rem;
		font-weight: 500;
	}

	.credential__title {
		margin: 0.4rem 0 0;
		font-family: var(--font-display);
		font-size: 1.2rem;
		font-weight: 500;
	}

	.credential__org {
		margin: 0.4rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.8rem;
	}

	.credential__list {
		display: grid;
		gap: 0.4rem;
		margin: 0.5rem 0 0;
		padding: 0;
		list-style: none;
		color: var(--foreground);
		font-size: 0.94rem;
	}

	.stack {
		display: grid;
		margin-block-start: 1.6rem;
		border-block-end: 1px solid var(--rule);
	}

	.stack__row {
		display: grid;
		gap: 0.5rem 2.5rem;
		padding-block: 1.35rem;
		border-block-start: 1px solid var(--rule);
	}

	.stack__label {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.05rem;
		font-weight: 500;
		color: var(--foreground);
	}

	.stack__items {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.94rem;
		line-height: 1.6;
	}

	.next-band__inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.4rem 2rem;
		padding-block: 2rem 0;
		border-block-start: 1px solid var(--rule);
	}

	.next-band__title {
		margin: 0;
		font-size: clamp(1.5rem, 2.5vw, 2rem);
	}

	.next-band__lede {
		margin: 0.5rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.94rem;
	}

	@media (min-width: 820px) {
		.focus-bar {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 1.5rem;
		}

		.focus-bar__controls {
			flex: none;
		}

		.focus-bar__thesis {
			text-align: end;
		}

		.entry,
		.stack__row {
			grid-template-columns: minmax(15rem, 0.72fr) minmax(0, 1.28fr);
		}

		.credentials {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.credential {
			padding: 1.6rem;
			border-block-end: 0;
		}

		.credential:first-child {
			padding-inline-start: 0;
		}

		.credential + .credential {
			border-inline-start: 1px solid var(--rule);
		}
	}
</style>
