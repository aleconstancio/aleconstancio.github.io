<script lang="ts">
	import type { Snippet } from 'svelte'

	interface Props {
		title: string
		badge?: string
		badgeDot?: boolean
		badgeStatus?: string
		leading?: Snippet
		children: Snippet
		class?: string
	}

	let {
		title,
		badge,
		badgeDot = false,
		badgeStatus,
		leading,
		children,
		class: className = '',
	}: Props = $props()
</script>

<div class={`infobox ${className}`.trim()}>
	<div class="infobox__head">
		<div class="infobox__lead">
			{#if leading}
				{@render leading()}
			{/if}
			<span class="infobox__title">{title}</span>
		</div>
		{#if badge}
			<span class="infobox__badge" data-status={badgeStatus}>
				{#if badgeDot}
					<span class="infobox__dot" aria-hidden="true"></span>
				{/if}
				<span>{badge}</span>
			</span>
		{/if}
	</div>
	<div class="infobox__body">
		{@render children()}
	</div>
</div>

<style>
	.infobox__lead {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.infobox__badge[data-status='OPEN SOURCE'],
	.infobox__badge[data-status='PRODUCAO'] {
		color: var(--accent-blue);
	}

	.infobox__badge[data-status='CONSTRUCAO'] {
		color: var(--primary);
	}
</style>
