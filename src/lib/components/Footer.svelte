<script lang="ts">
	import Seal from '$lib/brand/Seal.svelte'
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy)
</script>

<footer class="footer">
	<div class="footer__inner">
		<div class="footer__brand">
			<Seal size={22} title="Alexandre Constancio" />
			<span class="footer__name">Alexandre Constancio</span>
			<span class="footer__dot" aria-hidden="true">·</span>
			<span class="footer__loc">{copy.footer.location}</span>
		</div>

		<nav class="footer__meta" aria-label={forge.lang === 'pt' ? 'Links externos' : 'External links'}>
			<a href="https://github.com/aleconstancio" target="_blank" rel="noreferrer">GitHub ↗</a>
			<a href="https://www.linkedin.com/in/alexandreconstancio/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
			<a href="mailto:alexandreconstancio14@gmail.com">Email ↗</a>
			<a href="https://github.com/aleconstancio/magi" target="_blank" rel="noreferrer">MAGI ↗</a>
			<a href="https://github.com/aleconstancio/probat" target="_blank" rel="noreferrer">Probat ↗</a>
			<a href="/rss.xml" target="_blank" rel="noreferrer">RSS ↗</a>
		</nav>
	</div>
	<p class="footer__rights">{copy.footer.rights}</p>
</footer>

<style>
	.footer {
		position: relative;
		z-index: 2;
		margin-block-start: clamp(4.5rem, 8vw, 6.5rem);
		padding-block: 2.2rem 2rem;
		border-block-start: 1px solid var(--rule);
		background: var(--background);
	}

	.footer__inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.2rem 2rem;
		inline-size: min(100% - 2 * var(--page-gutter), 78rem);
		margin-inline: auto;
	}

	.footer__brand {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
		font-size: 0.875rem;
	}

	.footer__name {
		font-weight: 500;
		color: var(--foreground);
	}

	.footer__dot,
	.footer__loc {
		color: var(--muted-foreground);
	}

	.footer__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem 1.25rem;
		color: var(--muted-foreground);
		font-size: 0.85rem;
	}

	.footer__meta a {
		text-decoration: none;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.footer__meta a:hover {
		color: var(--primary);
	}

	.footer__rights {
		inline-size: min(100% - 2 * var(--page-gutter), 78rem);
		margin: 1.25rem auto 0;
		color: var(--muted-foreground);
		font-size: 0.78rem;
	}
</style>
