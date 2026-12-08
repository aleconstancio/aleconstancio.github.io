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

		<nav class="footer__meta" aria-label={forge.lang === 'pt' ? 'Links externos' : 'External links'}>
			<span class="mono">{copy.footer.built}</span>
			<a href="https://github.com/aleconstancio" target="_blank" rel="noreferrer">GitHub ↗</a>
			<a href="https://github.com/aleconstancio/magi" target="_blank" rel="noreferrer">MAGI ↗</a>
			<a href="https://github.com/aleconstancio/probat" target="_blank" rel="noreferrer">Probat ↗</a>
			<a href="mailto:alexandreconstancio14@gmail.com">Email ↗</a>
			<a href="https://www.linkedin.com/in/alexandreconstancio/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
			<a href="/rss.xml" target="_blank" rel="noreferrer">RSS ↗</a>
		</nav>
	</div>
	<p class="footer__rights mono">{copy.footer.rights}</p>
</footer>

<style>
	.footer {
		position: relative;
		z-index: 2;
		margin-block-start: clamp(4.5rem, 8vw, 6.5rem);
		padding-block: 2.5rem 2rem;
		border-block-start: 1px solid var(--rule);
		background: color-mix(in oklch, var(--background) 92%, transparent);
	}

	.footer__inner {
		display: flex;
		flex-wrap: wrap;
		align-items: start;
		justify-content: space-between;
		gap: 1.8rem 2.5rem;
		inline-size: min(100% - 2 * var(--page-gutter), 80rem);
		margin-inline: auto;
	}

	.footer__brand {
		display: flex;
		align-items: start;
		gap: 0.85rem;
		max-inline-size: 32rem;
	}

	.footer__name {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.78rem;
		font-weight: 600;
		letter-spacing: 0.16em;
	}

	.footer__note {
		margin: 0.35rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.footer__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem 1.25rem;
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.75rem;
	}

	.footer__meta a {
		text-decoration: none;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.footer__meta a:hover {
		color: var(--primary);
	}

	.footer__rights {
		inline-size: min(100% - 2 * var(--page-gutter), 80rem);
		margin: 2rem auto 0;
		color: var(--muted-foreground);
		font-size: 0.72rem;
		letter-spacing: 0.06em;
	}
</style>
