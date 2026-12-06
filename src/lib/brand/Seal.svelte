<script lang="ts">
	interface Props {
		size?: number
		class?: string
		title?: string
	}

	let { size = 32, class: className = '', title = 'Trigonal seal' }: Props = $props()
	const uid = $props.id()
	const blade = 'M18 13.5 L50 13.5 L46 22 L14 22 Z'
	const bevel = 'M21 16.5 L47 16.5 L45.2 19.4 L19.4 19.4 Z'
</script>

<svg
	class={className}
	width={size}
	height={size}
	viewBox="0 0 64 64"
	role="img"
	aria-label={title}
	xmlns="http://www.w3.org/2000/svg"
>
	<defs>
		<linearGradient id="{uid}-blade" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="var(--primary)" />
			<stop offset="1" stop-color="var(--accent)" />
		</linearGradient>
		<radialGradient id="{uid}-ember" cx="50%" cy="42%" r="65%">
			<stop offset="0" stop-color="oklch(0.92 0.12 75)" />
			<stop offset="0.45" stop-color="var(--primary)" />
			<stop offset="1" stop-color="oklch(0.62 0.19 42)" />
		</radialGradient>
	</defs>

	{#each [0, 120, 240] as rotation}
		<g transform="rotate({rotation} 32 32)">
			<path d={blade} fill="url(#{uid}-blade)" />
			<path d={bevel} fill="var(--background)" opacity="0.42" />
			<path d={blade} fill="none" stroke="var(--background)" stroke-width="0.75" opacity="0.5" />
		</g>
	{/each}

	<circle cx="32" cy="32" r="6.2" fill="var(--background)" opacity="0.9" />
	<circle cx="32" cy="32" r="4.4" fill="url(#{uid}-ember)" />
	<circle cx="32" cy="32" r="4.4" fill="none" stroke="oklch(0.98 0.02 80)" stroke-width="0.5" opacity="0.45" />
</svg>
