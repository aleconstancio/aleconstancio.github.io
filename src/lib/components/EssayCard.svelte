<script lang="ts">
	import type { EssayMeta } from '$lib/content/essays'
	import { forge } from '$lib/state.svelte'

	interface Props {
		essay: EssayMeta
	}

	let { essay }: Props = $props()
	const copy = $derived(forge.copy)
</script>

<a class="entry-row" href={`/ensaios/${essay.slug}`}>
	<span class="entry-row__date mono">{essay.date}</span>
	<span class="entry-row__body">
		<span class="entry-row__title serif">{essay.title}</span>
		<span class="entry-row__summary">{essay.summary}</span>
		{#if essay.tags.length > 0}
			<span class="entry-row__tags mono">
				{#each essay.tags as tag}
					<span class="entry-row__tag">#{copy.essays.tags[tag]}</span>
				{/each}
			</span>
		{/if}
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
		color: var(--primary);
		text-decoration: underline;
	}

	.entry-row__date {
		color: var(--muted-foreground);
		font-size: 0.74rem;
		padding-block-start: 0.22rem;
	}

	.entry-row__body {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.entry-row__title {
		color: var(--accent-blue);
		font-size: 1.18rem;
		font-weight: 500;
		letter-spacing: -0.015em;
		line-height: 1.25;
	}

	.entry-row__summary {
		color: var(--muted-foreground);
		font-size: 0.88rem;
		line-height: 1.52;
	}

	.entry-row__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-block-start: 0.15rem;
	}

	.entry-row__tag {
		padding: 0.08rem 0.38rem;
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-size: 0.67rem;
	}

	.entry-row__meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 0.65rem;
		color: var(--muted-foreground);
		font-size: 0.72rem;
		padding-block-start: 0.22rem;
	}

	.entry-row__axis {
		color: var(--foreground);
	}

	.entry-row__kind {
		color: var(--primary);
		font-size: 0.68rem;
	}

	@media (min-width: 720px) {
		.entry-row {
			grid-template-columns: 6.2rem minmax(0, 1fr) 11.5rem;
			align-items: baseline;
		}

		.entry-row__meta {
			flex-direction: column;
			align-items: flex-end;
			text-align: right;
		}
	}
</style>
