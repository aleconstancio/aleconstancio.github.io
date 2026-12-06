<script lang="ts">
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy.modules.magi)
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
	<header class="magi__head">
		<div>
			<p class="mono magi__tagline">{copy.tagline}</p>
			<h3 class="magi__title">{copy.label}</h3>
		</div>
		<div class="magi__install">
			<code>{copy.install}</code>
			<button type="button" class="button-forge" onclick={copyInstall}>
				{copied ? forge.copy.actions.copied : forge.copy.actions.copy}
			</button>
		</div>
	</header>

	<p class="magi__desc">{copy.description}</p>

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
					<span class="mono magi__step-index">0{index + 1}</span>
					<span class="magi__step-name">{item.name}</span>
					<span class="magi__step-role">{item.role}</span>
				</button>
			{/each}
		</div>

		<div class="magi__panel" role="tabpanel" aria-label={step.name}>
			<div class="magi__panel-head">
				<span class="mono magi__panel-role">{copy.cycle} 0{active + 1} / 0{copy.steps.length}</span>
				<div class="magi__nav">
					<button type="button" class="magi__arrow" onclick={() => cycle(-1)} aria-label="Previous">
						←
					</button>
					<button type="button" class="magi__arrow" onclick={() => cycle(1)} aria-label="Next">
						→
					</button>
				</div>
			</div>
			<h4 class="magi__skill">{step.name}</h4>
			<p class="mono magi__role">{step.role}</p>
			<p class="magi__enforces">{step.enforces}</p>
			<div class="magi__diagram" aria-hidden="true">
				{#each copy.steps as item, index}
					<span class="magi__node" class:magi__node--active={index === active}>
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
		align-items: start;
		justify-content: space-between;
		gap: 1rem;
	}

	.magi__tagline {
		margin: 0;
		color: var(--primary);
		font-size: 0.62rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.magi__title {
		margin: 0.3rem 0 0;
		font-family: var(--font-display);
		font-size: 1.9rem;
		font-weight: 500;
		letter-spacing: -0.03em;
	}

	.magi__install {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		flex-wrap: wrap;
	}

	.magi__install code {
		padding: 0.5rem 0.6rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
		background: var(--surface-0);
		color: var(--accent);
		font-family: var(--font-mono);
		font-size: 0.68rem;
	}

	.magi__desc {
		margin: 0;
		max-inline-size: 58ch;
		color: var(--muted-foreground);
		font-size: 0.85rem;
		line-height: 1.6;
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
		display: grid;
		grid-template-columns: 1.6rem minmax(0, 1fr);
		grid-template-rows: auto auto;
		column-gap: 0.5rem;
		padding: 0.55rem 0.6rem;
		border: 1px solid transparent;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--muted-foreground);
		text-align: start;
		cursor: pointer;
	}

	.magi__step:hover {
		background: var(--surface-1);
	}

	.magi__step--active {
		border-color: var(--border-strong);
		background: var(--surface-1);
		color: var(--foreground);
	}

	.magi__step-index {
		grid-row: span 2;
		color: var(--border-strong);
		font-size: 0.65rem;
	}

	.magi__step--active .magi__step-index {
		color: var(--primary);
	}

	.magi__step-name {
		font-family: var(--font-mono);
		font-size: 0.78rem;
	}

	.magi__step-role {
		font-size: 0.68rem;
	}

	.magi__panel {
		padding: 1rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		background: var(--surface-0);
	}

	.magi__panel-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.magi__panel-role {
		color: var(--muted-foreground);
		font-size: 0.6rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.magi__nav {
		display: flex;
		gap: 0.25rem;
	}

	.magi__arrow {
		inline-size: 1.7rem;
		block-size: 1.7rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--foreground);
		cursor: pointer;
	}

	.magi__skill {
		margin: 0.8rem 0 0;
		font-family: var(--font-mono);
		font-size: 1.2rem;
	}

	.magi__role {
		margin: 0.1rem 0 0;
		color: var(--primary);
		font-size: 0.65rem;
	}

	.magi__enforces {
		margin: 0.7rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.83rem;
		line-height: 1.6;
	}

	.magi__diagram {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.3rem;
		margin-block-start: 1.1rem;
		padding-block-start: 0.9rem;
		border-block-start: 1px solid var(--rule);
	}

	.magi__node {
		padding: 0.18rem 0.4rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.6rem;
	}

	.magi__node--active {
		border-color: var(--primary);
		color: var(--primary);
	}

	.magi__edge {
		color: var(--border-strong);
		font-size: 0.7rem;
	}

	.magi__edge--loop {
		margin-inline-start: 0.2rem;
		color: var(--primary);
	}

	.magi__note {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.65rem;
		line-height: 1.6;
	}

	@media (min-width: 720px) {
		.magi__body {
			grid-template-columns: minmax(12rem, 0.72fr) minmax(0, 1.28fr);
		}
	}
</style>
