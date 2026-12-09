<script lang="ts">
	import type { EssayMeta } from '$lib/content/essays'
	import { forge } from '$lib/state.svelte'

	interface Props {
		essay: EssayMeta
	}

	let { essay }: Props = $props()
	const copy = $derived(forge.copy)
</script>

<a class="essay" href={`/ensaios/${essay.slug}`}>
	<div class="essay__meta mono">
		<time datetime={essay.date}>{essay.date}</time>
		<span>·</span>
		<span>{essay.minutes} {copy.essays.minRead}</span>
		<span>·</span>
		<span class="essay__axis">{copy.essays.axes[essay.axis]}</span>
	</div>
	<h3 class="essay__title">{essay.title}</h3>
	<p class="essay__summary">{essay.summary}</p>
	<span class="essay__read">{copy.actions.readEssay} →</span>
</a>

<style>
	.essay {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		padding-block: 1.25rem 0;
		border-block-start: 1px solid var(--rule);
		color: inherit;
		text-decoration: none;
		transition: border-color var(--motion-snap) var(--ease-technical);
	}

	.essay:hover {
		border-block-start-color: var(--accent-blue);
	}

	.essay__meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.45rem;
		color: var(--muted-foreground);
		font-size: 0.74rem;
	}

	.essay__axis {
		color: var(--accent-blue);
	}

	.essay__title {
		margin: 0;
		font-size: 1.2rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.25;
		transition: color var(--motion-snap) var(--ease-technical);
	}

	.essay:hover .essay__title {
		color: var(--accent-blue);
	}

	.essay__summary {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.94rem;
		line-height: 1.56;
	}

	.essay__read {
		margin-block-start: auto;
		padding-block-start: 0.4rem;
		color: var(--accent-blue);
		font-size: 0.86rem;
		font-weight: 500;
	}
</style>
