<script lang="ts">
	import type { EssayMeta } from '$lib/content/essays'
	import { forge } from '$lib/state.svelte'
	import { onMount } from 'svelte'

	interface Props {
		essays: EssayMeta[]
	}

	let { essays }: Props = $props()
	const copy = $derived(forge.copy.writing)

	let host = $state<HTMLDivElement | null>(null)
	let size = $state({ w: 920, h: 480 })
	let camera = $state({ x: 0, y: 0, zoom: 1 })
	let panning = $state(false)
	let hoveredSlug = $state<string | null>(null)

	const NODE_W = 248
	const NODE_H = 116

	const nodes = $derived.by(() => {
		const count = essays.length
		const rx = Math.max(150, Math.min(size.w / 2 - NODE_W / 2 - 36, 300))
		const ry = Math.max(105, Math.min(size.h / 2 - NODE_H / 2 - 28, 155))
		return essays.map((essay, index) => {
			const angle = -Math.PI / 2 + (index * Math.PI * 2) / Math.max(1, count)
			return {
				essay,
				x: size.w / 2 + Math.cos(angle) * rx,
				y: size.h / 2 + Math.sin(angle) * ry,
			}
		})
	})

	const edges = $derived.by(() => {
		const pairs: { a: (typeof nodes)[number]; b: (typeof nodes)[number]; d: string }[] = []
		for (let i = 0; i < nodes.length; i += 1) {
			for (let j = i + 1; j < nodes.length; j += 1) {
				const a = nodes[i]!
				const b = nodes[j]!
				if (a.essay.linksTo.includes(b.essay.slug) || b.essay.linksTo.includes(a.essay.slug)) {
					const mx = (a.x + b.x) / 2
					const my = (a.y + b.y) / 2
					const cx = mx + (size.w / 2 - mx) * 0.25
					const cy = my + (size.h / 2 - my) * 0.25
					pairs.push({ a, b, d: `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}` })
				}
			}
		}
		return pairs
	})

	const transform = $derived(`translate(${camera.x} ${camera.y}) scale(${camera.zoom})`)

	function clampZoom(value: number): number {
		return Math.min(3, Math.max(0.45, Math.round(value * 1000) / 1000))
	}

	function zoomAt(next: number, focal: { x: number; y: number }): void {
		const value = clampZoom(next)
		if (value === camera.zoom) return
		const worldX = (focal.x - camera.x) / camera.zoom
		const worldY = (focal.y - camera.y) / camera.zoom
		camera = {
			x: focal.x - worldX * value,
			y: focal.y - worldY * value,
			zoom: value,
		}
	}

	function onWheel(event: WheelEvent): void {
		event.preventDefault()
		const rect = host?.getBoundingClientRect()
		const focal = {
			x: event.clientX - (rect?.left ?? 0),
			y: event.clientY - (rect?.top ?? 0),
		}
		zoomAt(camera.zoom * (event.deltaY < 0 ? 1.08 : 1 / 1.08), focal)
	}

	let pointer: { x: number; y: number; panX: number; panY: number } | null = null

	function onPointerDown(event: PointerEvent): void {
		if (event.button !== 0) return
		const target = event.target as Element | null
		if (target?.closest('a, button')) return
		pointer = { x: event.clientX, y: event.clientY, panX: camera.x, panY: camera.y }
		panning = true
		;(event.currentTarget as Element).setPointerCapture?.(event.pointerId)
	}

	function onPointerMove(event: PointerEvent): void {
		if (!pointer) return
		camera = {
			...camera,
			x: pointer.panX + (event.clientX - pointer.x),
			y: pointer.panY + (event.clientY - pointer.y),
		}
	}

	function onPointerUp(event: PointerEvent): void {
		pointer = null
		panning = false
		;(event.currentTarget as Element).releasePointerCapture?.(event.pointerId)
	}

	function fit(): void {
		camera = { x: 0, y: 0, zoom: 1 }
	}

	function zoomBy(delta: number): void {
		zoomAt(camera.zoom * delta, { x: size.w / 2, y: size.h / 2 })
	}

	function isEdgeActive(edge: (typeof edges)[number]): boolean {
		if (!hoveredSlug) return false
		return edge.a.essay.slug === hoveredSlug || edge.b.essay.slug === hoveredSlug
	}

	onMount(() => {
		if (!host) return
		const observer = new ResizeObserver((entries) => {
			const rect = entries[0]?.contentRect
			if (!rect || rect.width <= 0 || rect.height <= 0) return
			const changed =
				Math.abs(rect.width - size.w) > 2 || Math.abs(rect.height - size.h) > 2
			size = { w: Math.round(rect.width), h: Math.round(rect.height) }
			if (changed) fit()
		})
		observer.observe(host)
		return () => observer.disconnect()
	})
</script>

<div class="lattice">
	<div class="lattice__head">
		<p class="mono lattice__title">{copy.graphTitle}</p>
		<div class="lattice__tools">
			<p class="mono lattice__hint">{copy.graphHint}</p>
			<div class="lattice__buttons">
				<button type="button" class="lattice__button" onclick={() => zoomBy(1 / 1.15)} aria-label={copy.zoomOut}>
					−
				</button>
				<button type="button" class="lattice__button lattice__button--wide" onclick={fit}>
					{copy.fitView}
				</button>
				<button type="button" class="lattice__button" onclick={() => zoomBy(1.15)} aria-label={copy.zoomIn}>
					+
				</button>
			</div>
		</div>
	</div>

	<div
		class="lattice__desktop"
		bind:this={host}
		data-lattice
		data-zoom={camera.zoom}
		data-panning={panning ? 'true' : 'false'}
		role="presentation"
		onwheel={onWheel}
		onpointerdown={onPointerDown}
		onpointermove={onPointerMove}
		onpointerup={onPointerUp}
		onpointercancel={onPointerUp}
		ondblclick={fit}
	>
		<svg class="lattice__svg" width={size.w} height={size.h} aria-label={copy.graphTitle}>
			<g transform={transform}>
				{#each edges as edge}
					<path
						d={edge.d}
						class="lattice__edge"
						class:lattice__edge--active={isEdgeActive(edge)}
					/>
				{/each}

				{#each nodes as node, index}
					<a
						href={`/writing/${node.essay.slug}`}
						class="lattice__node-link"
						onmouseenter={() => (hoveredSlug = node.essay.slug)}
						onmouseleave={() => (hoveredSlug = null)}
						onfocus={() => (hoveredSlug = node.essay.slug)}
						onblur={() => (hoveredSlug = null)}
					>
						<foreignObject
							x={node.x - NODE_W / 2}
							y={node.y - NODE_H / 2}
							width={NODE_W}
							height={NODE_H}
						>
							<div class="node" data-active={hoveredSlug === node.essay.slug}>
								<div class="node__top">
									<span class="node__index mono">{String(index + 1).padStart(2, '0')}</span>
									<span class="node__minutes mono">{node.essay.minutes} {copy.minRead}</span>
								</div>
								<span class="node__title">{node.essay.title}</span>
							</div>
						</foreignObject>
					</a>
				{/each}
			</g>
		</svg>
	</div>
</div>

<style>
	.lattice {
		display: none;
		flex-direction: column;
		gap: 0.7rem;
	}

	.lattice__head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.6rem;
	}

	.lattice__title {
		margin: 0;
		color: var(--foreground);
		font-size: 0.75rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.lattice__tools {
		display: none;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem 1rem;
	}

	.lattice__hint {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.72rem;
	}

	.lattice__buttons {
		display: flex;
		gap: 0.3rem;
	}

	.lattice__button {
		min-inline-size: 2rem;
		min-block-size: 2rem;
		padding-inline: 0.5rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		cursor: pointer;
		transition: border-color var(--motion-snap), color var(--motion-snap);
	}

	.lattice__button:hover {
		border-color: var(--primary);
		color: var(--foreground);
	}

	.lattice__button--wide {
		font-size: 0.7rem;
		letter-spacing: 0.03em;
	}

	.lattice__desktop {
		display: none;
		position: relative;
		block-size: clamp(26rem, 50vh, 32rem);
		overflow: hidden;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		background:
			radial-gradient(600px 320px at 50% 50%, oklch(0.72 0.17 55 / 0.05), transparent 70%),
			var(--surface-0);
		cursor: grab;
		touch-action: none;
	}

	.lattice__desktop[data-panning='true'] {
		cursor: grabbing;
	}

	.lattice__svg {
		position: absolute;
		inset: 0;
		display: block;
	}

	.lattice__edge {
		fill: none;
		stroke: color-mix(in oklch, var(--border-strong) 55%, transparent);
		stroke-width: 1.25;
		stroke-dasharray: 4 4;
		transition: stroke var(--motion-snap) var(--ease-cybernetic), stroke-width var(--motion-snap);
	}

	.lattice__edge--active {
		stroke: var(--primary);
		stroke-width: 1.75;
		stroke-dasharray: none;
	}

	.lattice__node-link {
		cursor: pointer;
		text-decoration: none;
	}

	.node {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.45rem;
		block-size: 100%;
		padding: 0.9rem 1rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		background: color-mix(in oklch, var(--surface-1) 92%, var(--surface-0));
		transition:
			border-color var(--motion-snap) var(--ease-cybernetic),
			background-color var(--motion-snap) var(--ease-cybernetic);
	}

	.lattice__node-link:hover .node,
	.lattice__node-link:focus-visible .node,
	.node[data-active='true'] {
		border-color: var(--primary);
		background: var(--surface-2);
	}

	.node__top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.node__index {
		color: var(--primary);
		font-size: 0.7rem;
	}

	.node__minutes {
		color: var(--muted-foreground);
		font-size: 0.6875rem;
	}

	.node__title {
		display: -webkit-box;
		overflow: hidden;
		line-clamp: 3;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		color: var(--foreground);
		font-family: var(--font-display);
		font-size: 0.94rem;
		font-weight: 500;
		line-height: 1.25;
	}

	@media (min-width: 768px) {
		.lattice {
			display: flex;
		}

		.lattice__tools {
			display: flex;
		}

		.lattice__desktop {
			display: block;
		}
	}
</style>
