<script lang="ts">
	import Seal from '$lib/brand/Seal.svelte'
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy)
</script>

<footer class="footer">
	<div class="footer__inner">
		<div class="footer__brand">
			<Seal size={26} title="Constancio seal" />
			<div>
				<p class="footer__name">CONSTANCIO</p>
				<p class="footer__note">{copy.footer.note}</p>
			</div>
		</div>

		<div class="footer__meta">
			<span class="mono">{copy.footer.built}</span>
			<a href="https://github.com/aleconstancio/magi" target="_blank" rel="noreferrer">MAGI ↗</a>
			<a href="https://github.com/aleconstancio/probat" target="_blank" rel="noreferrer">Probat ↗</a>
			<a href="mailto:alexandreconstancio14@gmail.com">Email ↗</a>
			<a href="https://www.linkedin.com/in/alexandreconstancio/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
		</div>
	</div>
	<p class="footer__rights mono">{copy.footer.rights}</p>
</footer>

<style>
	.footer {
		position: relative;
		z-index: 2;
		margin-block-start: 6rem;
		padding-block: 2.5rem 1.5rem;
		border-block-start: 1px solid var(--rule);
		background: color-mix(in oklch, var(--background) 88%, transparent);
	}

	.footer__inner {
		display: flex;
		flex-wrap: wrap;
		align-items: start;
		justify-content: space-between;
		gap: 2rem;
		inline-size: min(100% - 2 * var(--page-gutter), 80rem);
		margin-inline: auto;
	}

	.footer__brand {
		display: flex;
		align-items: start;
		gap: 0.8rem;
		max-inline-size: 34rem;
	}

	.footer__name {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.16em;
	}

	.footer__note {
		margin: 0.35rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.78rem;
		line-height: 1.5;
	}

	.footer__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem 1.1rem;
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.68rem;
	}

	.footer__meta a {
		text-decoration: none;
	}

	.footer__meta a:hover {
		color: var(--primary);
	}

	.footer__rights {
		inline-size: min(100% - 2 * var(--page-gutter), 80rem);
		margin: 2rem auto 0;
		color: var(--muted-foreground);
		font-size: 0.62rem;
		letter-spacing: 0.08em;
	}
</style>
