<script lang="ts">
	import { forge } from '$lib/state.svelte'

	const copy = $derived(forge.copy)
	const dossier = $derived(copy.dossier)
	const work = $derived(copy.work)
</script>

<svelte:head>
	<title>{dossier.title} — {copy.meta.title}</title>
	<meta name="description" content={dossier.lede} />
</svelte:head>

<section class="page shell">
	<header class="page__head">
		<h1 class="display page__title">{dossier.title}</h1>
		<p class="page__lede">{dossier.lede}</p>
	</header>

	<section class="block">
		<div class="block__head">
			<h2 class="display block__title">{dossier.cvTitle}</h2>
			<p class="block__lede">{dossier.cvLede}</p>
		</div>

		<div class="cvs">
			{#each dossier.cvs as cv}
				<a class="cv" href={cv.href} download>
					<span class="cv__pdf mono">PDF ↓</span>
					<span class="cv__label">{cv.label}</span>
					<span class="cv__description">{cv.description}</span>
				</a>
			{/each}
		</div>

		<div class="credentials-line">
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
			{#each dossier.services as service}
				<article class="service">
					<h3 class="service__title">{service.title}</h3>
					<p class="service__body">{service.body}</p>
				</article>
			{/each}
		</div>
	</section>

	<section class="block">
		<div class="contact">
			<div class="contact__copy">
				<h2 class="display contact__title">{dossier.contactTitle}</h2>
				<p class="contact__lede">{dossier.contactLede}</p>
				<ul class="contact__list">
					{#each dossier.availability as item}
						<li>{item}</li>
					{/each}
				</ul>
			</div>
			<div class="contact__actions">
				<a class="button-forge" data-variant="primary" href="mailto:alexandreconstancio14@gmail.com">
					alexandreconstancio14@gmail.com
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

	.block {
		padding-block: clamp(3.5rem, 6.5vw, 5rem) 0;
	}

	.block__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.6rem 2rem;
	}

	.block__title {
		margin: 0;
		font-size: clamp(1.6rem, 3vw, 2.25rem);
	}

	.block__lede {
		margin: 0;
		color: var(--muted-foreground);
		font-size: 0.94rem;
	}

	.cvs {
		display: grid;
		margin-block-start: 1.6rem;
		border-block-end: 1px solid var(--rule);
	}

	.cv {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		padding-block: 1.4rem;
		border-block-start: 1px solid var(--rule);
		color: inherit;
		text-decoration: none;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.cv:hover .cv__label {
		color: var(--primary);
	}

	.cv__pdf {
		color: var(--primary);
		font-size: 0.78rem;
	}

	.cv__label {
		font-family: var(--font-display);
		font-size: 1.15rem;
		font-weight: 500;
		line-height: 1.25;
		transition: color var(--motion-snap) var(--ease-cybernetic);
	}

	.cv__description {
		color: var(--muted-foreground);
		font-size: 0.9rem;
		line-height: 1.5;
	}

	.credentials-line {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.6rem 1.8rem;
		padding-block: 1rem;
		border-block-end: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.88rem;
	}

	.services {
		display: grid;
		margin-block-start: 1.6rem;
		border-block: 1px solid var(--rule);
	}

	.service {
		padding-block: 1.5rem;
		border-block-end: 1px solid var(--rule);
	}

	.service:last-child {
		border-block-end: 0;
	}

	.service__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.15rem;
		font-weight: 500;
	}

	.service__body {
		margin: 0.55rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.94rem;
		line-height: 1.6;
	}

	.contact {
		display: flex;
		flex-wrap: wrap;
		align-items: start;
		justify-content: space-between;
		gap: 1.8rem 2.5rem;
		padding-block-start: 2rem;
		border-block-start: 1px solid var(--rule);
	}

	.contact__copy {
		max-inline-size: 40rem;
	}

	.contact__title {
		margin: 0;
		font-size: clamp(1.6rem, 3vw, 2.2rem);
	}

	.contact__lede {
		margin: 0.65rem 0 0;
		color: var(--foreground);
		font-size: 1.05rem;
	}

	.contact__list {
		display: grid;
		gap: 0.45rem;
		margin: 1rem 0 0;
		padding-inline-start: 1.1rem;
		color: var(--muted-foreground);
		font-size: 0.92rem;
		line-height: 1.55;
	}

	.contact__actions {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	@media (min-width: 720px) {
		.cvs {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.cv {
			padding: 1.5rem;
		}

		.cv:nth-child(odd) {
			padding-inline-start: 0;
		}

		.cv:nth-child(even) {
			border-inline-start: 1px solid var(--rule);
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

	@media (min-width: 1000px) {
		.cvs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.cv {
			border-block-end: 0;
		}

		.cv:first-child {
			padding-inline-start: 0;
		}

		.cv:nth-child(odd) {
			padding-inline-start: 1.5rem;
		}

		.cv:first-child {
			padding-inline-start: 0;
		}

		.cv + .cv {
			border-inline-start: 1px solid var(--rule);
		}
	}
</style>
