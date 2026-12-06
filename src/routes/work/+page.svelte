<script lang="ts">
	import { roleOrder } from '$lib/content/site'
	import { forge } from '$lib/state.svelte'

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
			<p class="mono page__role-label">{copy.actions.roleLens} · {role.label}</p>
			<p>{role.thesis}</p>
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
		<div class="cta card-forge">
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
		padding-block: clamp(3rem, 7vw, 6rem) 0;
	}

	.page__head {
		max-inline-size: 58rem;
	}

	.page__title {
		margin: 0.8rem 0 0;
		font-size: clamp(2.4rem, 6vw, 4.6rem);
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
		padding: 1rem 1.2rem;
		border-inline-start: 2px solid var(--primary);
	}

	.page__role-label {
		margin: 0 0 0.4rem;
		color: var(--primary);
		font-size: 0.62rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.page__role p:last-child {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.05rem;
		line-height: 1.35;
	}

	.block {
		padding-block: clamp(3.5rem, 7vw, 6rem) 0;
	}

	.block__head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		border-block-end: 1px solid var(--rule);
		padding-block-end: 0.8rem;
	}

	.block__title {
		margin: 0;
		font-size: clamp(1.6rem, 3vw, 2.4rem);
	}

	.block__count {
		color: var(--muted-foreground);
		font-size: 0.65rem;
		letter-spacing: 0.1em;
	}

	.block__lede {
		margin: 1rem 0 0;
		max-inline-size: 56ch;
		color: var(--muted-foreground);
		font-size: 0.88rem;
		line-height: 1.6;
	}

	.timeline {
		display: grid;
		margin-block-start: 1.5rem;
	}

	.entry {
		display: grid;
		grid-template-columns: 1.4rem minmax(0, 1fr);
		gap: 0.8rem;
		padding-block: 1.6rem;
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
		inline-size: 0.5rem;
		block-size: 0.5rem;
		margin-block-start: 0.5rem;
		border-radius: 50%;
		background: var(--primary);
		box-shadow: 0 0 0 4px color-mix(in oklch, var(--primary) 18%, transparent);
	}

	.entry__head {
		display: flex;
		flex-wrap: wrap;
		align-items: start;
		justify-content: space-between;
		gap: 0.6rem;
	}

	.entry__company {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.3rem;
		font-weight: 500;
		letter-spacing: -0.02em;
	}

	.entry__role {
		margin: 0.2rem 0 0;
		color: var(--primary);
		font-size: 0.66rem;
		letter-spacing: 0.03em;
	}

	.entry__when {
		display: flex;
		flex-direction: column;
		align-items: end;
		gap: 0.15rem;
		color: var(--muted-foreground);
		font-size: 0.62rem;
		text-align: end;
	}

	.entry__summary {
		margin: 0.9rem 0 0;
		color: color-mix(in oklch, var(--foreground) 82%, var(--muted-foreground));
		font-size: 0.88rem;
		line-height: 1.6;
	}

	.entry__bullets {
		display: grid;
		gap: 0.45rem;
		margin: 0.9rem 0 0;
		padding: 0;
		list-style: none;
	}

	.entry__bullets li {
		position: relative;
		padding-inline-start: 1rem;
		color: var(--muted-foreground);
		font-size: 0.82rem;
		line-height: 1.6;
	}

	.entry__bullets li::before {
		content: '';
		position: absolute;
		inset-block-start: 0.62em;
		inset-inline-start: 0;
		inline-size: 0.35rem;
		block-size: 1px;
		background: var(--border-strong);
	}

	.entry__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
		margin-block-start: 1rem;
	}

	.guardrail {
		margin: 1.6rem 0 0;
		padding: 0.9rem 1rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		line-height: 1.6;
	}

	.stack {
		display: grid;
		gap: 1px;
		margin-block-start: 1.8rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		overflow: hidden;
		background: var(--border-subtle);
	}

	.stack__group {
		padding: 1.2rem;
		background: var(--surface-0);
	}

	.stack__label {
		margin: 0;
		color: var(--primary);
		font-size: 0.62rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.stack__items {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin: 0.8rem 0 0;
		padding: 0;
		list-style: none;
	}

	.stack__items li {
		padding: 0.25rem 0.5rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.66rem;
	}

	.block--cta {
		padding-block-end: 0;
	}

	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.2rem;
		padding: 1.6rem;
		background: radial-gradient(500px 220px at 90% 0%, oklch(0.72 0.17 55 / 0.12), transparent 70%), var(--surface-0);
	}

	@media (min-width: 768px) {
		.stack {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
