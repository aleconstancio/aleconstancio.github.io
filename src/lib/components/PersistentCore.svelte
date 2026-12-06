<script lang="ts">
	import { page } from '$app/state'
	import { onMount } from 'svelte'

	interface CameraTarget {
		x: number
		y: number
		z: number
		spread: number
	}

	const presence = $derived(page.url.pathname === '/' ? 0.62 : 0.34)

	const targets: Record<string, CameraTarget> = {
		'/': { x: 0, y: 0.05, z: 7.4, spread: 1 },
		'/work': { x: 1.1, y: 0.45, z: 6.4, spread: 1.16 },
		'/modules': { x: -1.2, y: 0.2, z: 5.7, spread: 1.34 },
		'/writing': { x: 0.2, y: 0.85, z: 6.7, spread: 0.88 },
		'/dossier': { x: -0.4, y: -0.65, z: 6.1, spread: 1.05 },
	}

	function targetFor(pathname: string): CameraTarget {
		const key = pathname.replace(/\/$/, '') || '/'
		if (targets[key]) return targets[key]!
		if (key.startsWith('/writing/')) return targets['/writing']!
		return targets['/']!
	}

	let host = $state<HTMLDivElement | null>(null)
	let failed = $state(false)
	let reduced = $state(false)
	let desired = $state<CameraTarget>(targets['/']!)

	// SvelteKit exposes the live pathname here; the effect re-points the rig
	// without ever unmounting WebGL.
	$effect(() => {
		desired = targetFor(page.url.pathname)
	})

	onMount(() => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)')
		reduced = media.matches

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
				const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40)
				camera.position.set(0, 0, 7.4)
				camera.lookAt(0, 0, 0)

				scene.add(new THREE.AmbientLight(0x5a2c14, 1.4))
				const key = new THREE.PointLight(0xff9a4e, 18, 18)
				key.position.set(3, 3, 4)
				scene.add(key)
				const rim = new THREE.PointLight(0x63a8ff, 10, 20)
				rim.position.set(-4, -2, 2)
				scene.add(rim)

				const root = new THREE.Group()
				scene.add(root)

				const palette = [0xf08a3e, 0xd8b25a, 0x74a9ff]
				const base = [
					new THREE.Vector3(-1.18, 0.78, 0.1),
					new THREE.Vector3(0.06, -1.22, 0.32),
					new THREE.Vector3(1.26, 0.62, -0.16),
				]
				const nodes: import('three').Mesh[] = []
				const nodeMaterials: import('three').MeshStandardMaterial[] = []

				base.forEach((position, index) => {
					const geometry = new THREE.IcosahedronGeometry(0.3, 1)
					const material = new THREE.MeshStandardMaterial({
						color: palette[index],
						emissive: palette[index],
						emissiveIntensity: 0.35,
						roughness: 0.28,
						metalness: 0.45,
						flatShading: true,
					})
					const mesh = new THREE.Mesh(geometry, material)
					mesh.position.copy(position)
					root.add(mesh)
					nodes.push(mesh)
					nodeMaterials.push(material)

					const haloGeometry = new THREE.IcosahedronGeometry(0.46, 1)
					const halo = new THREE.Mesh(
						haloGeometry,
						new THREE.MeshBasicMaterial({
							color: palette[index],
							wireframe: true,
							transparent: true,
							opacity: 0.18,
						}),
					)
					halo.position.copy(position)
					root.add(halo)
					mesh.userData.halo = halo
				})

				// The header/favicon trigonal seal, rebuilt as three beveled blades.
				const sealBladeGeometry = new THREE.BoxGeometry(1.02, 0.028, 0.12)
				const sealBladeMaterial = new THREE.MeshStandardMaterial({
					color: 0xf08a3e,
					emissive: 0xf08a3e,
					emissiveIntensity: 0.3,
					roughness: 0.32,
					metalness: 0.55,
				})
				const seal = new THREE.Group()
				for (let index = 0; index < 3; index += 1) {
					const pivot = new THREE.Group()
					pivot.rotation.z = (index * Math.PI * 2) / 3
					const blade = new THREE.Mesh(sealBladeGeometry, sealBladeMaterial)
					blade.position.set(0, 0.78, -0.08)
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
				const edges = new THREE.LineSegments(
					edgeGeometry,
					new THREE.LineBasicMaterial({ color: 0xf08a3e, transparent: true, opacity: 0.28 }),
				)
				root.add(edges)

				const ring = new THREE.Mesh(
					new THREE.TorusGeometry(1.72, 0.006, 8, 128),
					new THREE.MeshBasicMaterial({ color: 0xd8b25a, transparent: true, opacity: 0.32 }),
				)
				ring.rotation.x = Math.PI / 2.6
				root.add(ring)

				const outerRing = new THREE.Mesh(
					new THREE.TorusGeometry(2.02, 0.004, 8, 128),
					new THREE.MeshBasicMaterial({ color: 0xf08a3e, transparent: true, opacity: 0.16 }),
				)
				outerRing.rotation.x = Math.PI / 1.8
				outerRing.rotation.y = 0.4
				root.add(outerRing)

				const core = new THREE.Mesh(
					new THREE.SphereGeometry(0.075, 24, 24),
					new THREE.MeshBasicMaterial({ color: 0xffc08a }),
				)
				root.add(core)

				const current = { x: 0, y: 0, z: 7.4 }
				const look = new THREE.Vector3(0, 0, 0)
				const desiredLook = new THREE.Vector3(0, 0, 0)
				let spread = 1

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
					const ease = 1 - Math.exp(-dt * 2.6)
					const target = desired

					current.x += (target.x - current.x) * ease
					current.y += (target.y - current.y) * ease
					current.z += (target.z - current.z) * ease
					spread += (target.spread - spread) * ease

					camera.position.set(current.x, current.y, current.z)
					desiredLook.set(target.x * 0.18, target.y * 0.18, 0)
					look.lerp(desiredLook, ease)
					camera.lookAt(look)

					nodes.forEach((node, index) => {
						node.position.copy(base[index]!).multiplyScalar(spread)
						const halo = node.userData.halo as import('three').Mesh
						halo.position.copy(node.position)
						halo.rotation.y += dt * (index % 2 === 0 ? 0.25 : -0.25)
						halo.rotation.x += dt * 0.12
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
						root.rotation.y += dt * 0.06
						root.rotation.x = Math.sin(now * 0.00018) * 0.04
						ring.rotation.z += dt * 0.08
						outerRing.rotation.z -= dt * 0.05
						core.scale.setScalar(1 + Math.sin(now * 0.0018) * 0.08)
					}

					renderer.render(scene, camera)
					if (!reduced) frame = requestAnimationFrame(renderFrame)
				}

				if (reduced) {
					// Static fallback: point the rig at the current route and paint
					// exactly one frame, with no animation loop.
					const first = targetFor(page.url.pathname)
					current.x = first.x
					current.y = first.y
					current.z = first.z
					spread = first.spread
					camera.position.set(first.x, first.y, first.z)
					renderer.render(scene, camera)
				} else {
					frame = requestAnimationFrame(renderFrame)
				}

				cleanup = () => {
					cancelAnimationFrame(frame)
					window.removeEventListener('resize', resize)
					for (const node of nodes) {
						node.geometry.dispose()
						;(node.material as import('three').Material).dispose()
						const halo = node.userData.halo as import('three').Mesh
						halo.geometry.dispose()
						;(halo.material as import('three').Material).dispose()
					}
					for (const material of nodeMaterials) material.dispose()
					edgeGeometry.dispose()
					;(edges.material as import('three').Material).dispose()
					sealBladeGeometry.dispose()
					sealBladeMaterial.dispose()
					ring.geometry.dispose()
					;(ring.material as import('three').Material).dispose()
					outerRing.geometry.dispose()
					;(outerRing.material as import('three').Material).dispose()
					core.geometry.dispose()
					;(core.material as import('three').Material).dispose()
					renderer.dispose()
					renderer.domElement.remove()
				}
			} catch {
				failed = true
			}
		})()

		return () => {
			disposed = true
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
		opacity: var(--core-presence, 0.62);
		filter: saturate(0.95) blur(0.1px);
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
			radial-gradient(520px 520px at 50% 42%, oklch(0.72 0.17 55 / 0.13), transparent 70%),
			radial-gradient(360px 360px at 62% 58%, oklch(0.7 0.15 85 / 0.09), transparent 70%);
	}

	.core__vignette {
		position: absolute;
		inset: 0;
		background:
			linear-gradient(180deg, var(--background) 0%, transparent 28%, transparent 72%, var(--background) 100%),
			radial-gradient(120% 90% at 50% 40%, transparent 40%, var(--background) 100%);
		opacity: 0.92;
	}

	@media (max-width: 767px) {
		.core__host {
			opacity: calc(var(--core-presence, 0.62) * 0.72);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.core__host {
			opacity: calc(var(--core-presence, 0.62) * 0.85);
		}
	}
</style>
