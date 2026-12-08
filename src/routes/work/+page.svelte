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
	<title>{work.eyebrow} — {copy.meta.title}</title>
	<meta name="description" content={work.lede} />
</svelte:head>

<section class="page shell">
	<header class="page__head">
		<p class="eyebrow">{work.eyebrow}</p>
		<h1 class="display page__title">{work.title}</h1>
		<p class="page__lede">{work.lede}</p>
		<div class="page__role card-forge">
			<div class="page__role-top">
				<p class="mono page__role-label">{copy.actions.roleLens} · {role.label}</p>
				<div class="page__role-tabs" role="group" aria-label={copy.actions.roleLens}>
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
			<p class="page__role-thesis">{role.thesis}</p>
		</div>
	</header>

	<section class="block" aria-labelledby="experience-title">
		<div class="block__head">
			<h2 id="experience-title" class="display block__title">{work.experienceTitle}</h2>
			<span class="mono block__count">{String(experience.length).padStart(2, '0')}</span>
		</div>

		<div class="timeline">
			{#each experience as entry, index}
				<article class="entry" data-first={index === 0}>
					<div class="entry__rail" aria-hidden="true">
						<span class="entry__dot"></span>
					</div>
					<div class="entry__body">
						<div class="entry__head">
							<div>
								<h3 class="entry__company">{entry.company}</h3>
								<p class="entry__role mono">{entry.role}</p>
							</div>
							<div class="entry__when mono">
								<span>{entry.period}</span>
								<span>{entry.location}</span>
							</div>
						</div>
						<p class="entry__summary">{entry.summary}</p>
						<ul class="entry__bullets">
							{#each entry.bullets as bullet}
								<li>{bullet}</li>
							{/each}
						</ul>
						<div class="entry__tags">
							{#each entry.tags as tag}
								<span class="chip">{tag}</span>
							{/each}
						</div>
					</div>
				</article>
			{/each}
		</div>

		<p class="guardrail">{work.guardrail}</p>
	</section>

	<section class="block" aria-labelledby="education-title">
		<div class="block__head">
			<h2 id="education-title" class="display block__title">{work.educationTitle}</h2>
		</div>

		<div class="credentials">
			<article class="credential">
				<p class="mono credential__eyebrow">{work.education.mode}</p>
				<h3 class="credential__title">{work.education.degree}</h3>
				<p class="credential__org mono">
					{work.education.institution} · {work.education.period}
				</p>
			</article>
			<article class="credential">
				<p class="mono credential__eyebrow">{work.languagesLabel}</p>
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
		</div>
		<p class="block__lede">{work.stackLede}</p>

		<div class="stack">
			{#each work.stack as group, index}
				<div class="stack__group">
					<p class="stack__label mono">0{index + 1} · {group.label}</p>
					<ul class="stack__items">
						{#each group.items as item}
							<li>{item}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<section class="block block--cta">
		<div class="cta">
			<div>
				<p class="eyebrow">{copy.modules.eyebrow}</p>
				<h2 class="display block__title">{copy.modules.title}</h2>
			</div>
			<a class="button-forge" data-variant="primary" href="/modules">{copy.nav.modules} →</a>
		</div>
	</section>
</section>

<style>
	.page {
		padding-block: clamp(2.8rem, 6.5vw, 5.5rem) 0;
	}

	.page__head {
		max-inline-size: 58rem;
	}

	.page__title {
		margin: 0.8rem 0 0;
		font-size: clamp(2.4rem, 6vw, 4.4rem);
	}

	.page__lede {
		margin: 1.3rem 0 0;
		max-inline-size: 58ch;
		color: var(--muted-foreground);
		font-size: 1rem;
		line-height: 1.65;
	}

	.page__role {
		margin-block-start: 2rem;
		padding: 1.2rem 1.35rem;
		border-inline-start: 2px solid var(--primary);
	}

	.page__role-top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.7rem;
		margin-block-end: 0.55rem;
	}

	.page__role-label {
		margin: 0;
		color: var(--primary);
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.page__role-tabs {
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

	.page__role-thesis {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.15rem;
		line-height: 1.35;
	}

	.block {
		padding-block: clamp(3.5rem, 6.5vw, 5.5rem) 0;
	}

	.block__head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		border-block-end: 1px solid var(--rule);
		padding-block-end: 0.85rem;
	}

	.block__title {
		margin: 0;
		font-size: clamp(1.6rem, 3vw, 2.4rem);
	}

	.block__count {
		color: var(--muted-foreground);
		font-size: 0.75rem;
		letter-spacing: 0.1em;
	}

	.block__lede {
		margin: 1rem 0 0;
		max-inline-size: 56ch;
		color: var(--muted-foreground);
		font-size: 0.94rem;
		line-height: 1.6;
	}

	.timeline {
		display: grid;
		margin-block-start: 1.2rem;
	}

	.entry {
		display: grid;
		grid-template-columns: 1.4rem minmax(0, 1fr);
		gap: 0.9rem;
		padding-block: 1.8rem;
		border-block-end: 1px solid var(--rule);
	}

	.entry__rail {
		position: relative;
		display: flex;
		justify-content: center;
	}

	.entry__rail::before {
		content: '';
		position: absolute;
		inset-block: 0;
		inline-size: 1px;
		background: var(--border-subtle);
	}

	.entry:first-child .entry__rail::before {
		inset-block-start: 0.5rem;
	}

	.entry:last-child .entry__rail::before {
		inset-block-end: calc(100% - 0.5rem);
	}

	.entry__dot {
		position: relative;
		z-index: 1;
		inline-size: 0.55rem;
		block-size: 0.55rem;
		margin-block-start: 0.5rem;
		border-radius: 50%;
		background: var(--primary);
		box-shadow: 0 0 0 4px color-mix(in oklch, var(--primary) 16%, transparent);
	}

	.entry__head {
		display: flex;
		flex-direction: column;
		align-items: start;
		justify-content: space-between;
		gap: 0.5rem 1rem;
	}

	.entry__company {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.35rem;
		font-weight: 500;
		letter-spacing: -0.02em;
	}

	.entry__role {
		margin: 0.25rem 0 0;
		color: var(--primary);
		font-size: 0.76rem;
		letter-spacing: 0.03em;
	}

	.entry__when {
		display: flex;
		flex-direction: column;
		align-items: start;
		gap: 0.15rem;
		color: var(--muted-foreground);
		font-size: 0.74rem;
		text-align: start;
	}

	.entry__summary {
		margin: 1rem 0 0;
		color: color-mix(in oklch, var(--foreground) 85%, var(--muted-foreground));
		font-size: 0.95rem;
		line-height: 1.62;
	}

	.entry__bullets {
		display: grid;
		gap: 0.5rem;
		margin: 0.95rem 0 0;
		padding: 0;
		list-style: none;
	}

	.entry__bullets li {
		position: relative;
		padding-inline-start: 1.05rem;
		color: var(--muted-foreground);
		font-size: 0.9rem;
		line-height: 1.6;
	}

	.entry__bullets li::before {
		content: '';
		position: absolute;
		inset-block-start: 0.65em;
		inset-inline-start: 0;
		inline-size: 0.4rem;
		block-size: 1px;
		background: var(--border-strong);
	}

	.entry__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-block-start: 1.1rem;
	}

	.guardrail {
		margin: 1.8rem 0 0;
		padding: 1rem 1.15rem;
		border: 1px solid var(--border-subtle);
		border-inline-start: 2px solid var(--border-strong);
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--surface-1) 72%, transparent);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.76rem;
		line-height: 1.6;
	}

	.credentials {
		display: grid;
		margin-block-start: 1.4rem;
		border-block: 1px solid var(--rule);
	}

	.credential {
		padding-block: 1.4rem;
		border-block-end: 1px solid var(--rule);
	}

	.credential:last-child {
		border-block-end: 0;
	}

	.credential__eyebrow {
		margin: 0;
		color: var(--primary);
		font-size: 0.72rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.credential__title {
		margin: 0.45rem 0 0;
		font-family: var(--font-display);
		font-size: 1.2rem;
		font-weight: 500;
	}

	.credential__org {
		margin: 0.4rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.78rem;
	}

	.credential__list {
		display: grid;
		gap: 0.45rem;
		margin: 0.55rem 0 0;
		padding: 0;
		list-style: none;
		color: color-mix(in oklch, var(--foreground) 85%, var(--muted-foreground));
		font-size: 0.92rem;
		line-height: 1.55;
	}

	.stack {
		display: grid;
		margin-block-start: 1.8rem;
		border-block: 1px solid var(--rule);
	}

	.stack__group {
		padding-block: 1.4rem;
		border-block-end: 1px solid var(--rule);
	}

	.stack__group:last-child {
		border-block-end: 0;
	}

	.stack__label {
		margin: 0;
		color: var(--primary);
		font-size: 0.74rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.stack__items {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin: 0.9rem 0 0;
		padding: 0;
		list-style: none;
	}

	.stack__items li {
		padding: 0.32rem 0.65rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: color-mix(in oklch, var(--surface-1) 66%, transparent);
		color: color-mix(in oklch, var(--foreground) 84%, var(--muted-foreground));
		font-family: var(--font-mono);
		font-size: 0.76rem;
	}

	.block--cta {
		padding-block-end: 0;
	}

	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.4rem;
		padding: clamp(1.5rem, 3vw, 2.2rem);
		border: 1px solid var(--border-subtle);
		border-inline-start: 2px solid var(--primary);
		border-radius: var(--radius-md);
		background: color-mix(in oklch, var(--surface-1) 72%, transparent);
	}

	.cta .eyebrow {
		margin-block-end: 0.5rem;
	}

	@media (min-width: 640px) {
		.entry__head {
			flex-direction: row;
		}

		.entry__when {
			align-items: end;
			text-align: end;
		}
	}

	@media (min-width: 768px) {
		.credentials {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.credential {
			padding: 1.5rem 1.6rem;
			border-block-end: 0;
		}

		.credential:first-child {
			padding-inline-start: 0;
		}

		.credential + .credential {
			border-inline-start: 1px solid var(--rule);
		}

		.stack {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.stack__group {
			padding: 1.5rem;
		}

		.stack__group:nth-child(odd) {
			padding-inline-start: 0;
		}

		.stack__group:nth-child(even) {
			border-inline-start: 1px solid var(--rule);
		}

		.stack__group:nth-last-child(-n + 2) {
			border-block-end: 0;
		}
	}
</style>
