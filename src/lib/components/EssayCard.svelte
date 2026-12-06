<script lang="ts">
	import type { EssayMeta } from '$lib/content/essays'
	import { forge } from '$lib/state.svelte'

	interface Props {
		essay: EssayMeta
		index?: number
	}

	let { essay, index = 0 }: Props = $props()
	const copy = $derived(forge.copy)
</script>

<a class="essay" href={`/writing/${essay.slug}`}>
	<div class="essay__meta">
		<span class="mono">{String(index + 1).padStart(2, '0')}</span>
		<time class="mono" datetime={essay.date}>{essay.date}</time>
		<span class="mono">{essay.minutes} {copy.writing.minRead}</span>
	</div>
	<h3 class="essay__title">{essay.title}</h3>
	<p class="essay__summary">{essay.summary}</p>
	<div class="essay__footer">
		<div class="essay__tags">
			{#each essay.tags.slice(0, 3) as tag}
				<span class="chip">{tag}</span>
			{/each}
		</div>
		<span class="essay__read">{copy.writing.read} <span aria-hidden="true">→</span></span>
	</div>
</a>

<style>
	.essay {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
		padding: 1.2rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		background: color-mix(in oklch, var(--surface-1) 62%, transparent);
		color: inherit;
		text-decoration: none;
		transition:
			border-color var(--motion-snap) var(--ease-cybernetic),
			background-color var(--motion-snap) var(--ease-cybernetic),
			transform var(--motion-deliberate) var(--ease-cybernetic);
	}

	.essay:hover {
		border-color: var(--border-strong);
		background: color-mix(in oklch, var(--surface-1) 84%, transparent);
		transform: translateY(-2px);
	}

	.essay__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		color: var(--muted-foreground);
		font-size: 0.64rem;
		letter-spacing: 0.05em;
	}

	.essay__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.2rem;
		font-weight: 500;
		letter-spacing: -0.02em;
		line-height: 1.2;
	}

	.essay__summary {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.82rem;
		line-height: 1.6;
	}

	.essay__footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
		margin-block-start: auto;
		padding-block-start: 0.4rem;
	}

	.essay__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}

	.essay__read {
		color: var(--primary);
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.05em;
		white-space: nowrap;
	}
</style>
