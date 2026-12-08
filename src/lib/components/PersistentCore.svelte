<script lang="ts">
	import { page } from '$app/state'
	import { onMount } from 'svelte'

	interface CameraTarget {
		x: number
		y: number
		z: number
		lookX: number
		lookY: number
		spread: number
	}

	const presence = $derived(page.url.pathname === '/' ? 0.54 : 0.24)

	const targets: Record<string, CameraTarget> = {
		'/': { x: -1.35, y: 0.15, z: 7.4, lookX: -0.95, lookY: 0.05, spread: 1 },
		'/work': { x: -1.6, y: 0.55, z: 6.8, lookX: -0.75, lookY: 0.25, spread: 1.12 },
		'/modules': { x: 1.4, y: 0.35, z: 6.2, lookX: 0.7, lookY: 0.15, spread: 1.24 },
		'/writing': { x: -1.1, y: 0.75, z: 7.0, lookX: -0.55, lookY: 0.35, spread: 0.92 },
		'/dossier': { x: -1.25, y: -0.45, z: 6.6, lookX: -0.65, lookY: -0.2, spread: 1.04 },
	}

	function targetFor(pathname: string, narrow: boolean): CameraTarget {
		const key = pathname.replace(/\/$/, '') || '/'
		const base =
			targets[key] ?? (key.startsWith('/writing/') ? targets['/writing']! : targets['/']!)
		if (!narrow) return base
		return { ...base, x: base.x * 0.2, lookX: 0, z: base.z + 0.9 }
	}

	let host = $state<HTMLDivElement | null>(null)
	let failed = $state(false)
	let reduced = $state(false)
	let narrow = $state(false)
	const desired = $derived(targetFor(page.url.pathname, narrow))

	onMount(() => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)')
		const widthQuery = window.matchMedia('(max-width: 899px)')
		reduced = media.matches
		narrow = widthQuery.matches

		const onWidth = (event: MediaQueryListEvent) => {
			narrow = event.matches
		}
		widthQuery.addEventListener('change', onWidth)

		let disposed = false
		let frame = 0
		let cleanup: (() => void) | undefined

		void (async () => {
			try {
				const THREE = await import('three')
				if (disposed || !host) return

				const renderer = new THREE.WebGLRenderer({
					alpha: true,
					antialias: true,
					powerPreference: 'low-power',
				})
				renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
				renderer.setClearColor(0x000000, 0)
				host.appendChild(renderer.domElement)
				renderer.domElement.setAttribute('aria-hidden', 'true')

				const scene = new THREE.Scene()
				const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40)
				const initial = targetFor(page.url.pathname, widthQuery.matches)
				camera.position.set(initial.x, initial.y, initial.z)
				camera.lookAt(initial.lookX, initial.lookY, 0)

				scene.add(new THREE.AmbientLight(0x5a2c14, 1.35))
				const keyLight = new THREE.PointLight(0xff9a4e, 16, 18)
				keyLight.position.set(3.2, 3.2, 4.5)
				scene.add(keyLight)
				const rimLight = new THREE.PointLight(0x63a8ff, 7, 18)
				rimLight.position.set(-4, -2, 2.5)
				scene.add(rimLight)

				const root = new THREE.Group()
				scene.add(root)

				const palette = [0xf08a3e, 0xd8b25a, 0x74a9ff]
				const base = [
					new THREE.Vector3(-1.14, 0.72, 0.1),
					new THREE.Vector3(0.04, -1.16, 0.24),
					new THREE.Vector3(1.2, 0.56, -0.14),
				]
				const nodes: import('three').Mesh[] = []
				const disposables: { dispose: () => void }[] = []

				const nodeGeometry = new THREE.OctahedronGeometry(0.11, 0)
				disposables.push(nodeGeometry)

				base.forEach((position, index) => {
					const material = new THREE.MeshStandardMaterial({
						color: palette[index],
						emissive: palette[index],
						emissiveIntensity: 0.42,
						roughness: 0.28,
						metalness: 0.6,
					})
					const mesh = new THREE.Mesh(nodeGeometry, material)
					mesh.position.copy(position)
					root.add(mesh)
					nodes.push(mesh)
					disposables.push(material)
				})

				// Trigonal seal blades matching Seal.svelte.
				const sealBladeGeometry = new THREE.BoxGeometry(0.96, 0.024, 0.11)
				const sealBladeMaterial = new THREE.MeshStandardMaterial({
					color: 0xf08a3e,
					emissive: 0xf08a3e,
					emissiveIntensity: 0.24,
					roughness: 0.34,
					metalness: 0.62,
				})
				disposables.push(sealBladeGeometry, sealBladeMaterial)

				const seal = new THREE.Group()
				for (let index = 0; index < 3; index += 1) {
					const pivot = new THREE.Group()
					pivot.rotation.z = (index * Math.PI * 2) / 3
					const blade = new THREE.Mesh(sealBladeGeometry, sealBladeMaterial)
					blade.position.set(0, 0.76, -0.06)
					pivot.add(blade)
					seal.add(pivot)
				}
				root.add(seal)

				const edgeGeometry = new THREE.BufferGeometry().setFromPoints([
					base[0]!,
					base[1]!,
					base[1]!,
					base[2]!,
					base[2]!,
					base[0]!,
				])
				const edgeMaterial = new THREE.LineBasicMaterial({
					color: 0xf08a3e,
					transparent: true,
					opacity: 0.22,
				})
				disposables.push(edgeGeometry, edgeMaterial)
				const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial)
				root.add(edges)

				const ringGeometry = new THREE.TorusGeometry(1.74, 0.005, 8, 160)
				const ringMaterial = new THREE.MeshBasicMaterial({
					color: 0xd8b25a,
					transparent: true,
					opacity: 0.28,
				})
				const ring = new THREE.Mesh(ringGeometry, ringMaterial)
				ring.rotation.x = Math.PI / 2.65
				root.add(ring)
				disposables.push(ringGeometry, ringMaterial)

				const outerRingGeometry = new THREE.TorusGeometry(2.12, 0.0035, 8, 160)
				const outerRingMaterial = new THREE.MeshBasicMaterial({
					color: 0xf08a3e,
					transparent: true,
					opacity: 0.14,
				})
				const outerRing = new THREE.Mesh(outerRingGeometry, outerRingMaterial)
				outerRing.rotation.x = Math.PI / 1.85
				outerRing.rotation.y = 0.36
				root.add(outerRing)
				disposables.push(outerRingGeometry, outerRingMaterial)

				// 12 precision tick marks along the outer ring plane.
				const tickPoints: import('three').Vector3[] = []
				for (let i = 0; i < 12; i += 1) {
					const angle = (i * Math.PI * 2) / 12
					const rIn = i % 3 === 0 ? 1.98 : 2.04
					const rOut = 2.12
					tickPoints.push(
						new THREE.Vector3(Math.cos(angle) * rIn, Math.sin(angle) * rIn, 0),
						new THREE.Vector3(Math.cos(angle) * rOut, Math.sin(angle) * rOut, 0),
					)
				}
				const tickGeometry = new THREE.BufferGeometry().setFromPoints(tickPoints)
				const tickMaterial = new THREE.LineBasicMaterial({
					color: 0xd8b25a,
					transparent: true,
					opacity: 0.24,
				})
				const ticks = new THREE.LineSegments(tickGeometry, tickMaterial)
				outerRing.add(ticks)
				disposables.push(tickGeometry, tickMaterial)

				const coreGeometry = new THREE.SphereGeometry(0.058, 24, 24)
				const coreMaterial = new THREE.MeshBasicMaterial({ color: 0xffc08a })
				const core = new THREE.Mesh(coreGeometry, coreMaterial)
				root.add(core)
				disposables.push(coreGeometry, coreMaterial)

				const pointer = { x: 0, y: 0 }
				const onPointerMove = (event: PointerEvent) => {
					pointer.x = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2
					pointer.y = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2
				}
				if (!reduced) {
					window.addEventListener('pointermove', onPointerMove, { passive: true })
				}

				const current = { x: initial.x, y: initial.y, z: initial.z }
				const look = new THREE.Vector3(initial.lookX, initial.lookY, 0)
				const desiredLook = new THREE.Vector3(initial.lookX, initial.lookY, 0)
				let spread = initial.spread

				const resize = () => {
					const width = window.innerWidth
					const height = window.innerHeight
					renderer.setSize(width, height, false)
					camera.aspect = width / Math.max(1, height)
					camera.updateProjectionMatrix()
				}
				resize()
				window.addEventListener('resize', resize)

				let last = performance.now()
				const renderFrame = (now: number) => {
					const dt = Math.min(0.05, (now - last) / 1000)
					last = now
					const ease = 1 - Math.exp(-dt * 2.8)
					const target = desired

					current.x += (target.x - current.x) * ease
					current.y += (target.y - current.y) * ease
					current.z += (target.z - current.z) * ease
					spread += (target.spread - spread) * ease

					camera.position.set(current.x, current.y, current.z)
					desiredLook.set(target.lookX, target.lookY, 0)
					look.lerp(desiredLook, ease)
					camera.lookAt(look)

					nodes.forEach((node, index) => {
						node.position.copy(base[index]!).multiplyScalar(spread)
						node.rotation.y += dt * 0.35
					})
					edgeGeometry.setFromPoints([
						nodes[0]!.position,
						nodes[1]!.position,
						nodes[1]!.position,
						nodes[2]!.position,
						nodes[2]!.position,
						nodes[0]!.position,
					])
					edgeGeometry.computeBoundingSphere()

					if (!reduced) {
						root.rotation.y += dt * 0.045
						root.rotation.x += (Math.sin(now * 0.00018) * 0.03 - pointer.y * 0.08 - root.rotation.x) * ease
						root.rotation.z += (-pointer.x * 0.06 - root.rotation.z) * ease
						ring.rotation.z += dt * 0.05
						outerRing.rotation.z -= dt * 0.035
						core.scale.setScalar(1 + Math.sin(now * 0.0016) * 0.07)
					}

					renderer.render(scene, camera)
					if (!reduced) frame = requestAnimationFrame(renderFrame)
				}

				if (reduced) {
					renderer.render(scene, camera)
				} else {
					frame = requestAnimationFrame(renderFrame)
				}

				cleanup = () => {
					cancelAnimationFrame(frame)
					window.removeEventListener('resize', resize)
					window.removeEventListener('pointermove', onPointerMove)
					for (const item of disposables) item.dispose()
					renderer.dispose()
					renderer.domElement.remove()
				}
			} catch {
				failed = true
			}
		})()

		return () => {
			disposed = true
			widthQuery.removeEventListener('change', onWidth)
			cleanup?.()
		}
	})
</script>

<div
	class="core"
	style:--core-presence={presence}
	data-forge-core
	data-reduced-motion={reduced ? 'true' : 'false'}
	aria-hidden="true"
>
	{#if failed}
		<div class="core__fallback"></div>
	{:else}
		<div class="core__host" bind:this={host}></div>
	{/if}
	<div class="core__vignette"></div>
</div>

<style>
	.core {
		position: fixed;
		inset: 0;
		z-index: 0;
		pointer-events: none;
		overflow: hidden;
	}

	.core__host {
		position: absolute;
		inset: 0;
		opacity: var(--core-presence, 0.54);
	}

	.core__host :global(canvas) {
		display: block;
		inline-size: 100%;
		block-size: 100%;
	}

	.core__fallback {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(520px 520px at 72% 40%, oklch(0.72 0.17 55 / 0.12), transparent 70%),
			radial-gradient(360px 360px at 62% 58%, oklch(0.7 0.15 85 / 0.08), transparent 70%);
	}

	.core__vignette {
		position: absolute;
		inset: 0;
		background:
			linear-gradient(90deg, color-mix(in oklch, var(--background) 88%, transparent) 0%, transparent 56%),
			linear-gradient(180deg, var(--background) 0%, transparent 24%, transparent 74%, var(--background) 100%),
			radial-gradient(120% 90% at 62% 42%, transparent 38%, var(--background) 100%);
		opacity: 0.94;
	}

	@media (max-width: 899px) {
		.core__host {
			opacity: calc(var(--core-presence, 0.54) * 0.55);
		}

		.core__vignette {
			background:
				linear-gradient(180deg, var(--background) 0%, transparent 26%, transparent 72%, var(--background) 100%),
				radial-gradient(110% 85% at 50% 40%, transparent 28%, var(--background) 100%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.core__host {
			opacity: calc(var(--core-presence, 0.54) * 0.85);
		}
	}
</style>
