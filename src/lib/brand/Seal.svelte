<script lang="ts">
	interface Props {
		size?: number
		class?: string
		title?: string
		monochrome?: boolean
	}

	let { size = 24, class: className = '', title = 'Alexandre Constancio', monochrome = false }: Props = $props()
</script>

<!--
  Calibrated A-monogram on an exact 24x24 grid:
  Left leg (theory), right leg (data), open alidade crossbar (software/human pivot).
  No glow, no gradients, no false perspective; crisp at 16x16 and in monochrome PDF.
-->
<svg
	class={className}
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	role="img"
	aria-label={title}
	xmlns="http://www.w3.org/2000/svg"
>
	<path
		d="M12 3L4.5 20M12 3L19.5 20M3 20H8.5M15.5 20H21"
		stroke={monochrome ? 'currentColor' : 'var(--accent-blue)'}
		stroke-width="1.75"
		stroke-linecap="square"
		stroke-linejoin="miter"
	/>
	<path
		d="M7.5 14H10.5M13.5 14H16.5"
		stroke={monochrome ? 'currentColor' : 'var(--foreground)'}
		stroke-width="1.75"
		stroke-linecap="square"
	/>
	<rect
		x="10.75"
		y="12.75"
		width="2.5"
		height="2.5"
		fill={monochrome ? 'currentColor' : 'var(--primary)'}
	/>
</svg>
