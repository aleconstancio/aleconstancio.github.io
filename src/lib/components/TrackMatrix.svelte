<script lang="ts">
	import type { TrackSpec } from '$lib/content/site'
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy)
	const home = $derived(copy.home)
	const tracks = $derived(home.tracks)

	let activeId = $state<TrackSpec['id']>('software')
	const activeTrack = $derived(tracks.find((track) => track.id === activeId) ?? tracks[0])

	function onKeydown(event: KeyboardEvent, index: number): void {
		if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
		event.preventDefault()
		const next =
			event.key === 'ArrowRight'
				? (index + 1) % tracks.length
				: (index - 1 + tracks.length) % tracks.length
		activeId = tracks[next].id
	}
</script>

<section class="matrix" aria-label={home.matrixTitle} data-forge-matrix>
	<div class="matrix__head">
		<span class="matrix__title mono">{home.matrixTitle}</span>
		<div class="matrix__tabs" role="tablist" aria-label={home.matrixTitle}>
			{#each tracks as track, index}
				{@const selected = track.id === activeTrack.id}
				<button
					type="button"
					role="tab"
					id={`tab-${track.id}`}
					aria-selected={selected}
					aria-controls={`panel-${track.id}`}
					tabindex={selected ? 0 : -1}
					class="matrix__tab"
					class:matrix__tab--active={selected}
					onclick={() => (activeId = track.id)}
					onkeydown={(e) => onKeydown(e, index)}
				>
					{track.label}
				</button>
			{/each}
		</div>
	</div>

	<div
		class="matrix__panel"
		role="tabpanel"
		id={`panel-${activeTrack.id}`}
		aria-labelledby={`tab-${activeTrack.id}`}
	>
		<h2 class="matrix__role">{activeTrack.roleTitle}</h2>
		<p class="matrix__scope">{activeTrack.scope}</p>

		<div class="matrix__block">
			<span class="matrix__label mono">{home.matrixProofLabel}</span>
			<p class="matrix__proof">{activeTrack.proof}</p>
		</div>

		<div class="matrix__block">
			<span class="matrix__label mono">{home.matrixStackLabel}</span>
			<ul class="matrix__stack mono">
				{#each activeTrack.stack as item}
					<li>{item}</li>
				{/each}
			</ul>
		</div>

		<div class="matrix__footer">
			<div class="matrix__cvs">
				<a class="btn-primary matrix__btn" href={activeTrack.cvHref} download>
					{activeTrack.cvLabel} ↓
				</a>
				<a class="btn-secondary matrix__btn" href={activeTrack.altCvHref} download>
					{activeTrack.altCvLabel} ↓
				</a>
			</div>
			<a class="matrix__link" href={activeTrack.projectsHref}>
				{home.matrixProjectsLink} →
			</a>
		</div>
	</div>
</section>

<style>
	.matrix {
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface-1);
		overflow: hidden;
	}

	.matrix__head {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		padding: 0.9rem 1.15rem 0;
		border-block-end: 1px solid var(--rule);
		background: var(--background);
	}

	.matrix__title {
		color: var(--muted-foreground);
		font-size: 0.72rem;
		letter-spacing: 0.04em;
	}

	.matrix__tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
	}

	.matrix__tab {
		position: relative;
		padding: 0.55rem 0.8rem 0.65rem;
		border: 0;
		background: transparent;
		color: var(--muted-foreground);
		font-size: 0.85rem;
		font-weight: 500;
		cursor: pointer;
		transition: color var(--motion-snap) var(--ease-technical);
	}

	.matrix__tab:hover {
		color: var(--foreground);
	}

	.matrix__tab--active {
		color: var(--primary);
		font-weight: 600;
	}

	.matrix__tab--active::after {
		content: '';
		position: absolute;
		inset-inline: 0.4rem;
		inset-block-end: 0;
		block-size: 2px;
		background: var(--primary);
	}

	.matrix__panel {
		display: grid;
		gap: 1rem;
		padding: 1.25rem 1.15rem;
	}

	.matrix__role {
		margin: 0;
		font-size: 1.125rem;
		font-weight: 600;
		letter-spacing: -0.015em;
		color: var(--foreground);
	}

	.matrix__scope {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.92rem;
		line-height: 1.55;
	}

	.matrix__block {
		display: grid;
		gap: 0.35rem;
		padding-block-start: 0.85rem;
		border-block-start: 1px solid var(--rule);
	}

	.matrix__label {
		color: var(--accent-blue);
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.matrix__proof {
		margin: 0;
		color: var(--foreground);
		font-size: 0.88rem;
		line-height: 1.5;
	}

	.matrix__stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.matrix__stack li {
		padding: 0.18rem 0.48rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: var(--foreground);
		font-size: 0.74rem;
	}

	.matrix__footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-block-start: 0.85rem;
		border-block-start: 1px solid var(--rule);
	}

	.matrix__cvs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.matrix__btn {
		min-block-size: 2.15rem;
		padding-inline: 0.75rem;
		font-size: 0.8rem;
	}

	.matrix__link {
		color: var(--accent-blue);
		font-size: 0.84rem;
		font-weight: 500;
		text-decoration: none;
	}

	.matrix__link:hover {
		text-decoration: underline;
	}
</style>
