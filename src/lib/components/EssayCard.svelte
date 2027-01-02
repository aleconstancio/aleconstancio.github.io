<script lang="ts">
	import type { EssayMeta } from '$lib/content/essays'
	import { portfolio } from '$lib/state.svelte'

	interface Props {
		essay: EssayMeta
	}

	let { essay }: Props = $props()
	const copy = $derived(portfolio.copy)
</script>

<a class="entry-row" href={`/ensaios/${essay.slug}`}>
	<span class="entry-row__date mono">{essay.date}</span>
	<span class="entry-row__body">
		<span class="entry-row__title serif">{essay.title}</span>
		<span class="entry-row__summary">{essay.summary}</span>
	</span>
	<span class="entry-row__meta mono">
		<span class="entry-row__axis">{copy.essays.axes[essay.axis]}</span>
		<span class="entry-row__kind">{copy.essays.kinds[essay.kind]} · {essay.minutes} {copy.essays.minRead}</span>
	</span>
</a>

<style>
	.entry-row {
		display: grid;
		gap: 0.35rem 1.25rem;
		padding-block: 0.95rem;
		border-block-end: 1px solid var(--rule);
		color: inherit;
		text-decoration: none;
		transition: background-color var(--motion-snap) var(--ease-technical);
	}

	.entry-row:hover .entry-row__title {
		color: var(--foreground);
		text-decoration: underline;
	}

	.entry-row__date {
		color: var(--muted-foreground);
		font-size: var(--t-xs);
		padding-block-start: 0.22rem;
	}

	.entry-row__body {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.entry-row__title {
		color: var(--accent-blue);
		font-size: var(--t-md);
		font-weight: 500;
		letter-spacing: -0.015em;
		line-height: 1.25;
		transition: color var(--motion-snap) var(--ease-technical);
	}

	.entry-row__summary {
		color: var(--muted-foreground);
		font-size: var(--t-sm);
		line-height: 1.5;
	}

	.entry-row__meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 0.65rem;
		color: var(--muted-foreground);
		font-size: var(--t-xs);
		padding-block-start: 0.22rem;
	}

	.entry-row__axis {
		color: var(--foreground);
	}

	.entry-row__kind {
		color: var(--muted-foreground);
		font-size: var(--t-2xs);
	}

	@media (min-width: 720px) {
		.entry-row {
			grid-template-columns: 6.2rem minmax(0, 1fr) 12.5rem;
			align-items: baseline;
		}

		.entry-row__meta {
			flex-direction: column;
			align-items: flex-end;
			text-align: right;
		}
	}
</style>
