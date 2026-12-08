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
		<a class="brand" href="/" aria-label={isPt ? 'CONSTANCIO // OFICINA — início' : 'CONSTANCIO // FORGE — home'}>
			<Seal size={28} title={isPt ? 'Selo trigonal' : 'Trigonal seal'} />
			<span class="brand__text">
				<span class="brand__name">CONSTANCIO</span>
				<span class="brand__rule">//</span>
				<span class="brand__suffix">{isPt ? 'OFICINA' : 'FORGE'}</span>
			</span>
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
			<div class="lens-slot"><RoleLens /></div>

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
					<span class="mono">→</span>
				</a>
			{/each}
			<div class="mobile-nav__lens">
				<span class="mono">{copy.actions.roleLens}</span>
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
		background: color-mix(in oklch, var(--background) 88%, transparent);
		backdrop-filter: blur(14px) saturate(1.08);
	}

	.topbar__inner {
		display: flex;
		align-items: center;
		gap: 1rem;
		inline-size: min(100% - 2 * var(--page-gutter), 80rem);
		min-block-size: var(--shell-height);
		margin-inline: auto;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		text-decoration: none;
		flex: none;
	}

	.brand__text {
		display: inline-flex;
		align-items: baseline;
		gap: 0.35rem;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.14em;
	}

	.brand__name {
		color: var(--foreground);
		font-weight: 600;
	}

	.brand__rule {
		color: var(--primary);
	}

	.brand__suffix {
		color: var(--muted-foreground);
	}

	.nav {
		display: none;
		align-items: center;
		gap: 0.25rem;
		margin-inline-start: auto;
	}

	.nav__link {
		position: relative;
		padding: 0.45rem 0.7rem;
		border-radius: var(--radius-xs);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.03em;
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
		inset-inline: 0.7rem;
		inset-block-end: 0.12rem;
		block-size: 1px;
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
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--surface-1) 70%, transparent);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.04em;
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
		inline-size: min(100% - 2 * var(--page-gutter), 80rem);
		margin-inline: auto;
		padding-block: 0.4rem 0.9rem;
	}

	.mobile-nav__link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-block: 0.85rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.85rem;
		letter-spacing: 0.03em;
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
		font-size: 0.75rem;
	}

	@media (min-width: 900px) {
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

	@media (min-width: 1024px) {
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
