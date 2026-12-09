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
  5A.1 — Asymmetric caliper-A on a 24x24 grid:
  Structural legs in primary ink, measuring arc in cobalt blue, circular pivot pin in signal orange.
  Crisp at 16x16 and in monochrome PDF export.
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
		d="M10.7 6.7L4.8 19.8"
		stroke={monochrome ? 'currentColor' : 'var(--foreground)'}
		stroke-width="2.2"
		stroke-linecap="square"
	/>
	<path
		d="M13.3 6.7L18.6 17.2"
		stroke={monochrome ? 'currentColor' : 'var(--foreground)'}
		stroke-width="2.2"
		stroke-linecap="square"
	/>
	<path
		d="M7.3 15A7.6 7.6 0 0 0 16.9 14"
		stroke={monochrome ? 'currentColor' : 'var(--accent-blue)'}
		stroke-width="1.9"
		stroke-linecap="square"
	/>
	<circle
		cx="12"
		cy="4.7"
		r="2.1"
		fill={monochrome ? 'currentColor' : 'var(--primary)'}
	/>
</svg>
