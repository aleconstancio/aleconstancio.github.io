<script lang="ts" generics="T extends string">
	interface Props {
		options: readonly T[]
		labels: Record<T, string>
		value: T
		ariaLabel: string
		onChange: (next: T) => void
	}

	let { options, labels, value, ariaLabel, onChange }: Props = $props()
</script>

<div class="filter-bar" role="group" aria-label={ariaLabel}>
	{#each options as option}
		<button
			type="button"
			class="filter-btn"
			class:filter-btn--active={value === option}
			aria-pressed={value === option}
			onclick={() => onChange(option)}
		>
			{labels[option]}
		</button>
	{/each}
</div>

<style>
	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.filter-btn {
		padding: 0.28rem 0.68rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: transparent;
		color: var(--muted-foreground);
		font-size: 0.8rem;
		font-weight: 450;
		cursor: pointer;
		transition:
			border-color var(--motion-snap),
			color var(--motion-snap),
			background-color var(--motion-snap);
	}

	.filter-btn:hover {
		border-color: var(--accent-blue);
		color: var(--foreground);
	}

	.filter-btn--active {
		border-color: var(--ink-btn);
		background: var(--ink-btn);
		color: var(--ink-btn-foreground);
	}
</style>
