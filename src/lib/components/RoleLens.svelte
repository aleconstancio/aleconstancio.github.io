<script lang="ts">
	import { forge } from '$lib/state.svelte'
	import type { RoleId } from '$lib/content/site'

	interface Props {
		showLabel?: boolean
	}

	let { showLabel = true }: Props = $props()

	const roles: RoleId[] = ['forge', 'ai', 'data', 'lead']
	const copy = $derived(forge.copy)
</script>

<label class="lens">
	{#if showLabel}
		<span class="lens__label">{copy.actions.roleLens}</span>
	{/if}
	<span class="lens__control">
		<select
			class="lens__select"
			value={forge.role}
			onchange={(event) => forge.setRole((event.currentTarget as HTMLSelectElement).value as RoleId)}
			aria-label={copy.actions.roleLens}
		>
			{#each roles as role}
				<option value={role}>{copy.roles[role].label}</option>
			{/each}
		</select>
		<svg class="lens__chevron" viewBox="0 0 12 12" aria-hidden="true">
			<path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" stroke-width="1.2" />
		</svg>
	</span>
</label>

<style>
	.lens {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.lens__label {
		display: none;
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.lens__control {
		position: relative;
		display: inline-flex;
		align-items: center;
	}

	.lens__select {
		appearance: none;
		min-block-size: 2rem;
		padding: 0 1.75rem 0 0.7rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--surface-1) 86%, transparent);
		color: var(--foreground);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.02em;
		cursor: pointer;
		transition: border-color var(--motion-snap) var(--ease-cybernetic);
	}

	.lens__select:hover {
		border-color: var(--border-strong);
	}

	.lens__chevron {
		position: absolute;
		inset-inline-end: 0.55rem;
		inline-size: 0.7rem;
		block-size: 0.7rem;
		pointer-events: none;
		color: var(--muted-foreground);
	}

	@media (min-width: 1120px) {
		.lens__label {
			display: inline;
		}
	}
</style>
