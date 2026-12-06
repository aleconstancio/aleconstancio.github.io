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
	let size = $state({ w: 880, h: 520 })
	let camera = $state({ x: 0, y: 0, zoom: 1 })
	let panning = $state(false)

	const nodes = $derived.by(() => {
		const count = essays.length
		const radius = Math.max(90, Math.min(size.w, size.h) / 2 - 96)
		return essays.map((essay, index) => {
			const angle = -Math.PI / 2 + (index * Math.PI * 2) / Math.max(1, count)
			return {
				essay,
				x: size.w / 2 + Math.cos(angle) * radius,
				y: size.h / 2 + Math.sin(angle) * radius,
			}
		})
	})

	const edges = $derived.by(() => {
		const pairs: { a: (typeof nodes)[number]; b: (typeof nodes)[number] }[] = []
		for (let i = 0; i < nodes.length; i += 1) {
			for (let j = i + 1; j < nodes.length; j += 1) {
				const a = nodes[i]!
				const b = nodes[j]!
				if (a.essay.linksTo.includes(b.essay.slug) || b.essay.linksTo.includes(a.essay.slug)) {
					pairs.push({ a, b })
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
					<line
						x1={edge.a.x}
						y1={edge.a.y}
						x2={edge.b.x}
						y2={edge.b.y}
						class="lattice__edge"
					/>
				{/each}

				{#each nodes as node, index}
					<a href={`/writing/${node.essay.slug}`} class="lattice__node-link">
						<circle cx={node.x} cy={node.y} r="58" class="lattice__node-halo" />
						<foreignObject x={node.x - 84} y={node.y - 46} width="168" height="92">
							<div class="node">
								<span class="node__index mono">{String(index + 1).padStart(2, '0')}</span>
								<span class="node__title">{node.essay.title}</span>
								<span class="node__minutes mono">{node.essay.minutes} {copy.minRead}</span>
							</div>
						</foreignObject>
					</a>
				{/each}
			</g>
		</svg>
	</div>

	<div class="lattice__mobile">
		<p class="mono lattice__hint lattice__hint--mobile">{copy.mobileHint}</p>
		{#each essays as essay, index}
			<a class="mobile-card" href={`/writing/${essay.slug}`}>
				<span class="mono mobile-card__index">{String(index + 1).padStart(2, '0')}</span>
				<span class="mobile-card__body">
					<span class="mobile-card__title">{essay.title}</span>
					<span class="mobile-card__summary">{essay.summary}</span>
				</span>
				<span class="mono mobile-card__arrow">→</span>
			</a>
		{/each}
	</div>
</div>

<style>
	.lattice {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.lattice__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.6rem;
	}

	.lattice__title {
		margin: 0;
		color: var(--foreground);
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.lattice__tools {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1rem;
	}

	.lattice__hint {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.6rem;
	}

	.lattice__buttons {
		display: flex;
		gap: 0.25rem;
	}

	.lattice__button {
		min-inline-size: 1.8rem;
		min-block-size: 1.8rem;
		padding-inline: 0.4rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		cursor: pointer;
	}

	.lattice__button:hover {
		border-color: var(--primary);
		color: var(--foreground);
	}

	.lattice__button--wide {
		font-size: 0.58rem;
		letter-spacing: 0.03em;
	}

	.lattice__desktop {
		display: none;
		position: relative;
		block-size: clamp(24rem, 52vh, 34rem);
		overflow: hidden;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		background:
			radial-gradient(600px 360px at 50% 50%, oklch(0.72 0.17 55 / 0.06), transparent 70%),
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
		stroke: color-mix(in oklch, var(--primary) 42%, transparent);
		stroke-width: 1;
		stroke-dasharray: 3 5;
	}

	.lattice__node-link {
		cursor: pointer;
	}

	.lattice__node-halo {
		fill: transparent;
		stroke: var(--border-strong);
		stroke-width: 1;
		transition: stroke var(--motion-snap) var(--ease-cybernetic), fill var(--motion-snap);
	}

	.lattice__node-link:hover .lattice__node-halo,
	.lattice__node-link:focus-visible .lattice__node-halo {
		fill: color-mix(in oklch, var(--primary) 10%, transparent);
		stroke: var(--primary);
	}

	.node {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.2rem;
		block-size: 100%;
		padding: 0.4rem;
		border-radius: var(--radius-md);
		text-align: center;
	}

	.node__index {
		color: var(--primary);
		font-size: 0.56rem;
	}

	.node__title {
		display: -webkit-box;
		overflow: hidden;
		line-clamp: 3;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		color: var(--foreground);
		font-family: var(--font-display);
		font-size: 0.84rem;
		font-weight: 500;
		line-height: 1.2;
	}

	.node__minutes {
		color: var(--muted-foreground);
		font-size: 0.52rem;
	}

	.lattice__mobile {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.lattice__hint--mobile {
		margin-block-end: 0.4rem;
	}

	.mobile-card {
		display: grid;
		grid-template-columns: 2rem minmax(0, 1fr) auto;
		align-items: start;
		gap: 0.7rem;
		padding: 0.8rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
		background: var(--surface-0);
		color: inherit;
		text-decoration: none;
	}

	.mobile-card__index {
		color: var(--primary);
		font-size: 0.62rem;
	}

	.mobile-card__body {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.mobile-card__title {
		font-family: var(--font-display);
		font-size: 1rem;
		font-weight: 500;
		line-height: 1.2;
	}

	.mobile-card__summary {
		color: var(--muted-foreground);
		font-size: 0.72rem;
		line-height: 1.5;
	}

	.mobile-card__arrow {
		color: var(--border-strong);
	}

	@media (min-width: 768px) {
		.lattice__desktop {
			display: block;
		}

		.lattice__mobile {
			display: none;
		}
	}
</style>
