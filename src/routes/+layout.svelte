<script lang="ts">
	import { page } from '$app/state'
	import '@fontsource-variable/inter'
	import '@fontsource-variable/jetbrains-mono'
	import '@fontsource-variable/newsreader/opsz.css'
	import '@fontsource-variable/newsreader/opsz-italic.css'
	import '../app.css'

	import CommandPalette from '$lib/components/CommandPalette.svelte'
	import Footer from '$lib/components/Footer.svelte'
	import Topbar from '$lib/components/Topbar.svelte'
	import WikilinkPreview from '$lib/components/WikilinkPreview.svelte'
	import { SITE_ORIGIN } from '$lib/content/profile'
	import { portfolio } from '$lib/state.svelte'
	import { installViewTransitions } from '$lib/transitions'
	import { onMount, type Snippet } from 'svelte'

	let { children, data }: { children: Snippet; data: import('./$types').LayoutData } = $props()

	const canonicalHref = $derived.by(() => {
		const normalized = page.url.pathname.replace(/\/$/, '') || '/'
		if (
			normalized === '/work' ||
			normalized === '/modules' ||
			normalized === '/writing' ||
			normalized.startsWith('/writing/') ||
			normalized === '/dossier'
		) {
			return null
		}
		return `${SITE_ORIGIN}${page.url.pathname}`
	})

	installViewTransitions()

	onMount(() => {
		portfolio.init()
		document.documentElement.dataset.portfolioReady = 'true'
	})

	function onKeydown(event: KeyboardEvent): void {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault()
			if (portfolio.paletteOpen) portfolio.closePalette()
			else portfolio.openPalette()
		}
	}

	const copy = $derived(portfolio.copy)
</script>

<svelte:window onkeydown={onKeydown} />

<svelte:head>
	<title>{copy.meta.title}</title>
	<meta name="description" content={copy.meta.description} />
	<meta property="og:title" content={copy.meta.title} />
	<meta property="og:description" content={copy.meta.description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={canonicalHref ?? `${SITE_ORIGIN}/`} />
	{#if canonicalHref}
		<link rel="canonical" href={canonicalHref} />
	{/if}
</svelte:head>

<a class="skip" href="#portfolio-stage">{portfolio.lang === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}</a>

<Topbar />

<main id="portfolio-stage" class="portfolio-stage" tabindex="-1">
	{@render children()}
</main>

<Footer />
<CommandPalette essays={data.essays} />
<WikilinkPreview essays={data.essays} />

<style>
	.portfolio-stage {
		position: relative;
		min-block-size: calc(100dvh - var(--shell-height));
		background: var(--background);
	}

	.skip {
		position: fixed;
		inset-block-start: -4rem;
		inset-inline-start: 0.75rem;
		z-index: 120;
		padding: 0.5rem 0.8rem;
		border: 1px solid var(--primary);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: var(--foreground);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		opacity: 0;
		pointer-events: none;
		transition:
			inset-block-start var(--motion-snap) var(--ease-technical),
			opacity var(--motion-snap) var(--ease-technical);
	}

	.skip:focus-visible {
		inset-block-start: 0.75rem;
		opacity: 1;
		pointer-events: auto;
	}
</style>
