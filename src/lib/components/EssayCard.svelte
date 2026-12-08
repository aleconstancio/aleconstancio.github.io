<script lang="ts">
	import type { EssayMeta } from '$lib/content/essays'
	import { forge } from '$lib/state.svelte'

	interface Props {
		essay: EssayMeta
	}

	let { essay }: Props = $props()
	const copy = $derived(forge.copy)
</script>

<a class="essay" href={`/writing/${essay.slug}`}>
	<div class="essay__meta">
		<time class="mono" datetime={essay.date}>{essay.date}</time>
		<span aria-hidden="true">·</span>
		<span>{essay.minutes} {copy.writing.minRead}</span>
	</div>
	<h3 class="essay__title">{essay.title}</h3>
	<p class="essay__summary">{essay.summary}</p>
	<span class="essay__read">{copy.writing.read} <span aria-hidden="true">→</span></span>
</a>

<style>
	.essay {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		padding-block: 1.4rem 0;
		border-block-start: 1px solid var(--rule);
		color: inherit;
		text-decoration: none;
		transition: border-color var(--motion-snap) var(--ease-cybernetic);
	}

	.essay:hover {
		border-block-start-color: var(--primary);
	}

	.essay__meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		color: var(--muted-foreground);
		font-size: 0.8rem;
	}

	.essay__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: 500;
		letter-spacing: -0.02em;
		line-height: 1.24;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.essay:hover .essay__title {
		color: var(--primary);
	}

	.essay__summary {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.94rem;
		line-height: 1.58;
	}

	.essay__read {
		margin-block-start: auto;
		padding-block-start: 0.45rem;
		color: var(--foreground);
		font-size: 0.85rem;
		font-weight: 500;
	}

	.essay:hover .essay__read {
		color: var(--primary);
	}
</style>
