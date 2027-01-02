<script lang="ts">
	import { goto } from '$app/navigation'
	import type { EssayMeta } from '$lib/content/essays'
	import type { Lang } from '$lib/content/site'
	import { portfolio } from '$lib/state.svelte'
	import { tick } from 'svelte'

	interface Props {
		essays: Record<Lang, EssayMeta[]>
	}

	let { essays }: Props = $props()

	interface Item {
		id: string
		label: string
		hint: string
		search?: string
		group: 'pages' | 'projects' | 'essays' | 'cvs' | 'actions'
		href?: string
		download?: boolean
		run?: () => void
	}

	const copy = $derived(portfolio.copy)
	let dialogEl = $state<HTMLDialogElement | null>(null)
	let input = $state<HTMLInputElement | null>(null)
	let listEl = $state<HTMLDivElement | null>(null)
	let query = $state('')
	let active = $state(0)
	let opener: HTMLElement | null = null

	const items = $derived.by<Item[]>(() => {
		const lang = portfolio.lang
		const pages: Item[] = [
			{ id: 'home', label: copy.nav.home, hint: '/', href: '/', group: 'pages' },
			{ id: 'projects', label: copy.nav.projects, hint: '/projetos', href: '/projetos', group: 'pages' },
			{ id: 'essays', label: copy.nav.essays, hint: '/ensaios', href: '/ensaios', group: 'pages' },
		]
		const projectItems: Item[] = copy.projects.items.map((project) => ({
			id: `proj-${project.id}`,
			label: project.title,
			hint: `/projetos#${project.id}`,
			href: `/projetos#${project.id}`,
			group: 'projects',
		}))
		const essayItems: Item[] = essays[lang].map((essay) => ({
			id: `essay-${essay.slug}`,
			label: essay.title,
			hint: `/ensaios/${essay.slug}`,
			search: `${essay.summary} ${essay.tags.map((t) => copy.essays.tags[t]).join(' ')}`,
			href: `/ensaios/${essay.slug}`,
			group: 'essays',
		}))
		const cvItems: Item[] = copy.cv.variants.map((cv, idx) => ({
			id: `cv-${idx}`,
			label: cv.label,
			hint: cv.hint,
			href: cv.href,
			download: true,
			group: 'cvs',
		}))
		const actionItems: Item[] = [
			{
				id: 'action-theme',
				label: copy.palette.switchTheme,
				hint: portfolio.theme === 'light' ? 'Light → Dark' : 'Dark → Light',
				group: 'actions',
				run: () => portfolio.toggleTheme(),
			},
			{
				id: 'action-lang',
				label: copy.palette.switchLang,
				hint: lang === 'pt' ? 'PT → EN' : 'EN → PT',
				group: 'actions',
				run: () => portfolio.toggleLang(),
			},
		]
		return [...pages, ...projectItems, ...essayItems, ...cvItems, ...actionItems]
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
		return items.filter((item) => normalize(`${item.label} ${item.hint} ${item.search ?? ''}`).includes(needle))
	})

	function groupLabel(group: Item['group']): string {
		if (group === 'pages') return copy.palette.pages
		if (group === 'projects') return copy.palette.projects
		if (group === 'essays') return copy.palette.essays
		if (group === 'cvs') return copy.palette.cvs
		return copy.palette.actions
	}

	$effect(() => {
		if (!dialogEl) return
		if (portfolio.paletteOpen) {
			if (!dialogEl.open) {
				opener = typeof document !== 'undefined' ? (document.activeElement as HTMLElement | null) : null
				query = ''
				active = 0
				dialogEl.showModal()
				void tick().then(() => input?.focus())
			}
		} else if (dialogEl.open) {
			dialogEl.close()
		}
	})

	$effect(() => {
		if (typeof document === 'undefined') return
		if (!portfolio.paletteOpen) return
		const previous = document.body.style.overflow
		document.body.style.overflow = 'hidden'
		return () => {
			document.body.style.overflow = previous
		}
	})

	$effect(() => {
		active
		if (!portfolio.paletteOpen || !listEl) return
		const el = listEl.querySelector<HTMLElement>(`[data-palette-index="${active}"]`)
		el?.scrollIntoView({ block: 'nearest' })
	})

	function close(): void {
		portfolio.closePalette()
		void tick().then(() => opener?.focus?.())
	}

	function onDialogCancel(event: Event): void {
		event.preventDefault()
		close()
	}

	function onDialogClick(event: MouseEvent): void {
		if (event.target === dialogEl) close()
	}

	function choose(item: Item | undefined): void {
		if (!item) return
		portfolio.closePalette()
		if (item.run) {
			item.run()
			return
		}
		if (item.download && item.href) {
			const a = document.createElement('a')
			a.href = item.href
			a.download = ''
			a.click()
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
		if (event.key === 'Tab' && dialogEl) {
			const focusable = Array.from(
				dialogEl.querySelectorAll<HTMLElement>('input, button, [href], [tabindex]:not([tabindex="-1"])'),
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
		if (portfolio.paletteOpen) onKeydown(event)
	}}
/>

<dialog
	bind:this={dialogEl}
	class="palette-dialog"
	aria-label={copy.actions.openPalette}
	oncancel={onDialogCancel}
	onclick={onDialogClick}
>
	<div class="palette__panel">
		<div class="palette__search">
			<svg viewBox="0 0 16 16" aria-hidden="true">
				<circle cx="7" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="1.3" />
				<path d="M10 10l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.3" />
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
			<button type="button" class="palette__esc mono" onclick={close}>esc</button>
		</div>

		<div bind:this={listEl} class="palette__list" role="listbox" aria-label={copy.palette.pages}>
			{#if filtered.length === 0}
				<p class="palette__empty">{copy.palette.noResults}</p>
			{:else}
				{#each filtered as item, index (item.id)}
					{#if index === 0 || filtered[index - 1]?.group !== item.group}
						<p class="palette__group mono">{groupLabel(item.group)}</p>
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

		<footer class="palette__footer mono">
			<span>{copy.palette.hint}</span>
			<span>⌘K</span>
		</footer>
	</div>
</dialog>

<style>
	.palette-dialog {
		margin: 12vh auto auto;
		padding: 0;
		border: 0;
		background: transparent;
		inline-size: min(44rem, calc(100vw - 2rem));
		overflow: visible;
		opacity: 0;
		transform: translateY(-6px) scale(0.985);
		transition:
			opacity 180ms var(--ease-technical),
			transform 180ms var(--ease-technical),
			display 180ms allow-discrete,
			overlay 180ms allow-discrete;
	}

	.palette-dialog[open] {
		opacity: 1;
		transform: translateY(0) scale(1);
	}

	@starting-style {
		.palette-dialog[open] {
			opacity: 0;
			transform: translateY(-6px) scale(0.985);
		}
	}

	.palette-dialog::backdrop {
		background: rgb(10 12 16 / 0);
		backdrop-filter: blur(0px);
		transition:
			background-color 180ms var(--ease-technical),
			backdrop-filter 180ms var(--ease-technical),
			display 180ms allow-discrete,
			overlay 180ms allow-discrete;
	}

	.palette-dialog[open]::backdrop {
		background: var(--overlay);
		backdrop-filter: blur(2px);
	}

	@starting-style {
		.palette-dialog[open]::backdrop {
			background: rgb(10 12 16 / 0);
			backdrop-filter: blur(0px);
		}
	}

	.palette__panel {
		position: relative;
		inline-size: 100%;
		overflow: hidden;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-xs);
		background: var(--background);
		color: var(--foreground);
		box-shadow: 0 24px 60px -24px rgb(0 0 0 / 0.45);
	}

	.palette__search {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		padding: 0.85rem 1rem;
		border-block-end: 1px solid var(--rule);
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
		font-size: 0.9rem;
		outline: none;
	}

	.palette__input::placeholder {
		color: var(--muted-foreground);
	}

	.palette__esc {
		padding: 0.18rem 0.45rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-size: 0.7rem;
		cursor: pointer;
	}

	.palette__list {
		max-block-size: min(56vh, 26rem);
		overflow-y: auto;
		padding: 0.45rem;
	}

	.palette__group {
		margin: 0.65rem 0 0.25rem;
		padding-inline: 0.6rem;
		color: var(--muted-foreground);
		font-size: 0.6875rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.palette__item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		inline-size: 100%;
		padding: 0.58rem 0.7rem;
		border: 0;
		border-radius: var(--radius-xs);
		background: transparent;
		color: var(--foreground);
		text-align: start;
		cursor: pointer;
	}

	.palette__item--active {
		background: var(--surface-1);
		color: var(--accent-blue);
		box-shadow: inset 2px 0 0 var(--primary);
	}

	.palette__label {
		font-size: 0.88rem;
		font-weight: 500;
	}

	.palette__hint {
		color: var(--muted-foreground);
		font-size: 0.72rem;
		white-space: nowrap;
	}

	.palette__empty {
		margin: 0;
		padding: 2rem 1rem;
		color: var(--muted-foreground);
		font-size: 0.86rem;
		text-align: center;
	}

	.palette__footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.55rem 1rem;
		border-block-start: 1px solid var(--rule);
		background: var(--surface-1);
		color: var(--muted-foreground);
		font-size: 0.72rem;
	}
</style>
