<script lang="ts">
	import MagiModule from '$lib/components/MagiModule.svelte'
	import MyceliumProbe from '$lib/components/MyceliumProbe.svelte'
	import ProbatSandbox from '$lib/components/ProbatSandbox.svelte'
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy)
	const modules = $derived(copy.modules)

	const links = $derived([
		{ id: 'magi', label: modules.magi.label, state: 'MIT' },
		{ id: 'probat', label: modules.probat.label, state: 'MIT' },
		{ id: 'mycelium', label: modules.mycelium.label, state: 'OKLCH / APCA' },
	])
</script>

<svelte:head>
	<title>{modules.title} — {copy.meta.title}</title>
	<meta name="description" content={modules.lede} />
</svelte:head>

<section class="page shell">
	<header class="page__head">
		<h1 class="display page__title">{modules.title}</h1>
		<p class="page__lede">{modules.lede}</p>
	</header>

	<nav class="index" aria-label={modules.title}>
		{#each links as link}
			<a class="index__item" href={`#${link.id}`}>
				<span class="index__label">{link.label}</span>
				<span class="index__state mono">{link.state}</span>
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
</section>

<style>
	.page {
		padding-block: clamp(3rem, 6.5vw, 5.5rem) 0;
	}

	.page__head {
		max-inline-size: 58rem;
	}

	.page__title {
		margin: 0;
		font-size: clamp(2.4rem, 5.5vw, 4rem);
	}

	.page__lede {
		margin: 1rem 0 0;
		max-inline-size: 56ch;
		color: var(--muted-foreground);
		font-size: 1.04rem;
		line-height: 1.62;
	}

	.index {
		display: grid;
		margin-block-start: 2rem;
		border-block: 1px solid var(--rule);
	}

	.index__item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
		padding: 0.95rem 0;
		border-block-end: 1px solid var(--rule);
		color: inherit;
		text-decoration: none;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.index__item:last-child {
		border-block-end: 0;
	}

	.index__item:hover .index__label {
		color: var(--primary);
	}

	.index__label {
		font-family: var(--font-display);
		font-size: 1.1rem;
		font-weight: 500;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.index__state {
		color: var(--muted-foreground);
		font-size: 0.78rem;
	}

	.module-block {
		padding-block: clamp(3.2rem, 6vw, 4.5rem) 0;
		scroll-margin-block-start: calc(var(--shell-height) + 1.5rem);
	}

	.module-block + .module-block {
		margin-block-start: clamp(3rem, 6vw, 4.5rem);
		padding-block-start: clamp(2.8rem, 5vw, 4rem);
		border-block-start: 1px solid var(--rule);
	}

	@media (min-width: 720px) {
		.index {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.index__item {
			padding: 0.95rem 1.4rem;
			border-block-end: 0;
		}

		.index__item:first-child {
			padding-inline-start: 0;
		}

		.index__item:last-child {
			padding-inline-end: 0;
		}

		.index__item + .index__item {
			border-inline-start: 1px solid var(--rule);
		}
	}
</style>
