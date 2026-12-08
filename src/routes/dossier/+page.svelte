<script lang="ts">
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy)
	const dossier = $derived(copy.dossier)
	const work = $derived(copy.work)
</script>

<svelte:head>
	<title>{dossier.eyebrow} — {copy.meta.title}</title>
	<meta name="description" content={dossier.lede} />
</svelte:head>

<section class="page shell">
	<header class="page__head">
		<p class="eyebrow">{dossier.eyebrow}</p>
		<h1 class="display page__title">{dossier.title}</h1>
		<p class="page__lede">{dossier.lede}</p>
	</header>

	<section class="block">
		<div class="block__head">
			<h2 class="display block__title">{dossier.cvTitle}</h2>
			<p class="block__lede">{dossier.cvLede}</p>
		</div>

		<div class="cvs">
			{#each dossier.cvs as cv, index}
				<a class="cv card-forge" href={cv.href} download>
					<div class="cv__top">
						<span class="mono cv__index">0{index + 1}</span>
						<span class="mono cv__pdf">PDF ↓</span>
					</div>
					<span class="cv__label">{cv.label}</span>
					<span class="cv__description">{cv.description}</span>
				</a>
			{/each}
		</div>

		<div class="credentials-strip mono">
			<span>{work.education.institution} — {work.education.degree} ({work.education.period})</span>
			<span>{work.languages.join(' · ')}</span>
		</div>
	</section>

	<section class="block">
		<div class="block__head">
			<h2 class="display block__title">{dossier.servicesTitle}</h2>
			<p class="block__lede">{dossier.servicesLede}</p>
		</div>

		<div class="services">
			{#each dossier.services as service, index}
				<article class="service">
					<span class="mono service__index">0{index + 1}</span>
					<h3 class="service__title">{service.title}</h3>
					<p class="service__body">{service.body}</p>
				</article>
			{/each}
		</div>
	</section>

	<section class="block">
		<div class="contact">
			<div class="contact__copy">
				<p class="eyebrow">{dossier.contactTitle}</p>
				<p class="contact__lede">{dossier.contactLede}</p>
				<ul class="contact__rules">
					{#each dossier.contactRules as rule}
						<li>{rule}</li>
					{/each}
				</ul>
			</div>
			<div class="contact__actions">
				<a class="button-forge" data-variant="primary" href="mailto:alexandreconstancio14@gmail.com">
					alexandreconstancio14@gmail.com ↗
				</a>
				<a class="button-forge" href="https://www.linkedin.com/in/alexandreconstancio/" target="_blank" rel="noreferrer">
					LinkedIn ↗
				</a>
				<a class="button-forge" href="https://github.com/aleconstancio" target="_blank" rel="noreferrer">
					GitHub ↗
				</a>
			</div>
		</div>
	</section>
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
		max-inline-size: 24ch;
		font-size: clamp(2.4rem, 6vw, 4.4rem);
	}

	.page__lede {
		margin: 1.3rem 0 0;
		max-inline-size: 58ch;
		color: var(--muted-foreground);
		font-size: 1rem;
		line-height: 1.65;
	}

	.block {
		padding-block: clamp(3.5rem, 6.5vw, 5.5rem) 0;
	}

	.block__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		border-block-end: 1px solid var(--rule);
		padding-block-end: 0.85rem;
	}

	.block__title {
		margin: 0;
		font-size: clamp(1.6rem, 3vw, 2.4rem);
	}

	.block__lede {
		margin: 0;
		max-inline-size: 44ch;
		color: var(--muted-foreground);
		font-size: 0.88rem;
		line-height: 1.5;
	}

	.cvs {
		display: grid;
		gap: 0.85rem;
		margin-block-start: 1.5rem;
	}

	.cv {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		padding: 1.2rem;
		color: inherit;
		text-decoration: none;
		transition:
			border-color var(--motion-snap) var(--ease-cybernetic),
			background-color var(--motion-snap) var(--ease-cybernetic),
			transform var(--motion-morph) var(--ease-cybernetic);
	}

	.cv:hover {
		border-color: var(--primary);
		background: var(--surface-1);
		transform: translateY(-2px);
	}

	.cv__top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-block-end: 0.45rem;
	}

	.cv__index {
		color: var(--muted-foreground);
		font-size: 0.72rem;
	}

	.cv__pdf {
		color: var(--primary);
		font-size: 0.72rem;
	}

	.cv__label {
		font-family: var(--font-display);
		font-size: 1.12rem;
		font-weight: 500;
		line-height: 1.25;
	}

	.cv__description {
		color: var(--muted-foreground);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.credentials-strip {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem 1.5rem;
		margin-block-start: 1.4rem;
		padding-block: 0.85rem;
		border-block: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.76rem;
	}

	.services {
		display: grid;
		margin-block-start: 1.4rem;
		border-block: 1px solid var(--rule);
	}

	.service {
		padding-block: 1.5rem;
		border-block-end: 1px solid var(--rule);
	}

	.service:last-child {
		border-block-end: 0;
	}

	.service__index {
		color: var(--primary);
		font-size: 0.72rem;
	}

	.service__title {
		margin: 0.45rem 0 0;
		font-family: var(--font-display);
		font-size: 1.15rem;
		font-weight: 500;
		line-height: 1.3;
	}

	.service__body {
		margin: 0.55rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.88rem;
		line-height: 1.62;
	}

	.block:last-child {
		padding-block-end: 0;
	}

	.contact {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.8rem;
		padding: clamp(1.6rem, 3vw, 2.4rem);
		border: 1px solid var(--border-subtle);
		border-inline-start: 2px solid var(--primary);
		border-radius: var(--radius-md);
		background: color-mix(in oklch, var(--surface-1) 74%, transparent);
	}

	.contact__copy {
		max-inline-size: 40rem;
	}

	.contact__lede {
		margin: 0.75rem 0 0;
		font-family: var(--font-display);
		font-size: 1.25rem;
		line-height: 1.35;
	}

	.contact__rules {
		display: grid;
		gap: 0.45rem;
		margin: 1.1rem 0 0;
		padding: 0;
		list-style: none;
	}

	.contact__rules li {
		position: relative;
		padding-inline-start: 1.05rem;
		color: var(--muted-foreground);
		font-size: 0.86rem;
		line-height: 1.55;
	}

	.contact__rules li::before {
		content: '';
		position: absolute;
		inset-block-start: 0.62em;
		inset-inline-start: 0;
		inline-size: 0.4rem;
		block-size: 1px;
		background: var(--primary);
	}

	.contact__actions {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	@media (min-width: 680px) {
		.cvs {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.services {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.service {
			padding: 1.6rem;
		}

		.service:nth-child(odd) {
			padding-inline-start: 0;
		}

		.service:nth-child(even) {
			border-inline-start: 1px solid var(--rule);
		}

		.service:nth-last-child(-n + 2) {
			border-block-end: 0;
		}
	}

	@media (min-width: 960px) {
		.cvs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
</style>
