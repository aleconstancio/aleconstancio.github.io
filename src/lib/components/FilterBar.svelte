<script lang="ts" generics="T extends string">
	interface Props {
		options: readonly T[]
		labels: Record<T, string>
		value: T
		ariaLabel: string
		onChange: (next: T) => void
	}

	let { options, labels, value, ariaLabel, onChange }: Props = $props()
	let barEl = $state<HTMLDivElement | null>(null)
	let inkStyle = $state('')

	function syncInk(): void {
		if (!barEl) return
		const active = barEl.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
		if (!active) {
			inkStyle = 'opacity:0'
			return
		}
		inkStyle = `width:${active.offsetWidth}px;transform:translate(${active.offsetLeft}px, ${active.offsetTop + active.offsetHeight - 2}px);opacity:1`
	}

	$effect(() => {
		value
		queueMicrotask(syncInk)
	})
</script>

<svelte:window onresize={syncInk} />

<div bind:this={barEl} class="filter-bar" role="group" aria-label={ariaLabel}>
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
	<span class="filter-bar__ink" style={inkStyle} aria-hidden="true"></span>
</div>

<style>
	.filter-bar {
		position: relative;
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
		font-size: var(--t-sm);
		font-weight: 450;
		cursor: pointer;
		transition:
			border-color var(--motion-snap) var(--ease-technical),
			color var(--motion-snap) var(--ease-technical),
			background-color var(--motion-snap) var(--ease-technical);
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

	.filter-bar__ink {
		position: absolute;
		inset-block-start: 0;
		inset-inline-start: 0;
		block-size: 2px;
		background: var(--accent-blue);
		pointer-events: none;
		opacity: 0;
		transition:
			transform var(--motion-reveal) var(--ease-detent),
			width var(--motion-reveal) var(--ease-detent),
			opacity var(--motion-snap) var(--ease-technical);
	}
</style>
