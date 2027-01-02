<script lang="ts">
	import { page } from '$app/state'
	import Seal from '$lib/brand/Seal.svelte'
	import { portfolio } from '$lib/state.svelte'
	import { onMount, tick } from 'svelte'

	const copy = $derived(portfolio.copy)
	const isPt = $derived(portfolio.lang === 'pt')
	let menuOpen = $state(false)
	let navEl = $state<HTMLElement | null>(null)
	let inkStyle = $state('')

	const links = $derived([
		{ id: 'home', href: '/', label: copy.nav.home },
		{ id: 'projects', href: '/projetos', label: copy.nav.projects },
		{ id: 'essays', href: '/ensaios', label: copy.nav.essays },
	])

	function updateInk(): void {
		if (!navEl) return
		const active = navEl.querySelector<HTMLAnchorElement>('.nav__link--active')
		if (!active) {
			inkStyle = 'opacity:0'
			return
		}
		inkStyle = `width:${Math.max(0, active.offsetWidth - 16)}px;transform:translateX(${active.offsetLeft + 8}px);opacity:1`
	}

	$effect(() => {
		page.url.pathname
		portfolio.lang
		menuOpen = false
		void tick().then(updateInk)
	})

	onMount(() => {
		if (!navEl || typeof ResizeObserver === 'undefined') return
		const observer = new ResizeObserver(() => updateInk())
		observer.observe(navEl)
		return () => observer.disconnect()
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
			<Seal size={24} framed interactive title="Alexandre Constancio" />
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
				onclick={() => portfolio.toggleLang()}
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
				onclick={() => portfolio.toggleTheme()}
				aria-label={copy.actions.toggleTheme}
				title={copy.actions.toggleTheme}
			>
				{#if portfolio.theme === 'light'}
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
				onclick={() => portfolio.openPalette()}
				aria-label={copy.actions.openPalette}
				title={copy.actions.openPalette}
			>
				<svg viewBox="0 0 16 16" aria-hidden="true">
					<circle cx="7" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="1.3" />
					<path d="M10 10l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.3" />
				</svg>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</div>
</header>

{#if menuOpen}
	<button
		type="button"
		class="mobile-backdrop"
		aria-label={copy.actions.close}
		onclick={() => (menuOpen = false)}
	></button>
	<div class="mobile-nav" role="dialog" aria-label={copy.actions.menu}>
		<div class="mobile-nav__inner unigrid">
			<div class="mobile-nav__head">
				<span class="mono">{copy.footer.resumesLabel}</span>
				<button type="button" class="mobile-nav__close mono" onclick={() => (menuOpen = false)}>
					{copy.actions.close}
				</button>
			</div>
			<div class="mobile-nav__pdfs">
				{#each copy.dossier.tracks as track}
					<div class="mobile-nav__pdf-row">
						<span>{track.title}</span>
						<span class="mono">
							<a class="wikilink" href={track.enHref} download>EN</a>
							<span aria-hidden="true">·</span>
							<a class="wikilink" href={track.ptHref} download>PT</a>
						</span>
					</div>
				{/each}
			</div>
			<button
				type="button"
				class="mobile-nav__search mono"
				onclick={() => {
					menuOpen = false
					portfolio.openPalette()
				}}
			>
				<span>{copy.actions.openPalette}</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</div>
{/if}

<nav class="mobile-dock" aria-label={isPt ? 'Navegação principal' : 'Primary navigation'}>
	{#each links as link}
		<a
			class="mobile-dock__item"
			class:mobile-dock__item--active={isActive(link.href)}
			href={link.href}
			aria-current={isActive(link.href) ? 'page' : undefined}
		>
			<svg viewBox="0 0 16 16" aria-hidden="true">
				{#if link.id === 'home'}
					<path d="M3 2.5h7.5L13 5v8.5H3V2.5Z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" />
					<path d="M5.5 7.5h5M5.5 10h3.5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
				{:else if link.id === 'projects'}
					<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="0.7" fill="none" stroke="currentColor" stroke-width="1.25" />
					<rect x="9" y="2.5" width="4.5" height="4.5" rx="0.7" fill="none" stroke="currentColor" stroke-width="1.25" />
					<rect x="2.5" y="9" width="11" height="4.5" rx="0.7" fill="none" stroke="currentColor" stroke-width="1.25" />
				{:else}
					<path d="M3 3.5h10M3 6.5h10M3 9.5h7.5M3 12.5h5.5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
				{/if}
			</svg>
			<span>{link.label}</span>
		</a>
	{/each}
	<button
		type="button"
		class="mobile-dock__item"
		class:mobile-dock__item--active={menuOpen}
		aria-expanded={menuOpen}
		aria-label={copy.actions.menu}
		onclick={() => (menuOpen = !menuOpen)}
	>
		<svg viewBox="0 0 16 16" aria-hidden="true">
			{#if menuOpen}
				<path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
			{:else}
				<path d="M3 4.5h10M3 8h10M3 11.5h10" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
			{/if}
		</svg>
		<span>{copy.actions.menu}</span>
	</button>
</nav>

<style>
	.topbar {
		position: relative;
		z-index: 40;
		border-block-end: 1px solid var(--rule);
		background: color-mix(in srgb, var(--background) 94%, transparent);
		backdrop-filter: blur(8px);
	}

	.topbar__inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		min-block-size: var(--shell-height);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		min-inline-size: 0;
		text-decoration: none;
		flex: 1 1 auto;
	}

	.brand__name {
		color: var(--foreground);
		font-size: var(--t-base);
		font-weight: 500;
		letter-spacing: -0.015em;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.nav {
		position: relative;
		display: none;
		align-items: center;
		gap: 0.45rem;
		margin-inline-start: auto;
	}

	.nav__link {
		position: relative;
		padding: 0.4rem 0.65rem;
		color: var(--muted-foreground);
		font-size: var(--t-sm);
		font-weight: 450;
		text-decoration: none;
		white-space: nowrap;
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
		background: var(--primary);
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
		flex: none;
	}

	.tool {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.28rem;
		min-block-size: 1.9rem;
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
		inline-size: 0.86rem;
		block-size: 0.86rem;
	}

	.tool--palette {
		border-color: var(--rule);
		background: var(--surface-1);
	}

	.tool--palette kbd {
		font-family: inherit;
	}

	/* Mobile fixed bottom dock */
	.mobile-dock {
		position: fixed;
		inset-block-end: 0;
		inset-inline: 0;
		z-index: 50;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		border-block-start: 1px solid var(--border);
		background: color-mix(in srgb, var(--background) 96%, transparent);
		backdrop-filter: blur(10px);
		padding-block-end: env(safe-area-inset-bottom, 0px);
	}

	.mobile-dock__item {
		position: relative;
		appearance: none;
		border: 0;
		background: transparent;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.22rem;
		min-block-size: 3.45rem;
		padding: 0.42rem 0.25rem;
		color: var(--muted-foreground);
		font-size: 0.7rem;
		font-weight: 500;
		text-decoration: none;
		cursor: pointer;
	}

	.mobile-dock__item svg {
		inline-size: 1.05rem;
		block-size: 1.05rem;
		flex: none;
	}

	.mobile-dock__item span {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-inline-size: 100%;
	}

	.mobile-dock__item--active {
		color: var(--foreground);
	}

	.mobile-dock__item--active::before {
		content: '';
		position: absolute;
		inset-block-start: 0;
		inset-inline: 22%;
		block-size: 2px;
		background: var(--primary);
	}

	.mobile-backdrop {
		position: fixed;
		inset: 0;
		z-index: 44;
		border: 0;
		padding: 0;
		background: var(--overlay);
	}

	.mobile-nav {
		position: fixed;
		inset-inline: 0;
		inset-block-end: calc(3.45rem + env(safe-area-inset-bottom, 0px));
		z-index: 45;
		border-block-start: 1px solid var(--border);
		background: var(--background);
		padding-block: 0.9rem 1rem;
	}

	.mobile-nav__inner {
		display: grid;
		gap: 0.75rem;
	}

	.mobile-nav__head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		color: var(--muted-foreground);
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.mobile-nav__close {
		appearance: none;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: transparent;
		padding: 0.16rem 0.45rem;
		font-size: 0.68rem;
		color: var(--muted-foreground);
		cursor: pointer;
	}

	.mobile-nav__pdfs {
		display: grid;
		gap: 0.45rem;
	}

	.mobile-nav__pdf-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem;
		padding-block: 0.3rem;
		border-block-end: 1px solid var(--rule);
		font-size: 0.84rem;
	}

	.mobile-nav__pdf-row .mono {
		display: inline-flex;
		gap: 0.35rem;
		font-size: 0.74rem;
		color: var(--muted-foreground);
	}

	.mobile-nav__search {
		appearance: none;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.55rem 0.75rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		font-size: 0.78rem;
		color: var(--foreground);
		cursor: pointer;
	}

	.mobile-nav__search kbd {
		font-family: inherit;
		color: var(--muted-foreground);
		font-size: 0.7rem;
	}

	@media (min-width: 740px) {
		.topbar {
			position: sticky;
			top: 0;
		}

		.brand {
			flex: none;
		}

		.nav {
			display: flex;
		}

		.nav + .tools {
			margin-inline-start: 0.5rem;
			padding-inline-start: 0.75rem;
			border-inline-start: 1px solid var(--rule);
		}

		.mobile-dock,
		.mobile-nav,
		.mobile-backdrop {
			display: none;
		}
	}

	@media (max-width: 520px) {
		.topbar__inner {
			gap: 0.5rem;
		}

		.brand__name {
			font-size: 0.92rem;
		}

		.tool--palette {
			display: none;
		}
	}
</style>
