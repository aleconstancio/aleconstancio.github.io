<script lang="ts">
	import {
		apca,
		contrastTier,
		oklchToCss,
		oklchToHex,
		wcagRatio,
		type Oklch,
	} from '$lib/contrast'
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy.modules.mycelium)

	let fg = $state<Oklch>({ l: 0.96, c: 0.01, h: 60 })
	let bg = $state<Oklch>({ l: 0.16, c: 0.02, h: 40 })

	const fgCss = $derived(oklchToCss(fg))
	const bgCss = $derived(oklchToCss(bg))
	const lc = $derived(apca(fg, bg))
	const tier = $derived(contrastTier(lc))
	const ratio = $derived(wcagRatio(fg, bg))

	const presets: { name: string; color: Oklch }[] = [
		{ name: 'foreground', color: { l: 0.96, c: 0.01, h: 60 } },
		{ name: 'primary', color: { l: 0.72, c: 0.17, h: 55 } },
		{ name: 'accent', color: { l: 0.7, c: 0.15, h: 85 } },
		{ name: 'muted', color: { l: 0.6783, c: 0.0133, h: 49.58 } },
	]

	function setForeground(color: Oklch): void {
		fg = { ...color }
	}

	function rating(value: number): 'pass' | 'fail' {
		return Math.abs(lc) >= value ? 'pass' : 'fail'
	}
</script>

<div class="probe">
	<header class="probe__head">
		<div>
			<p class="mono probe__tagline">{copy.tagline}</p>
			<h3 class="probe__title">{copy.label}</h3>
		</div>
		<span class="chip">OKLCH · APCA</span>
	</header>

	<p class="probe__desc">{copy.description}</p>

	<div class="probe__grid">
		<div class="probe__controls">
			<div class="probe__swatch" style:color={fgCss} style:background={bgCss}>
				<p class="probe__preview-label mono">{copy.preview}</p>
				<p class="probe__preview-text">
					The interface is a promise about state.
				</p>
				<p class="probe__preview-small">A interface é uma promessa sobre estado.</p>
			</div>

			<div class="probe__presets">
				{#each presets as preset}
					<button
						type="button"
						class="probe__preset"
						style:--preset={oklchToCss(preset.color)}
						onclick={() => setForeground(preset.color)}
					>
						<span class="probe__preset-dot"></span>
						{preset.name}
					</button>
				{/each}
			</div>

			<fieldset class="channels">
				<legend class="channels__legend mono">{copy.foreground} · {oklchToHex(fg)}</legend>
				<label class="channel">
					<span>{copy.lightness}</span>
					<input type="range" min="0" max="1" step="0.005" bind:value={fg.l} />
					<output class="mono">{fg.l.toFixed(2)}</output>
				</label>
				<label class="channel">
					<span>{copy.chroma}</span>
					<input type="range" min="0" max="0.37" step="0.005" bind:value={fg.c} />
					<output class="mono">{fg.c.toFixed(3)}</output>
				</label>
				<label class="channel">
					<span>{copy.hue}</span>
					<input type="range" min="0" max="360" step="1" bind:value={fg.h} />
					<output class="mono">{fg.h.toFixed(0)}</output>
				</label>
			</fieldset>

			<fieldset class="channels">
				<legend class="channels__legend mono">{copy.background} · {oklchToHex(bg)}</legend>
				<label class="channel">
					<span>{copy.lightness}</span>
					<input type="range" min="0" max="1" step="0.005" bind:value={bg.l} />
					<output class="mono">{bg.l.toFixed(2)}</output>
				</label>
				<label class="channel">
					<span>{copy.chroma}</span>
					<input type="range" min="0" max="0.37" step="0.005" bind:value={bg.c} />
					<output class="mono">{bg.c.toFixed(3)}</output>
				</label>
				<label class="channel">
					<span>{copy.hue}</span>
					<input type="range" min="0" max="360" step="1" bind:value={bg.h} />
					<output class="mono">{bg.h.toFixed(0)}</output>
				</label>
			</fieldset>
		</div>

		<div class="probe__readout">
			<div class="readout">
				<span class="readout__label mono">{copy.apca}</span>
				<span class="readout__value mono" data-tier={tier}>{lc.toFixed(1)}</span>
			</div>
			<div class="readout">
				<span class="readout__label mono">{copy.ratio}</span>
				<span class="readout__value mono">{ratio.toFixed(2)}:1</span>
			</div>

			<ul class="tiers">
				<li data-state={rating(75)}>
					<span>{copy.body}</span>
					<span class="mono">Lc 75 · {rating(75) === 'pass' ? copy.pass : copy.fail}</span>
				</li>
				<li data-state={rating(60)}>
					<span>{copy.large}</span>
					<span class="mono">Lc 60 · {rating(60) === 'pass' ? copy.pass : copy.fail}</span>
				</li>
				<li data-state={rating(45)}>
					<span>{copy.ui}</span>
					<span class="mono">Lc 45 · {rating(45) === 'pass' ? copy.pass : copy.fail}</span>
				</li>
			</ul>

			<p class="probe__note mono">{copy.note}</p>
		</div>
	</div>
</div>

<style>
	.probe {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.probe__head {
		display: flex;
		flex-wrap: wrap;
		align-items: start;
		justify-content: space-between;
		gap: 1rem;
	}

	.probe__tagline {
		margin: 0;
		color: var(--info);
		font-size: 0.62rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.probe__title {
		margin: 0.3rem 0 0;
		font-family: var(--font-display);
		font-size: 1.9rem;
		font-weight: 500;
		letter-spacing: -0.03em;
	}

	.probe__desc {
		margin: 0;
		max-inline-size: 62ch;
		color: var(--muted-foreground);
		font-size: 0.85rem;
		line-height: 1.6;
	}

	.probe__grid {
		display: grid;
		gap: 1rem;
	}

	.probe__controls,
	.probe__readout {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
		padding: 1rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		background: var(--surface-0);
	}

	.probe__swatch {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding: 1.1rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
	}

	.probe__preview-label {
		margin: 0;
		font-size: 0.58rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		opacity: 0.7;
	}

	.probe__preview-text {
		margin: 0.2rem 0 0;
		font-family: var(--font-display);
		font-size: 1.15rem;
		font-weight: 500;
		line-height: 1.3;
	}

	.probe__preview-small {
		margin: 0;
		font-size: 0.72rem;
		line-height: 1.5;
		opacity: 0.85;
	}

	.probe__presets {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}

	.probe__preset {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.3rem 0.5rem;
		border: 1px solid var(--border-subtle);
		border-radius: 999px;
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.6rem;
		cursor: pointer;
	}

	.probe__preset:hover {
		border-color: var(--border-strong);
		color: var(--foreground);
	}

	.probe__preset-dot {
		inline-size: 0.6rem;
		block-size: 0.6rem;
		border-radius: 50%;
		background: var(--preset);
	}

	.channels {
		display: grid;
		gap: 0.5rem;
		margin: 0;
		padding: 0.7rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
	}

	.channels__legend {
		padding-inline: 0.3rem;
		color: var(--muted-foreground);
		font-size: 0.6rem;
	}

	.channel {
		display: grid;
		grid-template-columns: 4.5rem minmax(0, 1fr) 3rem;
		align-items: center;
		gap: 0.5rem;
		color: var(--muted-foreground);
		font-size: 0.65rem;
	}

	.channel input {
		accent-color: var(--primary);
		inline-size: 100%;
	}

	.channel output {
		color: var(--foreground);
		font-size: 0.62rem;
		text-align: end;
	}

	.readout {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding-block-end: 0.6rem;
		border-block-end: 1px solid var(--rule);
	}

	.readout__label {
		color: var(--muted-foreground);
		font-size: 0.62rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.readout__value {
		font-family: var(--font-display);
		font-size: 2rem;
		letter-spacing: -0.04em;
		line-height: 1;
	}

	.readout__value[data-tier='body'] {
		color: var(--success);
	}

	.readout__value[data-tier='large'] {
		color: var(--accent);
	}

	.readout__value[data-tier='ui'] {
		color: var(--warning);
	}

	.readout__value[data-tier='fail'] {
		color: var(--destructive);
	}

	.tiers {
		display: grid;
		gap: 0.3rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.tiers li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.4rem 0.5rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		color: var(--muted-foreground);
		font-size: 0.68rem;
	}

	.tiers li[data-state='pass'] {
		border-color: color-mix(in oklch, var(--success) 55%, var(--border-subtle));
		color: var(--foreground);
	}

	.tiers li .mono {
		font-size: 0.6rem;
	}

	.tiers li[data-state='pass'] .mono {
		color: var(--success);
	}

	.probe__note {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.6rem;
		line-height: 1.6;
	}

	@media (min-width: 760px) {
		.probe__grid {
			grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
		}
	}
</style>
