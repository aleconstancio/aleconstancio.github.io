<script lang="ts">
	import { forge } from '$lib/state.svelte'
	import { onMount } from 'svelte'

	let rootEl = $state<HTMLDivElement | null>(null)
	let canvasHost = $state<HTMLDivElement | null>(null)
	let useSvgFallback = $state(false)
	let reduced = $state(false)

	let sliceCoord = $state('+0.18')
	let zPeak = $state('1.42')
	let gradDeg = $state('+19°')

	const GRID = 44
	const LEVELS = 14
	const BOUND = 1.0

	const palette = $derived(
		forge.theme === 'dark'
			? { blue: 0x3b82f6, orange: 0xff5c1a, grid: 0x1e2d4a, ink: 0x64748b }
			: { blue: 0x1546a0, orange: 0xe8540d, grid: 0xd6d3c9, ink: 0x64748b },
	)

	let matRefs: {
		blue?: import('three').LineBasicMaterial
		orange?: import('three').LineBasicMaterial
		plane?: import('three').MeshBasicMaterial
		grid?: import('three').LineBasicMaterial
	} = {}

	$effect(() => {
		const p = palette
		matRefs.blue?.color.setHex(p.blue)
		matRefs.orange?.color.setHex(p.orange)
		matRefs.plane?.color.setHex(p.orange)
		matRefs.grid?.color.setHex(p.grid)
	})

	function surfaceHeight(x: number, y: number, phase: number): number {
		const r1 = (x - 0.12) * (x - 0.12) + (y + 0.08) * (y + 0.08)
		const r2 = (x + 0.48) * (x + 0.48) + (y - 0.36) * (y - 0.36)
		const peak = 0.78 * Math.exp(-r1 * 2.75)
		const saddle = 0.24 * Math.exp(-r2 * 4.2)
		const wave = 0.055 * Math.sin(x * 3.1 + phase * 0.7) * Math.cos(y * 2.6 - phase * 0.45)
		return peak + saddle + wave
	}

	function isoProject(x: number, y: number, z: number): [number, number, number] {
		const cosA = 0.8660254
		const sinA = 0.5
		const px = (x - y) * cosA
		const py = (x + y) * sinA * 0.52 + z * 0.92 - 0.14
		return [px, py, 0]
	}

	onMount(() => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)')
		reduced = media.matches
		if (reduced) {
			useSvgFallback = true
			return
		}

		let disposed = false
		let visible = true
		let frame = 0
		let cleanup: (() => void) | undefined

		const observer = new IntersectionObserver(
			(entries) => {
				visible = entries[0]?.isIntersecting ?? true
			},
			{ threshold: 0.05 },
		)
		if (rootEl) observer.observe(rootEl)

		void (async () => {
			try {
				const {
					BufferAttribute,
					BufferGeometry,
					DoubleSide,
					DynamicDrawUsage,
					Line,
					LineBasicMaterial,
					LineSegments,
					Mesh,
					MeshBasicMaterial,
					OrthographicCamera,
					Scene,
					WebGLRenderer,
				} = await import('three')

				if (disposed || !canvasHost) return

				const renderer = new WebGLRenderer({
					alpha: true,
					antialias: true,
					powerPreference: 'low-power',
				})
				renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
				renderer.setClearColor(0x000000, 0)
				canvasHost.appendChild(renderer.domElement)
				renderer.domElement.setAttribute('aria-hidden', 'true')

				const scene = new Scene()
				const camera = new OrthographicCamera(-1.82, 1.82, 1.52, -1.52, 0.1, 10)
				camera.position.set(0, 0, 4)

				const blueMat = new LineBasicMaterial({ color: palette.blue, transparent: true, opacity: 0.82 })
				const orangeMat = new LineBasicMaterial({ color: palette.orange, transparent: true, opacity: 0.98 })
				const planeMat = new MeshBasicMaterial({
					color: palette.orange,
					transparent: true,
					opacity: 0.13,
					side: DoubleSide,
					depthWrite: false,
				})
				const gridMat = new LineBasicMaterial({ color: palette.grid, transparent: true, opacity: 0.72 })
				matRefs = { blue: blueMat, orange: orangeMat, plane: planeMat, grid: gridMat }

				// Static base grid
				const gridPts: number[] = []
				const gridSteps = 8
				for (let i = 0; i <= gridSteps; i += 1) {
					const t = -BOUND + (2 * BOUND * i) / gridSteps
					const [ax, ay, az] = isoProject(t, -BOUND, 0)
					const [bx, by, bz] = isoProject(t, BOUND, 0)
					gridPts.push(ax, ay, az, bx, by, bz)
					const [cx, cy, cz] = isoProject(-BOUND, t, 0)
					const [dx, dy, dz] = isoProject(BOUND, t, 0)
					gridPts.push(cx, cy, cz, dx, dy, dz)
				}
				const gridGeo = new BufferGeometry()
				gridGeo.setAttribute('position', new BufferAttribute(new Float32Array(gridPts), 3))
				scene.add(new LineSegments(gridGeo, gridMat))

				// Dynamic marching-squares contour isolines
				const maxIsoFloats = 16000 * 3
				const isoBuffer = new Float32Array(maxIsoFloats)
				const isoGeo = new BufferGeometry()
				const isoAttr = new BufferAttribute(isoBuffer, 3)
				isoAttr.setUsage(DynamicDrawUsage)
				isoGeo.setAttribute('position', isoAttr)
				isoGeo.setDrawRange(0, 0)
				const isoLines = new LineSegments(isoGeo, blueMat)
				isoLines.frustumCulled = false
				scene.add(isoLines)

				// Cutting plane quad (2 triangles = 6 vertices)
				const planeBuffer = new Float32Array(18)
				const planeGeo = new BufferGeometry()
				const planeAttr = new BufferAttribute(planeBuffer, 3)
				planeAttr.setUsage(DynamicDrawUsage)
				planeGeo.setAttribute('position', planeAttr)
				const planeMesh = new Mesh(planeGeo, planeMat)
				planeMesh.frustumCulled = false
				scene.add(planeMesh)

				// Slice curve on terrain
				const sliceSamples = 56
				const sliceBuffer = new Float32Array(sliceSamples * 3)
				const sliceGeo = new BufferGeometry()
				const sliceAttr = new BufferAttribute(sliceBuffer, 3)
				sliceAttr.setUsage(DynamicDrawUsage)
				sliceGeo.setAttribute('position', sliceAttr)
				const sliceLine = new Line(sliceGeo, orangeMat)
				sliceLine.frustumCulled = false
				scene.add(sliceLine)

				// 2D projected elevation profile at bottom
				const profileBuffer = new Float32Array(sliceSamples * 3)
				const profileGeo = new BufferGeometry()
				const profileAttr = new BufferAttribute(profileBuffer, 3)
				profileAttr.setUsage(DynamicDrawUsage)
				profileGeo.setAttribute('position', profileAttr)
				const profileLine = new Line(profileGeo, orangeMat)
				profileLine.frustumCulled = false
				scene.add(profileLine)

				// Profile baseline
				const basePts = [-1.42, -1.18, 0, 1.42, -1.18, 0]
				const baseGeo = new BufferGeometry()
				baseGeo.setAttribute('position', new BufferAttribute(new Float32Array(basePts), 3))
				scene.add(new LineSegments(baseGeo, gridMat))

				const heightField = new Float32Array((GRID + 1) * (GRID + 1))

				const resize = () => {
					if (!canvasHost) return
					const w = Math.max(240, canvasHost.clientWidth)
					const h = Math.max(220, canvasHost.clientHeight)
					renderer.setSize(w, h, false)
					const aspect = w / h
					const halfH = 1.45
					const halfW = halfH * aspect
					camera.left = -halfW
					camera.right = halfW
					camera.top = halfH
					camera.bottom = -halfH
					camera.updateProjectionMatrix()
				}
				resize()
				const ro = new ResizeObserver(resize)
				ro.observe(canvasHost)

				let targetSlice = 0.18
				let currentSlice = 0.18
				let pointerActive = false

				const onPointerMove = (e: PointerEvent) => {
					if (!rootEl) return
					const rect = rootEl.getBoundingClientRect()
					const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1
					targetSlice = Math.max(-0.74, Math.min(0.74, nx * 0.78))
					pointerActive = true
				}
				const onPointerLeave = () => {
					pointerActive = false
				}
				rootEl?.addEventListener('pointermove', onPointerMove)
				rootEl?.addEventListener('pointerleave', onPointerLeave)

				const updateContours = (phase: number) => {
					for (let iy = 0; iy <= GRID; iy += 1) {
						const y = -BOUND + (2 * BOUND * iy) / GRID
						for (let ix = 0; ix <= GRID; ix += 1) {
							const x = -BOUND + (2 * BOUND * ix) / GRID
							heightField[iy * (GRID + 1) + ix] = surfaceHeight(x, y, phase)
						}
					}

					let ptr = 0
					const minZ = 0.06
					const maxZ = 0.86
					const step = (2 * BOUND) / GRID

					for (let l = 0; l < LEVELS; l += 1) {
						const lv = minZ + ((maxZ - minZ) * l) / (LEVELS - 1)
						for (let iy = 0; iy < GRID; iy += 1) {
							const y0 = -BOUND + step * iy
							const y1 = y0 + step
							for (let ix = 0; ix < GRID; ix += 1) {
								if (ptr + 12 >= maxIsoFloats) break
								const x0 = -BOUND + step * ix
								const x1 = x0 + step

								const idx = iy * (GRID + 1) + ix
								const z00 = heightField[idx]
								const z10 = heightField[idx + 1]
								const z11 = heightField[idx + GRID + 2]
								const z01 = heightField[idx + GRID + 1]

								let mask = 0
								if (z00 >= lv) mask |= 1
								if (z10 >= lv) mask |= 2
								if (z11 >= lv) mask |= 4
								if (z01 >= lv) mask |= 8
								if (mask === 0 || mask === 15) continue

								const edges: [number, number][] = []
								const interp = (a: number, b: number) => {
									const d = b - a
									return Math.abs(d) < 1e-6 ? 0.5 : (lv - a) / d
								}
								if ((mask & 1) !== (mask & 2) >> 1) {
									edges.push([x0 + step * interp(z00, z10), y0])
								}
								if (((mask & 2) >> 1) !== ((mask & 4) >> 2)) {
									edges.push([x1, y0 + step * interp(z10, z11)])
								}
								if (((mask & 4) >> 2) !== ((mask & 8) >> 3)) {
									edges.push([x0 + step * interp(z01, z11), y1])
								}
								if (((mask & 8) >> 3) !== (mask & 1)) {
									edges.push([x0, y0 + step * interp(z00, z01)])
								}

								if (edges.length >= 2) {
									const [ax, ay, az] = isoProject(edges[0][0], edges[0][1], lv)
									const [bx, by, bz] = isoProject(edges[1][0], edges[1][1], lv)
									isoBuffer[ptr++] = ax
									isoBuffer[ptr++] = ay
									isoBuffer[ptr++] = az
									isoBuffer[ptr++] = bx
									isoBuffer[ptr++] = by
									isoBuffer[ptr++] = bz
								}
							}
						}
					}

					isoAttr.needsUpdate = true
					isoGeo.setDrawRange(0, ptr / 3)
				}

				const updateSlice = (sx: number, phase: number) => {
					const topZ = 0.98
					const [p0x, p0y, p0z] = isoProject(sx, -BOUND, 0)
					const [p1x, p1y, p1z] = isoProject(sx, BOUND, 0)
					const [p2x, p2y, p2z] = isoProject(sx, BOUND, topZ)
					const [p3x, p3y, p3z] = isoProject(sx, -BOUND, topZ)

					planeBuffer.set([
						p0x, p0y, p0z,
						p1x, p1y, p1z,
						p2x, p2y, p2z,
						p0x, p0y, p0z,
						p2x, p2y, p2z,
						p3x, p3y, p3z,
					])
					planeAttr.needsUpdate = true

					let maxLocalZ = 0
					let firstZ = 0
					let lastZ = 0
					for (let i = 0; i < sliceSamples; i += 1) {
						const t = i / (sliceSamples - 1)
						const y = -BOUND + 2 * BOUND * t
						const z = surfaceHeight(sx, y, phase)
						if (z > maxLocalZ) maxLocalZ = z
						if (i === 0) firstZ = z
						if (i === sliceSamples - 1) lastZ = z

						const [vx, vy, vz] = isoProject(sx, y, z)
						sliceBuffer[i * 3] = vx
						sliceBuffer[i * 3 + 1] = vy
						sliceBuffer[i * 3 + 2] = vz

						const px = -1.42 + 2.84 * t
						const py = -1.18 + z * 0.46
						profileBuffer[i * 3] = px
						profileBuffer[i * 3 + 1] = py
						profileBuffer[i * 3 + 2] = 0.02
					}
					sliceAttr.needsUpdate = true
					profileAttr.needsUpdate = true

					const grad = Math.round(Math.atan2(lastZ - firstZ, 2.0) * (180 / Math.PI) * -2.2)
					sliceCoord = (sx >= 0 ? '+' : '') + sx.toFixed(2)
					zPeak = (maxLocalZ * 1.65).toFixed(2)
					gradDeg = `${grad >= 0 ? '+' : ''}${grad}°`
				}

				const start = performance.now()
				let lastHud = 0
				const tick = (now: number) => {
					if (disposed) return
					frame = requestAnimationFrame(tick)
					if (!visible) return

					const elapsed = (now - start) * 0.001
					if (!pointerActive) {
						targetSlice = Math.sin(elapsed * 0.35) * 0.32
					}
					currentSlice += (targetSlice - currentSlice) * 0.08

					updateContours(elapsed)
					if (now - lastHud > 45) {
						lastHud = now
					}
					updateSlice(currentSlice, elapsed)
					renderer.render(scene, camera)
				}

				frame = requestAnimationFrame(tick)

				cleanup = () => {
					cancelAnimationFrame(frame)
					ro.disconnect()
					rootEl?.removeEventListener('pointermove', onPointerMove)
					rootEl?.removeEventListener('pointerleave', onPointerLeave)
					gridGeo.dispose()
					isoGeo.dispose()
					planeGeo.dispose()
					sliceGeo.dispose()
					profileGeo.dispose()
					baseGeo.dispose()
					blueMat.dispose()
					orangeMat.dispose()
					planeMat.dispose()
					gridMat.dispose()
					renderer.dispose()
					renderer.domElement.remove()
				}
			} catch {
				useSvgFallback = true
			}
		})()

		return () => {
			disposed = true
			observer.disconnect()
			cleanup?.()
		}
	})
</script>

<div class="topo-stage" bind:this={rootEl} data-forge-core>
	<div class="topo-hud topo-hud--top mono" aria-hidden="true">
		<span>ISOLINES · N=14 · ORTHO 34°</span>
	</div>

	{#if useSvgFallback}
		<svg
			class="topo-svg"
			viewBox="0 0 420 340"
			role="img"
			aria-label={forge.lang === 'pt'
				? 'Superfície topográfica em curvas de nível com corte transversal laranja'
				: 'Topographic contour surface with live orange cross-section'}
		>
			<g class="topo-grid">
				<path d="M210 72 L366 150 L210 228 L54 150 Z" fill="none" />
				<path d="M132 111 L288 189 M171 91.5 L327 169.5 M93 130.5 L249 208.5" fill="none" />
				<path d="M288 111 L132 189 M249 91.5 L93 169.5 M327 130.5 L171 208.5" fill="none" />
			</g>
			<g class="topo-isolines">
				<ellipse cx="222" cy="118" rx="92" ry="44" />
				<ellipse cx="224" cy="112" rx="76" ry="36" />
				<ellipse cx="226" cy="106" rx="60" ry="28" />
				<ellipse cx="228" cy="100" rx="44" ry="20" />
				<ellipse cx="230" cy="94" rx="28" ry="12" />
				<ellipse cx="232" cy="89" rx="14" ry="6" />
			</g>
			<polygon class="topo-slice-plane" points="164,95 292,160 292,222 164,158" />
			<path class="topo-slice-line" d="M164 148 Q226 68 292 178" />
			<line x1="48" y1="286" x2="372" y2="286" class="topo-base" />
			<path class="topo-slice-line" d="M48 282 Q210 242 372 282" />
		</svg>
	{:else}
		<div class="topo-canvas" bind:this={canvasHost}></div>
	{/if}

	<div class="topo-hud topo-hud--bottom mono" aria-hidden="true">
		<span>SLICE <strong>{sliceCoord}</strong></span>
		<span>Z-MAX <strong>{zPeak}</strong></span>
		<span>GRAD <strong>{gradDeg}</strong></span>
	</div>
</div>

<style>
	.topo-stage {
		position: relative;
		inline-size: 100%;
		aspect-ratio: 6 / 5;
		max-block-size: 27rem;
		overflow: hidden;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface-1);
		cursor: crosshair;
	}

	.topo-canvas {
		position: absolute;
		inset: 0;
		inline-size: 100%;
		block-size: 100%;
	}

	.topo-canvas :global(canvas) {
		display: block;
		inline-size: 100% !important;
		block-size: 100% !important;
	}

	.topo-svg {
		display: block;
		inline-size: 100%;
		block-size: 100%;
	}

	.topo-grid,
	.topo-base {
		stroke: var(--rule);
		stroke-width: 1;
	}

	.topo-isolines {
		fill: none;
		stroke: var(--accent-blue);
		stroke-width: 1.1;
		opacity: 0.85;
	}

	.topo-slice-plane {
		fill: var(--accent-orange);
		opacity: 0.14;
	}

	.topo-slice-line {
		fill: none;
		stroke: var(--accent-orange);
		stroke-width: 2;
		stroke-linecap: round;
	}

	.topo-hud {
		position: absolute;
		z-index: 2;
		display: flex;
		gap: 0.9rem;
		color: var(--muted-foreground);
		font-size: 0.7rem;
		letter-spacing: 0.05em;
		pointer-events: none;
	}

	.topo-hud--top {
		inset-block-start: 0.85rem;
		inset-inline-start: 1rem;
	}

	.topo-hud--bottom {
		inset-block-end: 0.8rem;
		inset-inline-end: 1rem;
	}

	.topo-hud strong {
		color: var(--accent-orange);
		font-weight: 500;
	}
</style>
