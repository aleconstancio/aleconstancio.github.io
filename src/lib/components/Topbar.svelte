<script lang="ts">
	import Seal from '$lib/brand/Seal.svelte'
	import { forge } from '$lib/state.svelte'
	import { page } from '$app/state'

	const copy = $derived(forge.copy)
	const isPt = $derived(forge.lang === 'pt')
	let menuOpen = $state(false)

	const links = $derived([
		{ href: '/', label: copy.nav.home },
		{ href: '/projetos', label: copy.nav.projects },
		{ href: '/ensaios', label: copy.nav.essays },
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
	<div class="topbar__inner unigrid">
		<a class="brand" href="/" aria-label="Alexandre Constancio">
			<Seal size={22} title="Alexandre Constancio" />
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

			<a class="tool-cv" href={copy.cv.primaryHref} download>
				{copy.actions.downloadCv}
			</a>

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
					<span>{link.label}</span>
					<span aria-hidden="true">→</span>
				</a>
			{/each}
			<a class="mobile-nav__link mobile-nav__cv" href={copy.cv.primaryHref} download>
				<span>{copy.actions.downloadCv} (PDF)</span>
				<span aria-hidden="true">↓</span>
			</a>
		</nav>
	{/if}
</header>

<style>
	.topbar {
		position: sticky;
		top: 0;
		z-index: 40;
		border-block-end: 1px solid var(--rule);
		background: var(--background);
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
		gap: 0.6rem;
		text-decoration: none;
		flex: none;
	}

	.brand__name {
		color: var(--foreground);
		font-size: 0.92rem;
		font-weight: 600;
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
		font-weight: 500;
		text-decoration: none;
		transition: color var(--motion-snap) var(--ease-technical);
	}

	.nav__link:hover {
		color: var(--accent-blue);
	}

	.nav__link--active {
		color: var(--foreground);
	}

	.nav__link--active::after {
		content: '';
		position: absolute;
		inset-inline: 0.65rem;
		inset-block-end: 0.1rem;
		block-size: 2px;
		background: var(--primary);
	}

	.tools {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin-inline-start: auto;
	}

	.nav + .tools {
		margin-inline-start: 0;
	}

	.tool {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.3rem;
		min-block-size: 2rem;
		padding-inline: 0.55rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-size: 0.72rem;
		cursor: pointer;
		transition: border-color var(--motion-snap), color var(--motion-snap);
	}

	.tool:hover {
		border-color: var(--accent-blue);
		color: var(--foreground);
	}

	.tool--lang .active {
		color: var(--accent-blue);
		font-weight: 600;
	}

	.tool__slash {
		opacity: 0.45;
	}

	.tool svg {
		inline-size: 0.85rem;
		block-size: 0.85rem;
	}

	.tool--palette kbd {
		font-family: inherit;
	}

	.tool-cv {
		display: none;
		align-items: center;
		min-block-size: 2rem;
		padding-inline: 0.7rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: var(--foreground);
		font-size: 0.78rem;
		font-weight: 500;
		text-decoration: none;
		transition: border-color var(--motion-snap), color var(--motion-snap);
	}

	.tool-cv:hover {
		border-color: var(--primary);
		color: var(--primary);
	}

	.tool--menu {
		display: inline-flex;
		min-inline-size: 2.15rem;
	}

	.menu-glyph,
	.menu-glyph::before,
	.menu-glyph::after {
		display: block;
		inline-size: 1rem;
		block-size: 1.5px;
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
		padding-block: 0.25rem 0.75rem;
	}

	.mobile-nav__link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-block: 0.8rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.94rem;
		text-decoration: none;
	}

	.mobile-nav__link--active {
		color: var(--primary);
		font-weight: 500;
	}

	.mobile-nav__cv {
		color: var(--accent-blue);
		font-weight: 500;
	}

	@media (min-width: 780px) {
		.nav {
			display: flex;
		}

		.tool-cv {
			display: inline-flex;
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
			font-size: 0.82rem;
		}

		.tools {
			gap: 0.3rem;
		}

		.tool {
			padding-inline: 0.42rem;
		}

		.tool--palette kbd {
			display: none;
		}
	}
</style>
