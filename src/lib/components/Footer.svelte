<script lang="ts">
	import { CONTACT } from '$lib/content/profile'
	import { portfolio } from '$lib/state.svelte'

	const copy = $derived(portfolio.copy)
</script>

<footer class="footer unigrid">
	<div class="footer__top">
		<p class="footer__colophon mono">{copy.footer.colophon}</p>
		<nav class="footer__links mono" aria-label={portfolio.lang === 'pt' ? 'Links externos' : 'External links'}>
			<a class="footer__email" href={CONTACT.mailto}>{CONTACT.email}</a>
			<span aria-hidden="true">·</span>
			<a class="wikilink" href={CONTACT.github} target="_blank" rel="noreferrer">GitHub ↗</a>
			<span aria-hidden="true">·</span>
			<a class="wikilink" href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
			<span aria-hidden="true">·</span>
			<a class="wikilink" href={CONTACT.rss} target="_blank" rel="noreferrer">RSS ↗</a>
		</nav>
	</div>

	<div class="footer__bottom mono">
		<div class="footer__pdfs">
			<span>{copy.footer.resumesLabel}</span>
			{#each copy.dossier.tracks as track, idx}
				<span>
					{track.title} (<a class="wikilink" href={track.enHref} download>EN</a>/<a class="wikilink" href={track.ptHref} download>PT</a>)
				</span>
				{#if idx < copy.dossier.tracks.length - 1}
					<span aria-hidden="true">·</span>
				{/if}
			{/each}
		</div>
		<span>{copy.footer.rights}</span>
	</div>
</footer>

<style>
	.footer {
		margin-block-start: clamp(3.5rem, 6vw, 5rem);
		padding-block: 1.5rem 2.25rem;
		border-block-start: 1px solid var(--rule);
		display: grid;
		gap: 0.7rem;
	}

	.footer__top,
	.footer__bottom {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 1.5rem;
		color: var(--muted-foreground);
		font-size: 0.72rem;
	}

	.footer__colophon {
		margin: 0;
	}

	.footer__links,
	.footer__pdfs {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem 0.55rem;
	}

	.footer__email {
		color: var(--foreground);
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, var(--foreground) 32%, transparent);
		text-underline-offset: 0.22em;
		font-weight: 500;
	}

	.footer__email:hover {
		text-decoration-color: var(--foreground);
	}

	@media (max-width: 739px) {
		.footer {
			padding-block-end: calc(2.25rem + 4rem + env(safe-area-inset-bottom, 0px));
		}
	}
</style>
