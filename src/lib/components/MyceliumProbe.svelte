<script lang="ts">
	import {
		apca,
		contrastTier,
		oklchToCss,
		oklchToHex,
		wcagRatio,
		type Oklch,
	} from '$lib/contrast'
	import { portfolio } from '$lib/state.svelte'

	const copy = $derived(portfolio.copy.projects.mycelium)

	const DEFAULT_FG: Oklch = { l: 0.18, c: 0.015, h: 260 }
	const DEFAULT_BG: Oklch = { l: 0.98, c: 0.005, h: 95 }

	let fg = $state<Oklch>({ ...DEFAULT_FG })
	let bg = $state<Oklch>({ ...DEFAULT_BG })

	const fgCss = $derived(oklchToCss(fg))
	const bgCss = $derived(oklchToCss(bg))
	const lc = $derived(apca(fg, bg))
	const tier = $derived(contrastTier(lc))
	const ratio = $derived(wcagRatio(fg, bg))

	const presets: { name: string; color: Oklch }[] = [
		{ name: 'obsidian ink', color: { l: 0.18, c: 0.015, h: 260 } },
		{ name: 'blueprint cobalt', color: { l: 0.44, c: 0.19, h: 262 } },
		{ name: 'signal orange', color: { l: 0.56, c: 0.18, h: 36 } },
		{ name: 'graphite', color: { l: 0.46, c: 0.018, h: 265 } },
	]

	function setForeground(color: Oklch): void {
		fg = { ...color }
	}

	function reset(): void {
		fg = { ...DEFAULT_FG }
		bg = { ...DEFAULT_BG }
	}

	function isPresetActive(color: Oklch): boolean {
		return (
			Math.abs(fg.l - color.l) < 0.004 &&
			Math.abs(fg.c - color.c) < 0.004 &&
			Math.abs(fg.h - color.h) < 1
		)
	}

	function rating(value: number): 'pass' | 'fail' {
		return Math.abs(lc) >= value ? 'pass' : 'fail'
	}
</script>

<div class="probe">
	<div class="probe__head">
		<span class="probe__title mono">{copy.label}</span>
		<button type="button" class="probe__reset mono" onclick={reset}>{portfolio.copy.actions.reset}</button>
	</div>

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
						class:probe__preset--active={isPresetActive(preset.color)}
						style:--preset={oklchToCss(preset.color)}
						onclick={() => setForeground(preset.color)}
					>
						<span class="probe__preset-dot"></span>
						{preset.name}
					</button>
				{/each}
			</div>

			<fieldset class="channels">
				<legend class="channels__legend">{copy.foreground} · <span class="mono">{oklchToHex(fg)}</span></legend>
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
				<legend class="channels__legend">{copy.background} · <span class="mono">{oklchToHex(bg)}</span></legend>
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
				<span class="readout__label">{copy.apca}</span>
				<span class="readout__value mono" data-tier={tier}>{lc.toFixed(1)}</span>
			</div>
			<div class="readout">
				<span class="readout__label">{copy.ratio}</span>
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
		gap: 0.95rem;
	}

	.probe__head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
	}

	.probe__title {
		color: var(--accent-blue);
		font-size: 0.78rem;
		font-weight: 600;
	}

	.probe__reset {
		padding: 0.25rem 0.6rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: var(--muted-foreground);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.probe__reset:hover {
		border-color: var(--accent-blue);
		color: var(--foreground);
	}

	.probe__grid {
		display: grid;
		gap: 1rem;
	}

	.probe__controls,
	.probe__readout {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		padding: 1.15rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--background);
	}

	.probe__swatch {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding: 1.1rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
	}

	.probe__preview-label {
		margin: 0;
		font-size: 0.7rem;
		opacity: 0.75;
	}

	.probe__preview-text {
		margin: 0.1rem 0 0;
		font-size: 1.15rem;
		font-weight: 600;
		line-height: 1.3;
	}

	.probe__preview-small {
		margin: 0;
		font-size: 0.85rem;
		opacity: 0.88;
	}

	.probe__presets {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.probe__preset {
		display: inline-flex;
		align-items: center;
		gap: 0.38rem;
		padding: 0.28rem 0.6rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.probe__preset:hover,
	.probe__preset--active {
		border-color: var(--accent-blue);
		color: var(--foreground);
	}

	.probe__preset-dot {
		inline-size: 0.62rem;
		block-size: 0.62rem;
		border-radius: 2px;
		background: var(--preset);
	}

	.channels {
		display: grid;
		gap: 0.5rem;
		margin: 0;
		padding: 0.8rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
	}

	.channels__legend {
		padding-inline: 0.3rem;
		color: var(--muted-foreground);
		font-size: 0.76rem;
	}

	.channel {
		display: grid;
		grid-template-columns: 5.5rem minmax(0, 1fr) 3.2rem;
		align-items: center;
		gap: 0.6rem;
		color: var(--muted-foreground);
		font-size: 0.8rem;
	}

	.channel input[type='range'] {
		appearance: none;
		inline-size: 100%;
		block-size: 0.28rem;
		border-radius: 2px;
		background: var(--border);
		cursor: pointer;
	}

	.channel input[type='range']::-webkit-slider-thumb {
		appearance: none;
		inline-size: 0.85rem;
		block-size: 0.85rem;
		border: 1.5px solid var(--background);
		border-radius: 2px;
		background: var(--accent-blue);
	}

	.channel input[type='range']::-moz-range-thumb {
		inline-size: 0.85rem;
		block-size: 0.85rem;
		border: 1.5px solid var(--background);
		border-radius: 2px;
		background: var(--accent-blue);
	}

	.channel output {
		color: var(--foreground);
		font-size: 0.76rem;
		text-align: end;
	}

	.readout {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding-block-end: 0.7rem;
		border-block-end: 1px solid var(--rule);
	}

	.readout__label {
		color: var(--muted-foreground);
		font-size: 0.84rem;
		font-weight: 500;
	}

	.readout__value {
		font-size: 2rem;
		font-weight: 600;
		letter-spacing: -0.03em;
		line-height: 1;
	}

	.readout__value[data-tier='body'] {
		color: var(--success);
	}

	.readout__value[data-tier='large'] {
		color: var(--accent-blue);
	}

	.readout__value[data-tier='ui'] {
		color: var(--primary);
	}

	.readout__value[data-tier='fail'] {
		color: var(--destructive);
	}

	.tiers {
		display: grid;
		gap: 0.4rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.tiers li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.55rem 0.7rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-size: 0.84rem;
	}

	.tiers li[data-state='pass'] {
		border-color: var(--success);
		color: var(--foreground);
	}

	.tiers li .mono {
		font-size: 0.76rem;
	}

	.tiers li[data-state='pass'] .mono {
		color: var(--success);
	}

	.probe__note {
		margin: auto 0 0;
		padding-block-start: 0.75rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.74rem;
		line-height: 1.5;
	}

	@media (min-width: 820px) {
		.probe__grid {
			grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
		}
	}
</style>
