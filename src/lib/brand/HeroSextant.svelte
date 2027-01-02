<script lang="ts">
	interface Props {
		aim?: number
		class?: string
	}

	let { aim = 0, class: className = '' }: Props = $props()

	const uid = $props.id()
	const gapId = $derived(`hero-seal-gap-${uid}`)
	const clipId = $derived(`hero-seal-clip-${uid}`)
	const plateId = $derived(`hero-seal-plate-${uid}`)

	// Exact Euclidean geometry locked to Seal.svelte pivot (12, 4.9) & ±24.8deg slope
	const CX = 198
	const CY = 46
	const SCALE = 3.55
	const R_CLEAR = 20.0 * SCALE
	const R_ARC1 = 22.0 * SCALE
	const R_ARC2 = 27.5 * SCALE
	const R_VERNIER = 33.0 * SCALE
	const R_OUTER = 46.5 * SCALE
	const TX = +(CX - 12 * SCALE).toFixed(2)
	const TY = +(CY - 4.9 * SCALE).toFixed(2)

	const deg = (d: number) => (d * Math.PI) / 180
	const pt = (r: number, a: number): [number, number] => [
		+(CX + r * Math.sin(deg(a))).toFixed(2),
		+(CY + r * Math.cos(deg(a))).toFixed(2),
	]
	const arcPath = (r: number, halfDeg: number): string => {
		const [x1, y1] = pt(r, -halfDeg)
		const [x2, y2] = pt(r, halfDeg)
		return `M${x1} ${y1} A${r} ${r} 0 0 0 ${x2} ${y2}`
	}

	const rays = [
		{ a: 12.4, opacity: 0.48, width: 1.05 },
		{ a: 24.8, opacity: 0.82, width: 1.3 },
		{ a: 37.2, opacity: 0.58, width: 1.05 },
		{ a: 49.6, opacity: 0.4, width: 1.0 },
	].flatMap((cfg) =>
		[-1, 1].map((sgn) => {
			const [x1, y1] = pt(R_CLEAR, sgn * cfg.a)
			const [x2, y2] = pt(R_OUTER, sgn * cfg.a)
			return { x1, y1, x2, y2, opacity: cfg.opacity, width: cfg.width }
		}),
	)

	const ticks = [6.2, 18.6, 31.0, 43.4].flatMap((ta) =>
		[-1, 1].map((sgn) => {
			const [x1, y1] = pt(R_VERNIER - 4.8, sgn * ta)
			const [x2, y2] = pt(R_VERNIER + 4.8, sgn * ta)
			return { x1, y1, x2, y2 }
		}),
	)

	const [pipX, pipY] = pt(R_VERNIER, 0)
	const haloCy = +(CY + 6.5 * SCALE).toFixed(2)
	const haloR = +(12.6 * SCALE).toFixed(2)
</script>

<svg
	class={['hero-sextant', className].filter(Boolean).join(' ')}
	style={`--aim:${aim.toFixed(3)};--cx:${CX}px;--cy:${CY}px;`}
	viewBox="0 0 380 226"
	fill="none"
	aria-hidden="true"
	xmlns="http://www.w3.org/2000/svg"
>
	<defs>
		<radialGradient id={plateId} cx="50%" cy="46%" r="54%">
			<stop offset="0%" stop-color="var(--surface-2)" stop-opacity="0.58" />
			<stop offset="100%" stop-color="var(--background)" stop-opacity="0" />
		</radialGradient>
		<mask id={gapId}>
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

	<!-- Subtle V4 chamber backing behind seal -->
	<circle cx={CX} cy={haloCy} r={haloR} fill={`url(#${plateId})`} stroke="var(--border)" stroke-width="1" />

	<!-- Horizontal pivot datum lines strictly outside the seal halo -->
	<line
		x1={CX - 38 * SCALE}
		y1={CY}
		x2={CX - 12.5 * SCALE}
		y2={CY}
		stroke="var(--border-strong)"
		stroke-width="1"
		stroke-dasharray="2.5 4.5"
		opacity="0.55"
	/>
	<line
		x1={CX + 12.5 * SCALE}
		y1={CY}
		x2="376"
		y2={CY}
		stroke="var(--border-strong)"
		stroke-width="1"
		stroke-dasharray="2.5 4.5"
		opacity="0.55"
	/>

	<!-- Vertical axis outside seal bounds -->
	<line x1={CX} y1="0" x2={CX} y2={CY - 6.5 * SCALE} stroke="var(--border)" stroke-width="1" opacity="0.7" />
	<line x1={CX} y1={CY + 18.2 * SCALE} x2={CX} y2="226" stroke="var(--border-strong)" stroke-width="1" opacity="0.6" />

	<!-- Harmonic fan rays -->
	<g class="sextant__rays">
		{#each rays as ray}
			<line
				x1={ray.x1}
				y1={ray.y1}
				x2={ray.x2}
				y2={ray.y2}
				stroke="var(--border-strong)"
				stroke-width={ray.width}
				opacity={ray.opacity}
			/>
		{/each}
	</g>

	<!-- Concentric cobalt harmonic arcs (pathLength=100 for finite calibration settle) -->
	<path
		class="sextant__arc sextant__arc--1"
		d={arcPath(R_ARC1, 37.2)}
		pathLength="100"
		stroke="var(--accent-blue)"
		stroke-width="2.1"
		stroke-linecap="butt"
	/>
	<path
		class="sextant__arc sextant__arc--2"
		d={arcPath(R_ARC2, 37.2)}
		pathLength="100"
		stroke="var(--accent-blue)"
		stroke-width="1.55"
		stroke-linecap="butt"
		opacity="0.82"
	/>
	<path
		class="sextant__vernier-rail"
		d={arcPath(R_VERNIER, 49.6)}
		pathLength="100"
		stroke="var(--border-strong)"
		stroke-width="1.3"
		stroke-linecap="butt"
		opacity="0.95"
	/>

	<!-- Interactive Vernier sighting ring (rotates cleanly around pivot CX, CY on pointer aim) -->
	<g class="sextant__aim">
		<g stroke="var(--accent-blue)" stroke-width="1.5" opacity="0.95">
			{#each ticks as t}
				<line x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
			{/each}
		</g>
		<circle cx={pipX} cy={pipY} r="5.2" fill="var(--surface-1)" />
		<circle class="sextant__pip" cx={pipX} cy={pipY} r="2.75" fill="var(--primary)" />
	</g>

	<!-- Unified Seal (Caliper-A) locked to exact pivot -->
	<g transform={`translate(${TX}, ${TY}) scale(${SCALE})`}>
		<g mask={`url(#${gapId})`}>
			<path class="sextant__jaw sextant__jaw--left" d="M9.8 6.8L3.7 20H6.3L11.7 7.9Z" fill="var(--foreground)" />
			<path class="sextant__jaw sextant__jaw--right" d="M14.2 6.8L20.3 20H17.7L12.3 7.9Z" fill="var(--foreground)" />
		</g>
		<path
			class="sextant__seal-arc"
			d="M5.14 12.98A10.6 10.6 0 0 0 18.86 12.98"
			stroke="var(--accent-blue)"
			stroke-width="1.9"
			stroke-linecap="butt"
			clip-path={`url(#${clipId})`}
		/>
		<circle class="sextant__seal-pin" cx="12" cy="4.9" r="2.1" fill="var(--primary)" />
	</g>
</svg>

<style>
	.hero-sextant {
		display: block;
		width: 100%;
		height: 100%;
	}

	.sextant__aim {
		transform-origin: var(--cx) var(--cy);
	}

	.sextant__jaw {
		transform-box: view-box;
		transform-origin: 12px 4.9px;
	}

	.sextant__seal-pin {
		transform-box: view-box;
		transform-origin: 12px 4.9px;
	}

	@media (prefers-reduced-motion: no-preference) {
		.sextant__rays {
			animation: sextant-rays-in 480ms var(--ease-technical) both;
		}

		.sextant__arc--1 {
			stroke-dasharray: 100;
			stroke-dashoffset: 0;
			animation: sextant-arc-draw 680ms var(--ease-technical) 80ms backwards;
		}

		.sextant__arc--2 {
			stroke-dasharray: 100;
			stroke-dashoffset: 0;
			animation: sextant-arc-draw 740ms var(--ease-technical) 160ms backwards;
		}

		.sextant__vernier-rail {
			stroke-dasharray: 100;
			stroke-dashoffset: 0;
			animation: sextant-arc-draw 820ms var(--ease-technical) 200ms backwards;
		}

		.sextant__aim {
			transform: rotate(calc(var(--aim, 0) * 5.5deg));
			transition: transform 280ms var(--ease-technical);
			animation: sextant-settle-in 620ms var(--ease-technical) 240ms backwards;
		}

		.sextant__jaw--left {
			transform: rotate(calc(var(--aim, 0) * 2.2deg));
			transition: transform 240ms var(--ease-technical);
			animation: jaw-left-calibrate 640ms var(--ease-technical) backwards;
		}

		.sextant__jaw--right {
			transform: rotate(calc(var(--aim, 0) * -2.2deg));
			transition: transform 240ms var(--ease-technical);
			animation: jaw-right-calibrate 640ms var(--ease-technical) backwards;
		}

		.sextant__seal-pin {
			animation: pin-lock 520ms var(--ease-technical) 120ms backwards;
		}
	}

	@keyframes sextant-rays-in {
		from {
			opacity: 0.72;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes sextant-arc-draw {
		from {
			stroke-dashoffset: 28;
			opacity: 0.78;
		}
		to {
			stroke-dashoffset: 0;
		}
	}

	@keyframes sextant-settle-in {
		from {
			opacity: 0.85;
			transform: rotate(-4deg);
		}
		to {
			opacity: 1;
			transform: rotate(calc(var(--aim, 0) * 5.5deg));
		}
	}

	@keyframes jaw-left-calibrate {
		from {
			transform: rotate(3.2deg);
		}
		to {
			transform: rotate(calc(var(--aim, 0) * 2.2deg));
		}
	}

	@keyframes jaw-right-calibrate {
		from {
			transform: rotate(-3.2deg);
		}
		to {
			transform: rotate(calc(var(--aim, 0) * -2.2deg));
		}
	}

	@keyframes pin-lock {
		from {
			transform: scale(0.88);
			opacity: 0.85;
		}
		to {
			transform: scale(1);
			opacity: 1;
		}
	}
</style>
