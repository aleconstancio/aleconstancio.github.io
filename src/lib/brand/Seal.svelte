<script lang="ts">
	interface Props {
		size?: number
		class?: string
		title?: string
		monochrome?: boolean
	}

	let { size = 24, class: className = '', title = 'Alexandre Constancio', monochrome = false }: Props = $props()

	const uid = $props.id()
	const maskId = $derived(`seal-mask-${uid}`)
	const clipId = $derived(`seal-clip-${uid}`)
</script>

<!--
  T2 — Flat-cut caliper-A with +0.95px slope-parallel rail overhang on a 24x24 grid:
  Drafted polygon legs locked to y=20, concentric cobalt arc clipped strictly parallel
  to the outer leg edges, transparent SVG mask hairline gap, circular signal-orange pivot pin.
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
	<defs>
		<mask id={maskId}>
			<rect width="24" height="24" fill="#fff" />
			<path d="M5.14 12.98A10.6 10.6 0 0 0 18.86 12.98" stroke="#000" stroke-width="3.05" stroke-linecap="butt" />
		</mask>
		<clipPath id={clipId}>
			<path d="M8.85 6.8L2.75 20H21.25L15.15 6.8Z" />
		</clipPath>
	</defs>
	<g mask={`url(#${maskId})`}>
		<path d="M9.8 6.8L3.7 20H6.3L11.7 7.9Z" fill={monochrome ? 'currentColor' : 'var(--foreground)'} />
		<path d="M14.2 6.8L20.3 20H17.7L12.3 7.9Z" fill={monochrome ? 'currentColor' : 'var(--foreground)'} />
	</g>
	<path
		d="M5.14 12.98A10.6 10.6 0 0 0 18.86 12.98"
		stroke={monochrome ? 'currentColor' : 'var(--accent-blue)'}
		stroke-width="1.9"
		stroke-linecap="butt"
		clip-path={`url(#${clipId})`}
	/>
	<circle
		cx="12"
		cy="4.9"
		r="2.1"
		fill={monochrome ? 'currentColor' : 'var(--primary)'}
	/>
</svg>
