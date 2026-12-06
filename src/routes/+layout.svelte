<script lang="ts">
	import '@fontsource-variable/space-grotesk'
	import '@fontsource-variable/inter'
	import '@fontsource-variable/jetbrains-mono'
	import '@fontsource-variable/newsreader'
	import '../app.css'

	import CommandPalette from '$lib/components/CommandPalette.svelte'
	import Footer from '$lib/components/Footer.svelte'
	import PersistentCore from '$lib/components/PersistentCore.svelte'
	import Topbar from '$lib/components/Topbar.svelte'
	import { forge } from '$lib/state.svelte'
	import { installViewTransitions } from '$lib/transitions'
	import { onMount, type Snippet } from 'svelte'

	let { children, data }: { children: Snippet; data: import('./$types').LayoutData } = $props()

	installViewTransitions()

	onMount(() => {
		forge.init()
		document.documentElement.dataset.forgeReady = 'true'
	})

	$effect(() => {
		if (typeof document === 'undefined') return
		document.documentElement.dataset.role = forge.role
	})

	function onKeydown(event: KeyboardEvent): void {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault()
			if (forge.paletteOpen) forge.closePalette()
			else forge.openPalette()
		}
	}

	const copy = $derived(forge.copy)
</script>

<svelte:window onkeydown={onKeydown} />

<svelte:head>
	<title>{copy.meta.title}</title>
	<meta name="description" content={copy.meta.description} />
	<meta property="og:title" content={copy.meta.title} />
	<meta property="og:description" content={copy.meta.description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://aleconstancio.github.io/" />
	<meta name="twitter:card" content="summary_large_image" />
	<link rel="canonical" href="https://aleconstancio.github.io/" />
</svelte:head>

<a class="skip" href="#forge-stage">{forge.lang === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}</a>

<PersistentCore />
<Topbar />

<main id="forge-stage" class="forge-stage" tabindex="-1">
	{@render children()}
</main>

<Footer />
<CommandPalette essays={data.essays} />

<style>
	.forge-stage {
		position: relative;
		z-index: 2;
		min-block-size: calc(100dvh - var(--shell-height));
	}

	.skip {
		position: fixed;
		inset-block-start: 0.75rem;
		inset-inline-start: 0.75rem;
		z-index: 120;
		padding: 0.55rem 0.8rem;
		border: 1px solid var(--primary);
		border-radius: var(--radius-sm);
		background: var(--background);
		color: var(--foreground);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		transform: translateY(-200%);
		transition: transform var(--motion-snap) var(--ease-cybernetic);
	}

	.skip:focus-visible {
		transform: translateY(0);
	}
</style>
