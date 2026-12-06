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
		padding-block: clamp(3rem, 7vw, 6rem) 0;
	}

	.page__head {
		max-inline-size: 58rem;
	}

	.page__title {
		margin: 0.8rem 0 0;
		font-size: clamp(2.4rem, 6vw, 4.6rem);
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
		gap: 1px;
		margin-block-start: 2.5rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		overflow: hidden;
		background: var(--border-subtle);
	}

	.index__item {
		display: grid;
		grid-template-columns: 2rem minmax(0, 1fr) auto;
		align-items: center;
		gap: 0.7rem;
		padding: 0.7rem 0.9rem;
		background: var(--surface-0);
		color: inherit;
		text-decoration: none;
	}

	.index__item:hover {
		background: var(--surface-1);
	}

	.index__num {
		color: var(--border-strong);
		font-size: 0.62rem;
	}

	.index__label {
		font-family: var(--font-display);
		font-size: 1.05rem;
	}

	.index__state {
		color: var(--muted-foreground);
		font-size: 0.6rem;
		letter-spacing: 0.04em;
	}

	.module-block {
		padding-block: clamp(3rem, 6vw, 5rem) 0;
		scroll-margin-block-start: calc(var(--shell-height) + 1.5rem);
	}

	.module-block + .module-block {
		margin-block-start: clamp(3rem, 6vw, 5rem);
		padding-block-start: clamp(2.5rem, 5vw, 4rem);
		border-block-start: 1px solid var(--rule);
	}

	.disclaimer {
		margin: 4rem 0 0;
		padding-block: 1rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.62rem;
		letter-spacing: 0.02em;
	}

	@media (min-width: 720px) {
		.index {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
