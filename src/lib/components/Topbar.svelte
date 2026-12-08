<script lang="ts">
	import Seal from '$lib/brand/Seal.svelte'
	import RoleLens from './RoleLens.svelte'
	import { forge } from '$lib/state.svelte'
	import { page } from '$app/state'

	const copy = $derived(forge.copy)
	const isPt = $derived(forge.lang === 'pt')
	let menuOpen = $state(false)

	const links = $derived([
		{ href: '/', label: copy.nav.home },
		{ href: '/work', label: copy.nav.work },
		{ href: '/modules', label: copy.nav.modules },
		{ href: '/writing', label: copy.nav.writing },
		{ href: '/dossier', label: copy.nav.dossier },
	])

	$effect(() => {
		page.url.pathname
		menuOpen = false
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
	<div class="topbar__inner">
		<a class="brand" href="/" aria-label="Alexandre Constancio">
			<Seal size={24} title="Alexandre Constancio" />
			<span class="brand__name">Alexandre Constancio</span>
		</a>

		<nav class="nav" aria-label={isPt ? 'Navegação principal' : 'Primary navigation'}>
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
		</nav>

		<div class="tools">
			<div class="lens-slot"><RoleLens showLabel={false} /></div>

			<button
				type="button"
				class="tool tool--lang"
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
				class="tool tool--palette"
				onclick={() => forge.openPalette()}
				aria-label={copy.actions.openPalette}
				title={copy.actions.openPalette}
			>
				<svg viewBox="0 0 16 16" aria-hidden="true">
					<circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" stroke-width="1.3" />
					<path d="M10.2 10.2 14 14" fill="none" stroke="currentColor" stroke-width="1.3" />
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
		<nav class="mobile-nav" aria-label={isPt ? 'Navegação principal' : 'Primary navigation'}>
			{#each links as link}
				<a
					class="mobile-nav__link"
					class:mobile-nav__link--active={isActive(link.href)}
					href={link.href}
					onclick={() => (menuOpen = false)}
				>
					<span>{link.label}</span>
					<span aria-hidden="true">→</span>
				</a>
			{/each}
			<div class="mobile-nav__lens">
				<span>{copy.actions.roleLens}</span>
				<RoleLens showLabel={false} />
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
		background: color-mix(in oklch, var(--background) 92%, transparent);
		backdrop-filter: blur(12px);
	}

	.topbar__inner {
		display: flex;
		align-items: center;
		gap: 1.2rem;
		inline-size: min(100% - 2 * var(--page-gutter), 78rem);
		min-block-size: var(--shell-height);
		margin-inline: auto;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		text-decoration: none;
		flex: none;
	}

	.brand__name {
		color: var(--foreground);
		font-family: var(--font-display);
		font-size: 0.95rem;
		font-weight: 500;
		letter-spacing: -0.015em;
	}

	.nav {
		display: none;
		align-items: center;
		gap: 0.35rem;
		margin-inline-start: auto;
	}

	.nav__link {
		position: relative;
		padding: 0.45rem 0.65rem;
		color: var(--muted-foreground);
		font-size: 0.875rem;
		text-decoration: none;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.nav__link:hover {
		color: var(--foreground);
	}

	.nav__link--active {
		color: var(--foreground);
	}

	.nav__link--active::after {
		content: '';
		position: absolute;
		inset-inline: 0.65rem;
		inset-block-end: 0.1rem;
		block-size: 1.5px;
		background: var(--primary);
	}

	.tools {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		margin-inline-start: auto;
	}

	.lens-slot {
		display: none;
	}

	.nav + .tools {
		margin-inline-start: 0;
	}

	.tool {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		min-block-size: 2rem;
		padding-inline: 0.6rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
		transition:
			border-color var(--motion-snap) var(--ease-cybernetic),
			color var(--motion-snap) var(--ease-cybernetic);
	}

	.tool:hover {
		border-color: var(--border-strong);
		color: var(--foreground);
	}

	.tool--lang .active {
		color: var(--primary);
		font-weight: 600;
	}

	.tool__slash {
		opacity: 0.4;
	}

	.tool--palette kbd {
		font-family: inherit;
	}

	.tool--palette svg {
		inline-size: 0.85rem;
		block-size: 0.85rem;
	}

	.tool--menu {
		display: inline-flex;
		min-inline-size: 2.25rem;
	}

	.menu-glyph,
	.menu-glyph::before,
	.menu-glyph::after {
		display: block;
		inline-size: 1rem;
		block-size: 1px;
		background: currentColor;
		transition: transform var(--motion-snap) var(--ease-cybernetic), opacity var(--motion-snap);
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
		inline-size: min(100% - 2 * var(--page-gutter), 78rem);
		margin-inline: auto;
		padding-block: 0.4rem 0.9rem;
	}

	.mobile-nav__link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-block: 0.8rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.95rem;
		text-decoration: none;
	}

	.mobile-nav__link--active {
		color: var(--primary);
	}

	.mobile-nav__lens {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
		padding-block: 0.85rem 0.25rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.82rem;
	}

	@media (min-width: 960px) {
		.nav {
			display: flex;
		}

		.tool--menu {
			display: none;
		}

		.mobile-nav {
			display: none;
		}
	}

	@media (min-width: 1100px) {
		.lens-slot {
			display: inline-flex;
		}
	}

	@media (max-width: 520px) {
		.tool--palette kbd {
			display: none;
		}
	}
</style>
