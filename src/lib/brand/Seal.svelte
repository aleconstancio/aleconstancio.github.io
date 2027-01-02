<script lang="ts">
	interface Props {
		size?: number
		class?: string
		title?: string
		monochrome?: boolean
		framed?: boolean
		interactive?: boolean
	}

	let {
		size = 24,
		class: className = '',
		title = 'Alexandre Constancio',
		monochrome = false,
		framed = false,
		interactive = false,
	}: Props = $props()

	const uid = $props.id()
	const maskId = $derived(`seal-mask-${uid}`)
	const clipId = $derived(`seal-clip-${uid}`)
	const gradId = $derived(`seal-plate-${uid}`)
</script>

<!--
  T2 + V2/V4 — Flat-cut caliper-A with concentric cobalt arc & signal-orange pivot pin,
  optionally framed inside the V4 optical lens ring and V2 lower Vernier scale.
  Articulation pivots strictly around (12, 4.9) via GPU compositor transforms.
-->
<svg
	class={['portfolio-seal', framed && 'portfolio-seal--framed', interactive && 'portfolio-seal--interactive', className]
		.filter(Boolean)
		.join(' ')}
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	role="img"
	aria-label={title}
	xmlns="http://www.w3.org/2000/svg"
>
	<defs>
		{#if framed}
			<radialGradient id={gradId} cx="50%" cy="46%" r="54%">
				<stop offset="0%" stop-color="var(--surface-2)" stop-opacity="0.72" />
				<stop offset="100%" stop-color="var(--background)" stop-opacity="0.96" />
			</radialGradient>
		{/if}
		<mask id={maskId}>
			<rect width="24" height="24" fill="#fff" />
			<path
				d="M5.14 12.98A10.6 10.6 0 0 0 18.86 12.98"
				stroke="#000"
				stroke-width="3.05"
				stroke-linecap="butt"
			/>
		</mask>
		<clipPath id={clipId}>
			<path d="M8.85 6.8L2.75 20H21.25L15.15 6.8Z" />
		</clipPath>
	</defs>

	{#if framed}
		<g class="portfolio-seal__frame">
			<circle
				cx="12"
				cy="12"
				r="11.15"
				fill={`url(#${gradId})`}
				stroke={monochrome ? 'currentColor' : 'var(--border-strong)'}
				stroke-width="0.65"
			/>
			<circle
				cx="12"
				cy="12"
				r="10.05"
				stroke={monochrome ? 'currentColor' : 'var(--border)'}
				stroke-width="0.35"
				opacity="0.75"
			/>
			<path
				class="portfolio-seal__vernier"
				d="M5.65 18.65A9.1 9.1 0 0 0 18.35 18.65"
				stroke={monochrome ? 'currentColor' : 'var(--accent-blue)'}
				stroke-width="0.6"
				stroke-linecap="butt"
				opacity="0.82"
			/>
			<g class="portfolio-seal__ticks" stroke={monochrome ? 'currentColor' : 'var(--accent-blue)'} stroke-width="0.45" opacity="0.78">
				<line x1="7.15" y1="20.1" x2="6.6" y2="21.0" />
				<line x1="9.6" y1="21.1" x2="9.35" y2="22.1" />
				<line x1="14.4" y1="21.1" x2="14.65" y2="22.1" />
				<line x1="16.85" y1="20.1" x2="17.4" y2="21.0" />
			</g>
			<circle
				cx="12"
				cy="22.05"
				r="0.58"
				fill={monochrome ? 'currentColor' : 'var(--primary)'}
			/>
		</g>
	{/if}

	<g transform={framed ? 'translate(12 11.7) scale(0.68) translate(-12 -11.4)' : undefined}>
		<g mask={`url(#${maskId})`}>
			<path
				class="portfolio-seal__jaw portfolio-seal__jaw--left"
				d="M9.8 6.8L3.7 20H6.3L11.7 7.9Z"
				fill={monochrome ? 'currentColor' : 'var(--foreground)'}
			/>
			<path
				class="portfolio-seal__jaw portfolio-seal__jaw--right"
				d="M14.2 6.8L20.3 20H17.7L12.3 7.9Z"
				fill={monochrome ? 'currentColor' : 'var(--foreground)'}
			/>
		</g>
		<path
			class="portfolio-seal__arc"
			d="M5.14 12.98A10.6 10.6 0 0 0 18.86 12.98"
			stroke={monochrome ? 'currentColor' : 'var(--accent-blue)'}
			stroke-width="1.9"
			stroke-linecap="butt"
			clip-path={`url(#${clipId})`}
		/>
		<circle
			class="portfolio-seal__pin"
			cx="12"
			cy="4.9"
			r="2.1"
			fill={monochrome ? 'currentColor' : 'var(--primary)'}
		/>
	</g>
</svg>

<style>
	.portfolio-seal {
		display: block;
		flex-shrink: 0;
		overflow: visible;
	}

	.portfolio-seal__jaw,
	.portfolio-seal__arc,
	.portfolio-seal__pin,
	.portfolio-seal__ticks {
		transform-box: view-box;
	}

	.portfolio-seal__jaw {
		transform-origin: 12px 4.9px;
	}

	.portfolio-seal__arc {
		transform-origin: 12px 4.9px;
	}

	.portfolio-seal__pin {
		transform-origin: 12px 4.9px;
	}

	.portfolio-seal__ticks {
		transform-origin: 12px 12px;
	}

	@media (prefers-reduced-motion: no-preference) {
		.portfolio-seal__jaw,
		.portfolio-seal__arc,
		.portfolio-seal__pin,
		.portfolio-seal__ticks {
			transition:
				transform var(--motion-reveal) var(--ease-technical),
				opacity var(--motion-reveal) var(--ease-technical);
		}

		.portfolio-seal--interactive:hover .portfolio-seal__jaw--left,
		:global(.brand:hover) .portfolio-seal--interactive .portfolio-seal__jaw--left,
		:global(.brand:focus-visible) .portfolio-seal--interactive .portfolio-seal__jaw--left,
		:global(.infobox__head:hover) .portfolio-seal--interactive .portfolio-seal__jaw--left {
			transform: rotate(3.6deg);
		}

		.portfolio-seal--interactive:hover .portfolio-seal__jaw--right,
		:global(.brand:hover) .portfolio-seal--interactive .portfolio-seal__jaw--right,
		:global(.brand:focus-visible) .portfolio-seal--interactive .portfolio-seal__jaw--right,
		:global(.infobox__head:hover) .portfolio-seal--interactive .portfolio-seal__jaw--right {
			transform: rotate(-3.6deg);
		}

		.portfolio-seal--interactive:hover .portfolio-seal__arc,
		:global(.brand:hover) .portfolio-seal--interactive .portfolio-seal__arc,
		:global(.brand:focus-visible) .portfolio-seal--interactive .portfolio-seal__arc,
		:global(.infobox__head:hover) .portfolio-seal--interactive .portfolio-seal__arc {
			transform: scale(1.03);
		}

		.portfolio-seal--interactive:hover .portfolio-seal__pin,
		:global(.brand:hover) .portfolio-seal--interactive .portfolio-seal__pin,
		:global(.brand:focus-visible) .portfolio-seal--interactive .portfolio-seal__pin,
		:global(.infobox__head:hover) .portfolio-seal--interactive .portfolio-seal__pin {
			transform: scale(1.08);
		}

		.portfolio-seal--interactive:hover .portfolio-seal__ticks,
		:global(.brand:hover) .portfolio-seal--interactive .portfolio-seal__ticks,
		:global(.brand:focus-visible) .portfolio-seal--interactive .portfolio-seal__ticks,
		:global(.infobox__head:hover) .portfolio-seal--interactive .portfolio-seal__ticks {
			transform: rotate(6deg);
		}
	}
</style>
