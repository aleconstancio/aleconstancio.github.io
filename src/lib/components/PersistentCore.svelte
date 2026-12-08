<script lang="ts">
	import { page } from '$app/state'
	import { forge } from '$lib/state.svelte'
	import { onMount } from 'svelte'

	interface CameraTarget {
		x: number
		y: number
		z: number
		lookX: number
		lookY: number
		spread: number
	}

	const isHome = $derived((page.url.pathname.replace(/\/$/, '') || '/') === '/')
	const presence = $derived(isHome ? 0.86 : 0.14)

	const targets: Record<string, CameraTarget> = {
		'/': { x: -1.65, y: 0.1, z: 6.7, lookX: -1.25, lookY: 0.02, spread: 1 },
		'/work': { x: -1.9, y: 0.5, z: 8.2, lookX: -1.0, lookY: 0.25, spread: 1.08 },
		'/modules': { x: 1.7, y: 0.4, z: 8.0, lookX: 0.9, lookY: 0.15, spread: 1.15 },
		'/writing': { x: -1.4, y: 0.7, z: 8.2, lookX: -0.7, lookY: 0.35, spread: 0.94 },
		'/dossier': { x: -1.5, y: -0.4, z: 8.0, lookX: -0.8, lookY: -0.15, spread: 1.02 },
	}

	const roleAngles: Record<string, { rx: number; ry: number }> = {
		forge: { rx: 0.12, ry: 0.1 },
		ai: { rx: 0.34, ry: -0.42 },
		data: { rx: -0.22, ry: 0.52 },
		lead: { rx: 0.08, ry: 0.95 },
	}

	function targetFor(pathname: string, narrow: boolean): CameraTarget {
		const key = pathname.replace(/\/$/, '') || '/'
		const base =
			targets[key] ?? (key.startsWith('/writing/') ? targets['/writing']! : targets['/']!)
		if (!narrow) return base
		return { ...base, x: base.x * 0.15, lookX: 0, z: base.z + 1.2 }
	}

	let host = $state<HTMLDivElement | null>(null)
	let failed = $state(false)
	let reduced = $state(false)
	let narrow = $state(false)
	const desired = $derived(targetFor(page.url.pathname, narrow))
	const roleTilt = $derived(roleAngles[forge.role] ?? roleAngles.forge!)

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
				const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40)
				const initial = targetFor(page.url.pathname, widthQuery.matches)
				camera.position.set(initial.x, initial.y, initial.z)
				camera.lookAt(initial.lookX, initial.lookY, 0)

				scene.add(new THREE.AmbientLight(0xd8d2c8, 0.7))
				const keyLight = new THREE.PointLight(0xff8c42, 18, 22)
				keyLight.position.set(3.4, 3.6, 4.8)
				scene.add(keyLight)
				const rimLight = new THREE.PointLight(0xdbe4f0, 9, 22)
				rimLight.position.set(-4.2, -2.2, 3.0)
				scene.add(rimLight)

				const root = new THREE.Group()
				scene.add(root)

				const disposables: { dispose: () => void }[] = []

				// Precision graphite + brass + single amber core
				const nodeColors = [0xe86c2c, 0xcab078, 0x9aa4b2]
				const base = [
					new THREE.Vector3(-1.08, 0.72, 0.08),
					new THREE.Vector3(0.05, -1.14, 0.22),
					new THREE.Vector3(1.16, 0.52, -0.14),
				]
				const nodes: import('three').Mesh[] = []
				const nodeGeometry = new THREE.OctahedronGeometry(0.11, 0)
				disposables.push(nodeGeometry)

				base.forEach((position, index) => {
					const material = new THREE.MeshStandardMaterial({
						color: nodeColors[index],
						emissive: nodeColors[index],
						emissiveIntensity: index === 0 ? 0.45 : 0.18,
						roughness: 0.25,
						metalness: 0.75,
					})
					const mesh = new THREE.Mesh(nodeGeometry, material)
					mesh.position.copy(position)
					root.add(mesh)
					nodes.push(mesh)
					disposables.push(material)
				})

				// Three beveled trigonal seal blades
				const sealBladeGeometry = new THREE.BoxGeometry(0.94, 0.022, 0.1)
				const sealBladeMaterial = new THREE.MeshStandardMaterial({
					color: 0xe86c2c,
					emissive: 0xe86c2c,
					emissiveIntensity: 0.22,
					roughness: 0.28,
					metalness: 0.72,
				})
				disposables.push(sealBladeGeometry, sealBladeMaterial)

				const seal = new THREE.Group()
				for (let index = 0; index < 3; index += 1) {
					const pivot = new THREE.Group()
					pivot.rotation.z = (index * Math.PI * 2) / 3
					const blade = new THREE.Mesh(sealBladeGeometry, sealBladeMaterial)
					blade.position.set(0, 0.74, -0.04)
					pivot.add(blade)
					seal.add(pivot)
				}
				root.add(seal)

				// Crisp filament triangle
				const edgeGeometry = new THREE.BufferGeometry().setFromPoints([
					base[0]!,
					base[1]!,
					base[1]!,
					base[2]!,
					base[2]!,
					base[0]!,
				])
				const edgeMaterial = new THREE.LineBasicMaterial({
					color: 0xb8b2a8,
					transparent: true,
					opacity: 0.26,
				})
				disposables.push(edgeGeometry, edgeMaterial)
				root.add(new THREE.LineSegments(edgeGeometry, edgeMaterial))

				// Gimbal calibration rings
				const ringGeometry = new THREE.TorusGeometry(1.7, 0.006, 8, 160)
				const ringMaterial = new THREE.MeshBasicMaterial({
					color: 0xcab078,
					transparent: true,
					opacity: 0.34,
				})
				const ring = new THREE.Mesh(ringGeometry, ringMaterial)
				ring.rotation.x = Math.PI / 2.6
				root.add(ring)
				disposables.push(ringGeometry, ringMaterial)

				const outerRingGeometry = new THREE.TorusGeometry(2.08, 0.004, 8, 160)
				const outerRingMaterial = new THREE.MeshBasicMaterial({
					color: 0x9e9a92,
					transparent: true,
					opacity: 0.22,
				})
				const outerRing = new THREE.Mesh(outerRingGeometry, outerRingMaterial)
				outerRing.rotation.x = Math.PI / 1.85
				outerRing.rotation.y = 0.38
				root.add(outerRing)
				disposables.push(outerRingGeometry, outerRingMaterial)

				// 24 calibration ticks
				const tickPoints: import('three').Vector3[] = []
				for (let i = 0; i < 24; i += 1) {
					const angle = (i * Math.PI * 2) / 24
					const rIn = i % 6 === 0 ? 1.94 : 2.02
					const rOut = 2.08
					tickPoints.push(
						new THREE.Vector3(Math.cos(angle) * rIn, Math.sin(angle) * rIn, 0),
						new THREE.Vector3(Math.cos(angle) * rOut, Math.sin(angle) * rOut, 0),
					)
				}
				const tickGeometry = new THREE.BufferGeometry().setFromPoints(tickPoints)
				const tickMaterial = new THREE.LineBasicMaterial({
					color: 0xcab078,
					transparent: true,
					opacity: 0.28,
				})
				outerRing.add(new THREE.LineSegments(tickGeometry, tickMaterial))
				disposables.push(tickGeometry, tickMaterial)

				const coreGeometry = new THREE.SphereGeometry(0.056, 24, 24)
				const coreMaterial = new THREE.MeshBasicMaterial({ color: 0xffb37a })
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
				let spin = 0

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
						spin += dt * 0.05
						const targetRy = spin + roleTilt.ry + pointer.x * 0.12
						const targetRx = roleTilt.rx - pointer.y * 0.08 + Math.sin(now * 0.0002) * 0.03
						root.rotation.y += (targetRy - root.rotation.y) * ease
						root.rotation.x += (targetRx - root.rotation.x) * ease
						ring.rotation.z += dt * 0.055
						outerRing.rotation.z -= dt * 0.035
						core.scale.setScalar(1 + Math.sin(now * 0.0016) * 0.06)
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
	<div class="core__vignette" data-home={isHome ? 'true' : 'false'}></div>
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
		opacity: var(--core-presence, 0.86);
		transition: opacity 280ms var(--ease-cybernetic);
	}

	.core__host :global(canvas) {
		display: block;
		inline-size: 100%;
		block-size: 100%;
	}

	.core__fallback {
		position: absolute;
		inset: 0;
		background: radial-gradient(460px 460px at 78% 36%, oklch(0.71 0.175 48 / 0.11), transparent 70%);
	}

	.core__vignette {
		position: absolute;
		inset: 0;
		background:
			linear-gradient(90deg, var(--background) 0%, color-mix(in oklch, var(--background) 85%, transparent) 46%, transparent 74%),
			linear-gradient(180deg, transparent 58%, var(--background) 100%);
	}

	.core__vignette[data-home='false'] {
		background: linear-gradient(180deg, transparent 0%, var(--background) 88%);
	}

	@media (max-width: 899px) {
		.core__host {
			opacity: calc(var(--core-presence, 0.86) * 0.22);
		}

		.core__vignette {
			background: linear-gradient(180deg, transparent 0%, var(--background) 78%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.core__host {
			opacity: calc(var(--core-presence, 0.86) * 0.85);
		}
	}
</style>
