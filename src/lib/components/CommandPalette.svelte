<script lang="ts">
	import { goto } from '$app/navigation'
	import type { EssayMeta } from '$lib/content/essays'
	import type { Lang, RoleId } from '$lib/content/site'
	import { forge } from '$lib/state.svelte'
	import { tick } from 'svelte'

	interface Props {
		essays: Record<Lang, EssayMeta[]>
	}

	let { essays }: Props = $props()

	interface Item {
		id: string
		label: string
		hint: string
		group: 'pages' | 'essays' | 'actions'
		href?: string
		run?: () => void
	}

	const copy = $derived(forge.copy)
	let panel = $state<HTMLDivElement | null>(null)
	let input = $state<HTMLInputElement | null>(null)
	let listEl = $state<HTMLDivElement | null>(null)
	let query = $state('')
	let active = $state(0)
	let opener: HTMLElement | null = null

	const roles: RoleId[] = ['forge', 'ai', 'data', 'lead']

	const items = $derived.by<Item[]>(() => {
		const lang = forge.lang
		const pages: Item[] = [
			{ id: 'home', label: copy.nav.home, hint: '/', href: '/', group: 'pages' },
			{ id: 'work', label: copy.nav.work, hint: '/work', href: '/work', group: 'pages' },
			{ id: 'modules', label: copy.nav.modules, hint: '/modules', href: '/modules', group: 'pages' },
			{ id: 'writing', label: copy.nav.writing, hint: '/writing', href: '/writing', group: 'pages' },
			{ id: 'dossier', label: copy.nav.dossier, hint: '/dossier', href: '/dossier', group: 'pages' },
			{ id: 'magi', label: 'MAGI', hint: '/modules#magi', href: '/modules#magi', group: 'pages' },
			{ id: 'probat', label: 'Probat', hint: '/modules#probat', href: '/modules#probat', group: 'pages' },
			{ id: 'mycelium', label: 'Mycelium', hint: '/modules#mycelium', href: '/modules#mycelium', group: 'pages' },
		]
		const essayItems: Item[] = essays[lang].map((essay) => ({
			id: essay.slug,
			label: essay.title,
			hint: `/writing/${essay.slug}`,
			href: `/writing/${essay.slug}`,
			group: 'essays',
		}))
		const actionItems: Item[] = [
			{
				id: 'action-lang',
				label: copy.palette.switchLang,
				hint: lang === 'pt' ? 'PT → EN' : 'EN → PT',
				group: 'actions',
				run: () => forge.toggleLang(),
			},
			...roles.map((roleId) => ({
				id: `action-role-${roleId}`,
				label: `${copy.palette.lensPrefix}: ${copy.roles[roleId].label}`,
				hint: copy.roles[roleId].short,
				group: 'actions' as const,
				run: () => forge.setRole(roleId),
			})),
		]
		return [...pages, ...essayItems, ...actionItems]
	})

	function normalize(value: string): string {
		return value
			.normalize('NFD')
			.replace(/\p{Diacritic}/gu, '')
			.toLowerCase()
			.trim()
	}

	const filtered = $derived.by<Item[]>(() => {
		const needle = normalize(query)
		if (!needle) return items
		return items.filter((item) => normalize(`${item.label} ${item.hint}`).includes(needle))
	})

	function groupLabel(group: Item['group']): string {
		if (group === 'pages') return copy.palette.pages
		if (group === 'essays') return copy.palette.essays
		return copy.palette.actions
	}

	function open(): void {
		opener = typeof document !== 'undefined' ? (document.activeElement as HTMLElement | null) : null
		query = ''
		active = 0
		void tick().then(() => input?.focus())
	}

	$effect(() => {
		if (forge.paletteOpen) open()
	})

	$effect(() => {
		if (typeof document === 'undefined') return
		if (!forge.paletteOpen) return
		const previous = document.body.style.overflow
		document.body.style.overflow = 'hidden'
		return () => {
			document.body.style.overflow = previous
		}
	})

	$effect(() => {
		active
		if (!forge.paletteOpen || !listEl) return
		const el = listEl.querySelector<HTMLElement>(`[data-palette-index="${active}"]`)
		el?.scrollIntoView({ block: 'nearest' })
	})

	function close(): void {
		forge.closePalette()
		void tick().then(() => opener?.focus?.())
	}

	function choose(item: Item | undefined): void {
		if (!item) return
		forge.closePalette()
		if (item.run) {
			item.run()
			return
		}
		if (item.href) {
			void goto(item.href)
		}
	}

	function onKeydown(event: KeyboardEvent): void {
		const list = filtered
		if (event.key === 'Escape') {
			event.preventDefault()
			close()
			return
		}
		if (event.key === 'Tab' && panel) {
			const focusable = Array.from(
				panel.querySelectorAll<HTMLElement>('input, button, [href], [tabindex]:not([tabindex="-1"])'),
			).filter((el) => !el.hasAttribute('disabled'))
			if (focusable.length === 0) return
			const first = focusable[0]!
			const last = focusable[focusable.length - 1]!
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault()
				last.focus()
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault()
				first.focus()
			}
			return
		}
		if (event.key === 'ArrowDown') {
			event.preventDefault()
			active = list.length ? (active + 1) % list.length : 0
			return
		}
		if (event.key === 'ArrowUp') {
			event.preventDefault()
			active = list.length ? (active - 1 + list.length) % list.length : 0
			return
		}
		if (event.key === 'Enter') {
			event.preventDefault()
			choose(list[active])
		}
	}

	function onQueryInput(event: Event): void {
		query = (event.currentTarget as HTMLInputElement).value
		active = 0
	}
</script>

<svelte:window
	onkeydown={(event) => {
		if (forge.paletteOpen) onKeydown(event)
	}}
/>

{#if forge.paletteOpen}
	<div class="palette">
		<button
			type="button"
			class="palette__backdrop"
			aria-label={copy.actions.close}
			onclick={close}
		></button>
		<div
			bind:this={panel}
			class="palette__panel"
			role="dialog"
			aria-modal="true"
			tabindex="-1"
			aria-label={copy.actions.openPalette}
		>
			<div class="palette__search">
				<svg viewBox="0 0 16 16" aria-hidden="true">
					<circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" stroke-width="1.3" />
					<path d="M10.2 10.2 14 14" fill="none" stroke="currentColor" stroke-width="1.3" />
				</svg>
				<input
					bind:this={input}
					class="palette__input"
					type="text"
					value={query}
					oninput={onQueryInput}
					placeholder={copy.palette.placeholder}
					aria-label={copy.palette.placeholder}
					autocomplete="off"
					spellcheck="false"
				/>
				<button type="button" class="palette__esc" onclick={close}>esc</button>
			</div>

			<div bind:this={listEl} class="palette__list" role="listbox" aria-label={copy.palette.pages}>
				{#if filtered.length === 0}
					<p class="palette__empty">{copy.palette.noResults}</p>
				{:else}
					{#each filtered as item, index (item.id)}
						{#if index === 0 || filtered[index - 1]?.group !== item.group}
							<p class="palette__group">{groupLabel(item.group)}</p>
						{/if}
						<button
							type="button"
							role="option"
							data-palette-index={index}
							aria-selected={index === active}
							class="palette__item"
							class:palette__item--active={index === active}
							onmouseenter={() => (active = index)}
							onclick={() => choose(item)}
						>
							<span class="palette__label">{item.label}</span>
							<span class="palette__hint mono">{item.hint}</span>
						</button>
					{/each}
				{/if}
			</div>

			<footer class="palette__footer">
				<span>{copy.palette.hint}</span>
				<span class="mono">⌘K</span>
			</footer>
		</div>
	</div>
{/if}

<style>
	.palette {
		position: fixed;
		inset: 0;
		z-index: 90;
		display: grid;
		align-items: start;
		justify-items: center;
		padding: 12vh 1rem 1rem;
		background: var(--overlay);
		backdrop-filter: blur(8px);
	}

	.palette__backdrop {
		position: absolute;
		inset: 0;
		border: 0;
		padding: 0;
		background: transparent;
		cursor: default;
	}

	.palette__panel {
		position: relative;
		inline-size: min(44rem, 100%);
		overflow: hidden;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-md);
		background: var(--popover);
		color: var(--popover-foreground);
		box-shadow: 0 32px 80px oklch(0 0 0 / 0.55);
	}

	.palette__search {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		padding: 0.9rem 1rem;
		border-block-end: 1px solid var(--border-subtle);
	}

	.palette__search svg {
		inline-size: 1rem;
		block-size: 1rem;
		color: var(--muted-foreground);
		flex: none;
	}

	.palette__input {
		flex: 1;
		min-inline-size: 0;
		border: 0;
		background: transparent;
		color: var(--foreground);
		font-family: var(--font-mono);
		font-size: 0.875rem;
		outline: none;
	}

	.palette__input::placeholder {
		color: var(--muted-foreground);
	}

	.palette__esc {
		padding: 0.2rem 0.45rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: transparent;
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		cursor: pointer;
	}

	.palette__esc:hover {
		border-color: var(--border-strong);
		color: var(--foreground);
	}

	.palette__list {
		max-block-size: min(56vh, 26rem);
		overflow-y: auto;
		padding: 0.45rem;
	}

	.palette__group {
		margin: 0.7rem 0 0.3rem;
		padding-inline: 0.6rem;
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.palette__item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		inline-size: 100%;
		padding: 0.62rem 0.7rem;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--foreground);
		text-align: start;
		cursor: pointer;
	}

	.palette__item--active {
		background: var(--surface-3);
	}

	.palette__label {
		font-family: var(--font-sans);
		font-size: 0.88rem;
	}

	.palette__hint {
		color: var(--muted-foreground);
		font-size: 0.72rem;
		white-space: nowrap;
	}

	.palette__empty {
		margin: 0;
		padding: 2.5rem 1rem;
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.8rem;
		text-align: center;
	}

	.palette__footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.6rem 1rem;
		border-block-start: 1px solid var(--border-subtle);
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.72rem;
	}
</style>
