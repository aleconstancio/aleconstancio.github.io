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
			<p class="magi__tagline">{copy.tagline}</p>
			<h2 class="display magi__title">{copy.label}</h2>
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
					<span class="magi__step-name mono">{item.name}</span>
					<span class="magi__step-role">{item.role}</span>
				</button>
			{/each}
		</div>

		<div class="magi__panel" role="tabpanel" aria-label={step.name}>
			<div class="magi__panel-head">
				<span class="magi__panel-role">{copy.cycle} {active + 1} / {copy.steps.length}</span>
				<div class="magi__nav">
					<button type="button" class="magi__arrow" onclick={() => cycle(-1)} aria-label="Previous">
						←
					</button>
					<button type="button" class="magi__arrow" onclick={() => cycle(1)} aria-label="Next">
						→
					</button>
				</div>
			</div>
			<h3 class="magi__skill mono">{step.name}</h3>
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

	<p class="magi__note">{copy.note}</p>
</div>

<style>
	.magi {
		display: flex;
		flex-direction: column;
		gap: 1.15rem;
	}

	.magi__head {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 1rem;
	}

	.magi__tagline {
		margin: 0;
		color: var(--primary);
		font-size: 0.82rem;
		font-weight: 500;
	}

	.magi__title {
		margin: 0.25rem 0 0;
		font-size: 2rem;
	}

	.magi__install {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		flex-wrap: wrap;
	}

	.magi__install code {
		padding: 0.55rem 0.75rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--foreground);
		font-family: var(--font-mono);
		font-size: 0.8rem;
	}

	.magi__desc {
		margin: 0;
		max-inline-size: 62ch;
		color: var(--muted-foreground);
		font-size: 0.98rem;
		line-height: 1.62;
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
		padding: 0.72rem 0.85rem;
		border: 1px solid transparent;
		border-radius: var(--radius-xs);
		background: transparent;
		color: var(--muted-foreground);
		text-align: start;
		cursor: pointer;
		transition:
			border-color var(--motion-snap) var(--ease-cybernetic),
			background-color var(--motion-snap) var(--ease-cybernetic),
			color var(--motion-snap) var(--ease-cybernetic);
	}

	.magi__step:hover {
		background: var(--surface-1);
		color: var(--foreground);
	}

	.magi__step--active {
		border-color: var(--border);
		border-inline-start: 2px solid var(--primary);
		background: var(--surface-1);
		color: var(--foreground);
	}

	.magi__step-name {
		font-size: 0.88rem;
		font-weight: 500;
	}

	.magi__step-role {
		font-size: 0.82rem;
	}

	.magi__panel {
		display: flex;
		flex-direction: column;
		padding: 1.4rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		background: var(--surface-1);
	}

	.magi__panel-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.magi__panel-role {
		color: var(--muted-foreground);
		font-size: 0.82rem;
	}

	.magi__nav {
		display: flex;
		gap: 0.3rem;
	}

	.magi__arrow {
		inline-size: 2rem;
		block-size: 2rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: var(--surface-2);
		color: var(--foreground);
		cursor: pointer;
	}

	.magi__arrow:hover {
		border-color: var(--primary);
	}

	.magi__skill {
		margin: 0.9rem 0 0;
		font-size: 1.35rem;
		font-weight: 500;
	}

	.magi__role {
		margin: 0.25rem 0 0;
		color: var(--primary);
		font-size: 0.88rem;
	}

	.magi__enforces {
		margin: 0.85rem 0 0;
		color: color-mix(in oklch, var(--foreground) 88%, var(--muted-foreground));
		font-size: 0.96rem;
		line-height: 1.62;
	}

	.magi__diagram {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem;
		margin-block-start: auto;
		padding-block-start: 1.1rem;
		margin-top: 1.4rem;
		border-block-start: 1px solid var(--rule);
	}

	.magi__node {
		padding: 0.2rem 0.5rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		color: var(--muted-foreground);
		font-size: 0.76rem;
	}

	.magi__node--active {
		border-color: var(--primary);
		color: var(--primary);
	}

	.magi__edge {
		color: var(--border-strong);
		font-size: 0.8rem;
	}

	.magi__edge--loop {
		margin-inline-start: 0.2rem;
		color: var(--primary);
	}

	.magi__note {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.86rem;
	}

	@media (min-width: 720px) {
		.magi__body {
			grid-template-columns: minmax(15rem, 0.72fr) minmax(0, 1.28fr);
		}
	}
</style>
