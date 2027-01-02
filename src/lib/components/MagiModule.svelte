<script lang="ts">
	import { portfolio } from '$lib/state.svelte'

	const copy = $derived(portfolio.copy.projects.magi)
	let active = $state(0)
	let copied = $state(false)

	const step = $derived(copy.steps[active]!)

	function cycle(delta: number): void {
		active = (active + delta + copy.steps.length) % copy.steps.length
	}

	async function copyInstall(): Promise<void> {
		try {
			await navigator.clipboard.writeText(copy.install)
			copied = true
			setTimeout(() => (copied = false), 1600)
		} catch {
			copied = false
		}
	}
</script>

<div class="magi">
	<div class="magi__head">
		<span class="magi__label mono">{copy.label}</span>
		<div class="magi__install">
			<code>{copy.install}</code>
			<button type="button" class="btn-secondary" onclick={copyInstall}>
				{copied ? portfolio.copy.actions.copied : portfolio.copy.actions.copy}
			</button>
		</div>
	</div>

	<div class="magi__body">
		<div class="magi__cycle" role="tablist" aria-label={copy.label}>
			{#each copy.steps as item, index}
				<button
					type="button"
					role="tab"
					aria-selected={index === active}
					class="magi__step"
					class:magi__step--active={index === active}
					onclick={() => (active = index)}
				>
					<span class="magi__step-name mono">{item.name}</span>
					<span class="magi__step-role">{item.role}</span>
				</button>
			{/each}
		</div>

		<div class="magi__panel" role="tabpanel" aria-label={step.name}>
			<div class="magi__panel-head">
				<span class="magi__panel-role mono">{copy.cycle} {active + 1} / {copy.steps.length}</span>
				<div class="magi__nav">
					<button type="button" class="magi__arrow" onclick={() => cycle(-1)} aria-label="Previous">
						←
					</button>
					<button type="button" class="magi__arrow" onclick={() => cycle(1)} aria-label="Next">
						→
					</button>
				</div>
			</div>
			<h4 class="magi__skill mono">{step.name}</h4>
			<p class="magi__role">{step.role}</p>
			<p class="magi__enforces">{step.enforces}</p>
			<div class="magi__diagram" aria-hidden="true">
				{#each copy.steps as item, index}
					<span class="magi__node mono" class:magi__node--active={index === active}>
						{item.name}
					</span>
					{#if index < copy.steps.length - 1}
						<span class="magi__edge">→</span>
					{/if}
				{/each}
				<span class="magi__edge magi__edge--loop">↺</span>
			</div>
		</div>
	</div>

	<p class="magi__note mono">{copy.note}</p>
</div>

<style>
	.magi {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.magi__head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
	}

	.magi__label {
		color: var(--accent-blue);
		font-size: 0.78rem;
		font-weight: 600;
	}

	.magi__install {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		flex-wrap: wrap;
	}

	.magi__install code {
		padding: 0.45rem 0.65rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: var(--foreground);
		font-family: var(--font-mono);
		font-size: 0.78rem;
	}

	.magi__body {
		display: grid;
		gap: 1rem;
	}

	.magi__cycle {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.magi__step {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.65rem 0.8rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: var(--muted-foreground);
		text-align: start;
		cursor: pointer;
	}

	.magi__step:hover {
		border-color: var(--accent-blue);
		color: var(--foreground);
	}

	.magi__step--active {
		border-color: var(--accent-blue);
		border-inline-start: 3px solid var(--primary);
		color: var(--foreground);
	}

	.magi__step-name {
		font-size: 0.84rem;
		font-weight: 600;
	}

	.magi__step-role {
		font-size: 0.8rem;
	}

	.magi__panel {
		display: flex;
		flex-direction: column;
		padding: 1.2rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--background);
	}

	.magi__panel-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.magi__panel-role {
		color: var(--muted-foreground);
		font-size: 0.76rem;
	}

	.magi__nav {
		display: flex;
		gap: 0.3rem;
	}

	.magi__arrow {
		inline-size: 1.9rem;
		block-size: 1.9rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--foreground);
		cursor: pointer;
	}

	.magi__arrow:hover {
		border-color: var(--accent-blue);
	}

	.magi__skill {
		margin: 0.85rem 0 0;
		font-size: 1.25rem;
		font-weight: 600;
	}

	.magi__role {
		margin: 0.2rem 0 0;
		color: var(--accent-blue);
		font-size: 0.86rem;
		font-weight: 500;
	}

	.magi__enforces {
		margin: 0.75rem 0 0;
		color: var(--foreground);
		font-size: 0.94rem;
		line-height: 1.58;
	}

	.magi__diagram {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem;
		margin-block-start: auto;
		padding-block-start: 1rem;
		margin-top: 1.25rem;
		border-block-start: 1px solid var(--rule);
	}

	.magi__node {
		padding: 0.2rem 0.5rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		color: var(--muted-foreground);
		font-size: 0.74rem;
	}

	.magi__node--active {
		border-color: var(--primary);
		color: var(--primary);
		font-weight: 600;
	}

	.magi__edge {
		color: var(--muted-foreground);
		font-size: 0.78rem;
	}

	.magi__edge--loop {
		color: var(--primary);
	}

	.magi__note {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.76rem;
	}

	@media (min-width: 720px) {
		.magi__body {
			grid-template-columns: minmax(14rem, 0.72fr) minmax(0, 1.28fr);
		}
	}
</style>
