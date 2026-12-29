<script lang="ts">
	import { page } from '$app/state'
	import Seal from '$lib/brand/Seal.svelte'
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy)
	const isPt = $derived(forge.lang === 'pt')
	let menuOpen = $state(false)
	let navEl = $state<HTMLElement | null>(null)
	let inkStyle = $state('')

	const links = $derived([
		{ href: '/', label: copy.nav.home },
		{ href: '/projetos', label: copy.nav.projects },
		{ href: '/ensaios', label: copy.nav.essays },
	])

	$effect(() => {
		page.url.pathname
		menuOpen = false
		if (!navEl) return
		const active = navEl.querySelector<HTMLAnchorElement>('.nav__link--active')
		if (!active) {
			inkStyle = 'opacity:0'
			return
		}
		inkStyle = `width:${Math.max(0, active.offsetWidth - 16)}px;transform:translateX(${active.offsetLeft + 8}px);opacity:1`
	})

	function isActive(href: string): boolean {
		const path = page.url.pathname.replace(/\/$/, '') || '/'
		if (href === '/') return path === '/'
		return path === href || path.startsWith(`${href}/`)
	}

	function onKeydown(event: KeyboardEvent): void {
		if (event.key === 'Escape' && menuOpen) {
			menuOpen = false
		}
	}
</script>

<svelte:window onkeydown={onKeydown} />

<header class="topbar">
	<div class="topbar__inner unigrid">
		<a class="brand" href="/" aria-label="Alexandre Constancio">
			<Seal size={20} title="Alexandre Constancio" />
			<span class="brand__name serif">Alexandre Constancio</span>
		</a>

		<nav bind:this={navEl} class="nav" aria-label={isPt ? 'Navegação principal' : 'Primary navigation'}>
			{#each links as link}
				<a
					class="nav__link"
					class:nav__link--active={isActive(link.href)}
					href={link.href}
					aria-current={isActive(link.href) ? 'page' : undefined}
				>
					{link.label}
				</a>
			{/each}
			<span class="nav__ink" style={inkStyle} aria-hidden="true"></span>
		</nav>

		<div class="tools">
			<button
				type="button"
				class="tool tool--lang mono"
				onclick={() => forge.toggleLang()}
				aria-label={copy.actions.language}
				title={copy.actions.language}
			>
				<span class:active={isPt}>PT</span>
				<span class="tool__slash">/</span>
				<span class:active={!isPt}>EN</span>
			</button>

			<button
				type="button"
				class="tool tool--theme"
				onclick={() => forge.toggleTheme()}
				aria-label={copy.actions.toggleTheme}
				title={copy.actions.toggleTheme}
			>
				{#if forge.theme === 'light'}
					<svg viewBox="0 0 16 16" aria-hidden="true">
						<path d="M12.6 10.4A5.2 5.2 0 0 1 5.6 3.4a5.2 5.2 0 1 0 7 7Z" fill="none" stroke="currentColor" stroke-width="1.3" />
					</svg>
				{:else}
					<svg viewBox="0 0 16 16" aria-hidden="true">
						<circle cx="8" cy="8" r="2.8" fill="none" stroke="currentColor" stroke-width="1.3" />
						<path d="M8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="square" />
					</svg>
				{/if}
			</button>

			<button
				type="button"
				class="tool tool--palette mono"
				onclick={() => forge.openPalette()}
				aria-label={copy.actions.openPalette}
				title={copy.actions.openPalette}
			>
				<svg viewBox="0 0 16 16" aria-hidden="true">
					<circle cx="7" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="1.3" />
					<path d="M10 10l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.3" />
				</svg>
				<kbd>⌘K</kbd>
			</button>

			<button
				type="button"
				class="tool tool--menu"
				onclick={() => (menuOpen = !menuOpen)}
				aria-expanded={menuOpen}
				aria-label={copy.actions.menu}
			>
				<span class="menu-glyph" data-open={menuOpen}></span>
			</button>
		</div>
	</div>

	{#if menuOpen}
		<nav class="mobile-nav unigrid" aria-label={isPt ? 'Navegação principal' : 'Primary navigation'}>
			{#each links as link}
				<a
					class="mobile-nav__link"
					class:mobile-nav__link--active={isActive(link.href)}
					href={link.href}
					onclick={() => (menuOpen = false)}
				>
					<span class="serif">{link.label}</span>
					<span class="mono" aria-hidden="true">→</span>
				</a>
			{/each}
			<div class="mobile-nav__pdfs mono">
				<span>{copy.footer.resumesLabel}</span>
				{#each copy.dossier.tracks as track}
					<span>
						{track.shortTitle} (<a class="wikilink" href={track.enHref} download>EN</a>/<a class="wikilink" href={track.ptHref} download>PT</a>)
					</span>
				{/each}
			</div>
		</nav>
	{/if}
</header>

<style>
	.topbar {
		position: sticky;
		top: 0;
		z-index: 40;
		border-block-end: 1px solid var(--rule);
		background: color-mix(in srgb, var(--background) 94%, transparent);
		backdrop-filter: blur(8px);
	}

	.topbar__inner {
		display: flex;
		align-items: center;
		gap: 1.25rem;
		min-block-size: var(--shell-height);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.62rem;
		text-decoration: none;
		flex: none;
	}

	.brand__name {
		color: var(--foreground);
		font-size: var(--t-base);
		font-weight: 500;
		letter-spacing: -0.015em;
	}

	.nav {
		position: relative;
		display: none;
		align-items: center;
		gap: 0.35rem;
		margin-inline-start: auto;
	}

	.nav__link {
		position: relative;
		padding: 0.35rem 0.6rem;
		color: var(--muted-foreground);
		font-size: var(--t-sm);
		font-weight: 450;
		text-decoration: none;
		transition: color var(--motion-snap) var(--ease-technical);
	}

	.nav__link:hover {
		color: var(--accent-blue);
	}

	.nav__link--active {
		color: var(--foreground);
		font-weight: 500;
	}

	.nav__ink {
		position: absolute;
		inset-inline-start: 0;
		inset-block-end: 0;
		block-size: 1.5px;
		background: var(--foreground);
		pointer-events: none;
		transition:
			transform var(--motion-reveal) var(--ease-detent),
			width var(--motion-reveal) var(--ease-detent),
			opacity var(--motion-snap) var(--ease-technical);
	}

	.tools {
		display: flex;
		align-items: center;
		gap: 0.25rem;
		margin-inline-start: auto;
	}

	.tool {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.28rem;
		min-block-size: 1.85rem;
		padding-inline: 0.48rem;
		border: 1px solid transparent;
		border-radius: var(--radius-xs);
		background: transparent;
		color: var(--muted-foreground);
		font-size: 0.7rem;
		cursor: pointer;
		transition:
			border-color var(--motion-snap) var(--ease-technical),
			background-color var(--motion-snap) var(--ease-technical),
			color var(--motion-snap) var(--ease-technical);
	}

	.tool:hover {
		border-color: var(--border);
		background: var(--surface-1);
		color: var(--foreground);
	}

	.tool--lang .active {
		color: var(--accent-blue);
		font-weight: 600;
	}

	.tool__slash {
		opacity: 0.4;
	}

	.tool svg {
		inline-size: 0.84rem;
		block-size: 0.84rem;
	}

	.tool--palette {
		border-color: var(--rule);
		background: var(--surface-1);
	}

	.tool--palette kbd {
		font-family: inherit;
	}

	.tool--menu {
		display: inline-flex;
		min-inline-size: 2rem;
		border-color: var(--border);
	}

	.menu-glyph,
	.menu-glyph::before,
	.menu-glyph::after {
		display: block;
		inline-size: 0.9rem;
		block-size: 1.4px;
		background: currentColor;
		transition: transform var(--motion-snap) var(--ease-technical), opacity var(--motion-snap);
	}

	.menu-glyph {
		position: relative;
	}

	.menu-glyph::before,
	.menu-glyph::after {
		content: '';
		position: absolute;
		inset-inline: 0;
	}

	.menu-glyph::before {
		inset-block-start: -4px;
	}

	.menu-glyph::after {
		inset-block-start: 4px;
	}

	.menu-glyph[data-open='true'] {
		background: transparent;
	}

	.menu-glyph[data-open='true']::before {
		transform: translateY(4px) rotate(45deg);
	}

	.menu-glyph[data-open='true']::after {
		transform: translateY(-4px) rotate(-45deg);
	}

	.mobile-nav {
		display: grid;
		padding-block: 0.2rem 0.9rem;
	}

	.mobile-nav__link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-block: 0.72rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 1.05rem;
		text-decoration: none;
	}

	.mobile-nav__link--active {
		color: var(--foreground);
		font-weight: 500;
	}

	.mobile-nav__pdfs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem 0.85rem;
		padding-block-start: 0.75rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.72rem;
	}

	@media (min-width: 740px) {
		.nav {
			display: flex;
		}

		.nav + .tools {
			margin-inline-start: 0.5rem;
			padding-inline-start: 0.75rem;
			border-inline-start: 1px solid var(--rule);
		}

		.tool--menu {
			display: none;
		}

		.mobile-nav {
			display: none;
		}
	}

	@media (max-width: 520px) {
		.topbar__inner {
			gap: 0.5rem;
		}

		.brand__name {
			font-size: 0.94rem;
		}

		.tool--palette kbd {
			display: none;
		}
	}
</style>
