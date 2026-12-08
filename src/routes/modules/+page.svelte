<script lang="ts">
	import MagiModule from '$lib/components/MagiModule.svelte'
	import MyceliumProbe from '$lib/components/MyceliumProbe.svelte'
	import ProbatSandbox from '$lib/components/ProbatSandbox.svelte'
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy)
	const modules = $derived(copy.modules)

	const links = $derived([
		{ id: 'magi', label: modules.magi.label, state: 'published · MIT' },
		{ id: 'probat', label: modules.probat.label, state: 'published · MIT' },
		{ id: 'mycelium', label: modules.mycelium.label, state: 'private beta' },
	])
</script>

<svelte:head>
	<title>{modules.eyebrow} — {copy.meta.title}</title>
	<meta name="description" content={modules.lede} />
</svelte:head>

<section class="page shell">
	<header class="page__head">
		<p class="eyebrow">{modules.eyebrow}</p>
		<h1 class="display page__title">{modules.title}</h1>
		<p class="page__lede">{modules.lede}</p>
	</header>

	<nav class="index" aria-label={modules.eyebrow}>
		{#each links as link, index}
			<a class="index__item" href={`#${link.id}`}>
				<span class="mono index__num">0{index + 1}</span>
				<span class="index__label">{link.label}</span>
				<span class="mono index__state">{link.state}</span>
			</a>
		{/each}
	</nav>

	<section id="magi" class="module-block">
		<MagiModule />
	</section>

	<section id="probat" class="module-block">
		<ProbatSandbox />
	</section>

	<section id="mycelium" class="module-block">
		<MyceliumProbe />
	</section>

	<p class="disclaimer mono">
		{forge.lang === 'pt'
			? 'Tudo acima roda no navegador. Nenhum artefato, chave ou hash sai desta página.'
			: 'Everything above runs in the browser. No artifact, key or hash leaves this page.'}
	</p>
</section>

<style>
	.page {
		padding-block: clamp(2.8rem, 6.5vw, 5.5rem) 0;
	}

	.page__head {
		max-inline-size: 58rem;
	}

	.page__title {
		margin: 0.8rem 0 0;
		font-size: clamp(2.4rem, 6vw, 4.4rem);
	}

	.page__lede {
		margin: 1.3rem 0 0;
		max-inline-size: 58ch;
		color: var(--muted-foreground);
		font-size: 1rem;
		line-height: 1.65;
	}

	.index {
		display: grid;
		margin-block-start: 2.5rem;
		border-block: 1px solid var(--rule);
	}

	.index__item {
		display: grid;
		grid-template-columns: 2.2rem minmax(0, 1fr) auto;
		align-items: center;
		gap: 0.8rem;
		padding: 0.95rem 1rem;
		border-block-end: 1px solid var(--rule);
		color: inherit;
		text-decoration: none;
		transition: background-color var(--motion-snap) var(--ease-cybernetic);
	}

	.index__item:last-child {
		border-block-end: 0;
	}

	.index__item:hover {
		background: color-mix(in oklch, var(--surface-1) 64%, transparent);
	}

	.index__num {
		color: var(--primary);
		font-size: 0.72rem;
	}

	.index__label {
		font-family: var(--font-display);
		font-size: 1.1rem;
		font-weight: 500;
	}

	.index__state {
		color: var(--muted-foreground);
		font-size: 0.72rem;
		letter-spacing: 0.03em;
	}

	.module-block {
		padding-block: clamp(3rem, 6vw, 4.5rem) 0;
		scroll-margin-block-start: calc(var(--shell-height) + 1.5rem);
	}

	.module-block + .module-block {
		margin-block-start: clamp(3rem, 6vw, 4.5rem);
		padding-block-start: clamp(2.8rem, 5vw, 4rem);
		border-block-start: 1px solid var(--rule);
	}

	.disclaimer {
		margin: 4rem 0 0;
		padding-block: 1.1rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.76rem;
		letter-spacing: 0.02em;
	}

	@media (min-width: 720px) {
		.index {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.index__item {
			border-block-end: 0;
		}

		.index__item:first-child {
			padding-inline-start: 0;
		}

		.index__item + .index__item {
			border-inline-start: 1px solid var(--rule);
		}
	}
</style>
