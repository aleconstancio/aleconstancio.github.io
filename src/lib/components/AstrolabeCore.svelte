<script lang="ts">
	import { forge } from '$lib/state.svelte'
	import { onMount } from 'svelte'

	let rootEl = $state<HTMLDivElement | null>(null)
	let canvasHost = $state<HTMLDivElement | null>(null)
	let useSvgFallback = $state(false)
	let reduced = $state(false)
	let azimuth = $state('024.0°')
	let reteAngle = $state('041.5°')

	const palette = $derived(
		forge.theme === 'dark'
			? { blue: 0x3b82f6, orange: 0xff5c1a, ink: 0x64748b, subtle: 0x1e2d4a }
			: { blue: 0x1546a0, orange: 0xe8540d, ink: 0x64748b, subtle: 0xc2beb2 },
	)

	let materialRefs: {
		blue?: import('three').LineBasicMaterial
		orange?: import('three').LineBasicMaterial
		ink?: import('three').LineBasicMaterial
		subtle?: import('three').LineBasicMaterial
	} = {}

	$effect(() => {
		const p = palette
		materialRefs.blue?.color.setHex(p.blue)
		materialRefs.orange?.color.setHex(p.orange)
		materialRefs.ink?.color.setHex(p.ink)
		materialRefs.subtle?.color.setHex(p.subtle)
	})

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
					BufferGeometry,
					Float32BufferAttribute,
					Group,
					LineBasicMaterial,
					LineLoop,
					LineSegments,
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
				const camera = new OrthographicCamera(-1.45, 1.45, 1.45, -1.45, 0.1, 10)
				camera.position.set(0, 0, 4)

				const blueMat = new LineBasicMaterial({ color: palette.blue, transparent: true, opacity: 0.9 })
				const orangeMat = new LineBasicMaterial({ color: palette.orange, transparent: true, opacity: 0.95 })
				const inkMat = new LineBasicMaterial({ color: palette.ink, transparent: true, opacity: 0.65 })
				const subtleMat = new LineBasicMaterial({ color: palette.subtle, transparent: true, opacity: 0.7 })
				materialRefs = { blue: blueMat, orange: orangeMat, ink: inkMat, subtle: subtleMat }

				const disposables: { dispose: () => void }[] = [blueMat, orangeMat, inkMat, subtleMat]

				const circleGeometry = (radius: number, segments = 96, cx = 0, cy = 0): import('three').BufferGeometry => {
					const pts: number[] = []
					for (let i = 0; i < segments; i += 1) {
						const a = (i * Math.PI * 2) / segments
						pts.push(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, 0)
					}
					const geo = new BufferGeometry()
					geo.setAttribute('position', new Float32BufferAttribute(pts, 3))
					disposables.push(geo)
					return geo
				}

				const segGeometry = (pts: number[]): import('three').BufferGeometry => {
					const geo = new BufferGeometry()
					geo.setAttribute('position', new Float32BufferAttribute(pts, 3))
					disposables.push(geo)
					return geo
				}

				const astrolabe = new Group()
				scene.add(astrolabe)

				// 1. Mater (graduated outer ring + degree ticks)
				astrolabe.add(new LineLoop(circleGeometry(1.18, 128), inkMat))
				astrolabe.add(new LineLoop(circleGeometry(1.06, 128), subtleMat))
				const materTicks: number[] = []
				for (let i = 0; i < 72; i += 1) {
					const a = (i * Math.PI * 2) / 72
					const rIn = i % 6 === 0 ? 1.06 : i % 2 === 0 ? 1.11 : 1.14
					materTicks.push(Math.cos(a) * rIn, Math.sin(a) * rIn, 0, Math.cos(a) * 1.18, Math.sin(a) * 1.18, 0)
				}
				astrolabe.add(new LineSegments(segGeometry(materTicks), inkMat))

				// 2. Tympan (stereographic projection grid & tropic circles)
				astrolabe.add(new LineLoop(circleGeometry(0.84, 96), blueMat))
				astrolabe.add(new LineLoop(circleGeometry(0.56, 84), subtleMat))
				astrolabe.add(new LineLoop(circleGeometry(0.46, 84, 0, 0.24), blueMat))
				astrolabe.add(new LineLoop(circleGeometry(0.64, 84, 0, 0.14), subtleMat))
				astrolabe.add(
					new LineSegments(
						segGeometry([-1.18, 0, 0, 1.18, 0, 0, 0, -1.18, 0, 0, 1.18, 0]),
						subtleMat,
					),
				)

				// 3. Rete (rotating ecliptic & coordinate ring)
				const rete = new Group()
				rete.add(new LineLoop(circleGeometry(0.68, 96, 0.12, 0.18), blueMat))
				rete.add(new LineLoop(circleGeometry(0.28, 64), inkMat))
				const reteSpokes: number[] = []
				for (const angleDeg of [30, 150, 270]) {
					const a = (angleDeg * Math.PI) / 180
					reteSpokes.push(Math.cos(a) * 0.28, Math.sin(a) * 0.28, 0, Math.cos(a) * 0.96, Math.sin(a) * 0.96, 0)
				}
				rete.add(new LineSegments(segGeometry(reteSpokes), blueMat))
				astrolabe.add(rete)

				// 4. Alidade (orange sighting rule & 3 nodal reference squares)
				const alidade = new Group()
				alidade.add(
					new LineSegments(
						segGeometry([-1.04, 0, 0, -0.1, 0, 0, 0.1, 0, 0, 1.04, 0, 0]),
						orangeMat,
					),
				)
				const markerPts = (cx: number, cy: number, s = 0.036): number[] => [
					cx - s, cy - s, 0, cx + s, cy - s, 0,
					cx + s, cy - s, 0, cx + s, cy + s, 0,
					cx + s, cy + s, 0, cx - s, cy + s, 0,
					cx - s, cy + s, 0, cx - s, cy - s, 0,
				]
				alidade.add(new LineSegments(segGeometry(markerPts(0, 0, 0.045)), orangeMat))
				alidade.add(new LineSegments(segGeometry(markerPts(0.76, 0, 0.028)), orangeMat))
				alidade.add(new LineSegments(segGeometry(markerPts(-0.62, 0, 0.028)), orangeMat))
				astrolabe.add(alidade)

				const resize = () => {
					if (!rootEl) return
					const rect = rootEl.getBoundingClientRect()
					const w = Math.max(1, Math.round(rect.width))
					const h = Math.max(1, Math.round(rect.height))
					renderer.setSize(w, h, false)
					const aspect = w / h
					const span = 1.38
					if (aspect >= 1) {
						camera.left = -span * aspect
						camera.right = span * aspect
						camera.top = span
						camera.bottom = -span
					} else {
						camera.left = -span
						camera.right = span
						camera.top = span / aspect
						camera.bottom = -span / aspect
					}
					camera.updateProjectionMatrix()
				}
				resize()
				const resizeObserver = new ResizeObserver(resize)
				if (rootEl) resizeObserver.observe(rootEl)

				const pointer = { x: 0, y: 0 }
				const onPointerMove = (event: PointerEvent) => {
					pointer.x = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2
					pointer.y = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2
				}
				window.addEventListener('pointermove', onPointerMove, { passive: true })

				let baseRete = 0.72
				let baseAlidade = 0.42
				let currentRete = baseRete
				let currentAlidade = baseAlidade
				let last = performance.now()
				let uiTick = 0

				const renderFrame = (now: number) => {
					frame = requestAnimationFrame(renderFrame)
					if (!visible) {
						last = now
						return
					}
					const dt = Math.min(0.05, (now - last) / 1000)
					last = now
					const ease = 1 - Math.exp(-dt * 2.4)

					baseRete += dt * 0.045
					baseAlidade -= dt * 0.018

					const scrollFactor = (window.scrollY || 0) * 0.0004
					const targetRete = baseRete + pointer.x * 0.09 + scrollFactor
					const targetAlidade = baseAlidade + pointer.y * 0.06

					currentRete += (targetRete - currentRete) * ease
					currentAlidade += (targetAlidade - currentAlidade) * ease

					rete.rotation.z = currentRete
					alidade.rotation.z = currentAlidade

					uiTick += dt
					if (uiTick > 0.12) {
						uiTick = 0
						const normDeg = (rad: number) =>
							(((rad * 180) / Math.PI) % 360 + 360) % 360
						azimuth = `${normDeg(currentAlidade).toFixed(1).padStart(5, '0')}°`
						reteAngle = `${normDeg(currentRete).toFixed(1).padStart(5, '0')}°`
					}

					renderer.render(scene, camera)
				}

				frame = requestAnimationFrame(renderFrame)

				cleanup = () => {
					cancelAnimationFrame(frame)
					resizeObserver.disconnect()
					window.removeEventListener('pointermove', onPointerMove)
					for (const item of disposables) item.dispose()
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

<div
	bind:this={rootEl}
	class="astrolabe"
	data-forge-core
	data-reduced-motion={reduced ? 'true' : 'false'}
>
	{#if useSvgFallback}
		<svg class="astrolabe__svg" viewBox="-140 -140 280 280" fill="none" aria-hidden="true">
			<circle cx="0" cy="0" r="118" stroke="var(--muted-foreground)" stroke-width="0.9" opacity="0.55" />
			<circle cx="0" cy="0" r="106" stroke="var(--rule)" stroke-width="0.8" />
			<circle cx="0" cy="0" r="84" stroke="var(--accent-blue)" stroke-width="0.9" />
			<circle cx="0" cy="24" r="46" stroke="var(--accent-blue)" stroke-width="0.9" opacity="0.8" />
			<circle cx="12" cy="18" r="68" stroke="var(--accent-blue)" stroke-width="0.8" opacity="0.7" />
			<line x1="-118" y1="0" x2="118" y2="0" stroke="var(--rule)" stroke-width="0.8" />
			<line x1="0" y1="-118" x2="0" y2="118" stroke="var(--rule)" stroke-width="0.8" />
			<g transform="rotate(-24)">
				<line x1="-104" y1="0" x2="-10" y2="0" stroke="var(--primary)" stroke-width="1.2" />
				<line x1="10" y1="0" x2="104" y2="0" stroke="var(--primary)" stroke-width="1.2" />
				<rect x="-4" y="-4" width="8" height="8" stroke="var(--primary)" stroke-width="1.2" />
				<rect x="73" y="-3" width="6" height="6" stroke="var(--primary)" stroke-width="1.1" />
			</g>
		</svg>
	{:else}
		<div class="astrolabe__canvas" bind:this={canvasHost}></div>
	{/if}

	<div class="astrolabe__telemetry mono" aria-hidden="true">
		<span>AZM {azimuth}</span>
		<span>RET {reteAngle}</span>
	</div>
</div>

<style>
	.astrolabe {
		position: relative;
		inline-size: 100%;
		block-size: clamp(19rem, 34vw, 27rem);
		overflow: hidden;
		border: 1px solid var(--rule);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
	}

	.astrolabe__canvas,
	.astrolabe__svg {
		position: absolute;
		inset: 0;
		inline-size: 100%;
		block-size: 100%;
	}

	.astrolabe__canvas :global(canvas) {
		display: block;
		inline-size: 100%;
		block-size: 100%;
	}

	.astrolabe__telemetry {
		position: absolute;
		inset-block-end: 0.7rem;
		inset-inline-end: 0.85rem;
		display: flex;
		gap: 0.9rem;
		color: var(--muted-foreground);
		font-size: 0.72rem;
		letter-spacing: 0.04em;
		pointer-events: none;
	}
</style>
