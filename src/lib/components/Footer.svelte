<script lang="ts">
	import Seal from '$lib/brand/Seal.svelte'
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy)
</script>

<footer class="footer">
	<div class="footer__inner unigrid">
		<div class="footer__left">
			<div class="footer__brand">
				<Seal size={20} monochrome title="Alexandre Constancio" />
				<span class="footer__name">Alexandre Constancio</span>
			</div>
			<p class="footer__meta mono">
				<span>{copy.footer.location}</span>
				<span>·</span>
				<span>{copy.footer.education}</span>
				<span>·</span>
				<span>{copy.footer.languages}</span>
			</p>
		</div>

		<nav class="footer__links" aria-label={forge.lang === 'pt' ? 'Contato assíncrono' : 'Asynchronous contact'}>
			<a href="mailto:alexandreconstancio14@gmail.com">alexandreconstancio14@gmail.com</a>
			<a href="https://github.com/aleconstancio" target="_blank" rel="noreferrer">GitHub ↗</a>
			<a href="https://www.linkedin.com/in/alexandreconstancio/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
			<a href="/rss.xml" target="_blank" rel="noreferrer">RSS ↗</a>
		</nav>
	</div>
	<p class="footer__rights unigrid mono">{copy.footer.rights}</p>
</footer>

<style>
	.footer {
		margin-block-start: clamp(4rem, 7vw, 6rem);
		padding-block: 2rem 1.8rem;
		border-block-start: 1px solid var(--rule);
		background: var(--surface-1);
	}

	.footer__inner {
		display: flex;
		flex-wrap: wrap;
		align-items: start;
		justify-content: space-between;
		gap: 1.5rem 2.5rem;
	}

	.footer__brand {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		color: var(--foreground);
	}

	.footer__name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.footer__meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 0.6rem;
		margin: 0.55rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.74rem;
	}

	.footer__links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem 1.25rem;
		font-size: 0.86rem;
	}

	.footer__links a {
		color: var(--accent-blue);
		text-decoration: none;
	}

	.footer__links a:hover {
		text-decoration: underline;
	}

	.footer__rights {
		margin: 1.4rem auto 0;
		color: var(--muted-foreground);
		font-size: 0.72rem;
	}
</style>
