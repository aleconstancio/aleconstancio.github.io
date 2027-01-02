<script lang="ts">
	import HeroSextant from '$lib/brand/HeroSextant.svelte'
	import Seal from '$lib/brand/Seal.svelte'
	import Infobox from '$lib/components/Infobox.svelte'
	import { CONTACT } from '$lib/content/profile'
	import { portfolio } from '$lib/state.svelte'

	let { data } = $props()

	const copy = $derived(portfolio.copy)
	const art = $derived(copy.article)
	const featuredEssays = $derived(
		art.featuredEssaySlugs
			.map((slug) => data.essays[portfolio.lang].find((e) => e.slug === slug))
			.filter((e): e is NonNullable<typeof e> => Boolean(e)),
	)
	const liveProofs = $derived(copy.projects.items.filter((item) => item.demoTag))
	const isPt = $derived(portfolio.lang === 'pt')
	const primaryCv = $derived(copy.dossier.tracks[0]!)

	let emailCopied = $state(false)
	let heroAim = $state(0)
	let heroEl = $state<HTMLElement | null>(null)

	$effect(() => {
		const el = heroEl
		if (!el) return

		const onMove = (event: PointerEvent): void => {
			if (event.pointerType !== 'mouse') return
			const rect = el.getBoundingClientRect()
			if (!rect.width) return
			const normalized = ((event.clientX - rect.left) / rect.width - 0.5) * 2
			heroAim = Math.max(-1, Math.min(1, normalized))
		}

		const onLeave = (): void => {
			heroAim = 0
		}

		el.addEventListener('pointermove', onMove)
		el.addEventListener('pointerleave', onLeave)
		return () => {
			el.removeEventListener('pointermove', onMove)
			el.removeEventListener('pointerleave', onLeave)
		}
	})

	async function copyEmail(): Promise<void> {
		try {
			await navigator.clipboard.writeText(CONTACT.email)
			emailCopied = true
			setTimeout(() => (emailCopied = false), 1800)
		} catch {
			// Clipboard unavailable in restricted browser context
		}
	}
</script>

<svelte:head>
	<title>{copy.meta.title}</title>
</svelte:head>

<article class="wiki unigrid">
	<header class="wiki__header" data-portfolio-hero bind:this={heroEl}>
		<div class="wiki__header-copy">
			<h1 class="wiki__title serif">{art.title}</h1>
			<p class="wiki__thesis serif">
				{isPt
					? 'Dados, Software e Sistemas Precisos: fundações, produtos e inteligência verificável.'
					: 'Data, Software, and Precise Systems: foundations, products, and verifiable intelligence.'}
			</p>
			<p class="wiki__subtitle">{art.subtitle}</p>
			<p class="hatnote">
				{art.hatnoteBeforeSystems}<a class="wikilink" href="/projetos">{art.hatnoteSystemsLink}</a>{art.hatnoteBetween}<a class="wikilink" href="/ensaios">{art.hatnoteEssaysLink}</a>{art.hatnoteAfter}
			</p>
		</div>
		<div class="wiki__header-instrument">
			<HeroSextant aim={heroAim} />
		</div>
	</header>

	<div class="wiki__grid">
		<div class="wiki__lead">
			<section class="mob-hero" aria-label={isPt ? 'Resumo rápido' : 'Quick summary'}>
				<p class="mob-hero__thesis">{art.mobileThesis}</p>
				<div class="mob-hero__proofs">
					{#each liveProofs as proof}
						<a class="mob-hero__proof" href={`/projetos#${proof.id}`}>
							<span>{proof.shortName}</span>
							<span class="mob-hero__tag mono">● {proof.demoTag}</span>
						</a>
					{/each}
				</div>
				<div class="mob-hero__actions">
					<a class="btn-ink" href={CONTACT.mailto}>{copy.actions.contact}</a>
					<a class="btn-secondary" href={isPt ? primaryCv.ptHref : primaryCv.enHref} download>
						{copy.actions.resumePdf}
					</a>
				</div>
				<p class="mob-hero__meta mono">{art.infobox.status}</p>
			</section>

			<p class="lead-copy">
				<strong>Alexandre Constancio</strong> {art.leadBefore}<a class="wikilink" href="/projetos#postgres-rls">{art.leadPlatformLink}</a>{art.leadMiddle}<a class="wikilink" href="/projetos#probat">Probat</a>, <a class="wikilink" href="/projetos#magi">MAGI</a> &amp; <a class="wikilink" href="/projetos#cursus">CURSUS</a>{art.leadEnd}
			</p>

			<nav class="toc" aria-label={art.tocTitle}>
				<p class="toc__title mono">{art.tocTitle}</p>
				<ol class="toc__list">
					<li><a class="wikilink" href="#scope">{art.sections.scope}</a></li>
					<li><a class="wikilink" href="#career">{art.sections.career}</a></li>
					<li><a class="wikilink" href="#systems">{art.sections.systems}</a></li>
					<li><a class="wikilink" href="#services">{art.sections.services}</a></li>
					<li><a class="wikilink" href="#essays">{art.sections.essays}</a></li>
					<li><a class="wikilink" href="#references">{art.sections.references}</a></li>
					<li><a class="wikilink" href="#see-also">{art.sections.seeAlso}</a></li>
				</ol>
			</nav>
		</div>

		<aside class="wiki__infobox" aria-label={art.infobox.heading} data-portfolio-infobox>
			<Infobox title={art.infobox.heading} badge={art.infobox.status}>
				{#snippet leading()}
					<Seal size={24} framed interactive title={CONTACT.name} />
				{/snippet}

				<dl class="infobox__rows">
					{#each art.infobox.rows as row}
						<div class="infobox__row">
							<dt>{row.label}</dt>
							<dd class:mono={row.mono} class:infobox__mono={row.mono}>{row.value}</dd>
						</div>
					{/each}
				</dl>

				<div class="infobox__section">
					<h3 class="infobox__section-title">{art.infobox.resumesTitle}</h3>
					<ul class="pdf-list">
						{#each copy.dossier.tracks as track}
							<li>
								<span>{track.title}</span>
								<span class="pdf-list__langs mono">
									<a class="wikilink" href={track.enHref} download>EN</a>
									<span aria-hidden="true">·</span>
									<a class="wikilink" href={track.ptHref} download>PT</a>
								</span>
							</li>
						{/each}
					</ul>
				</div>

				<div class="infobox__section">
					<h3 class="infobox__section-title">{art.infobox.linksTitle}</h3>
					<div class="infobox__links mono">
						<div class="infobox__email-row">
							<a class="infobox__email" href={CONTACT.mailto}>{CONTACT.email}</a>
							<button type="button" class="infobox__copy mono" onclick={copyEmail}>
								[{emailCopied ? copy.actions.copied.toLowerCase() : copy.actions.copy.toLowerCase()}]
							</button>
						</div>
						<div class="infobox__socials">
							<a class="wikilink" href={CONTACT.github} target="_blank" rel="noreferrer">GitHub ↗</a>
							<span aria-hidden="true">·</span>
							<a class="wikilink" href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
							<span aria-hidden="true">·</span>
							<a class="wikilink" href={CONTACT.rss} target="_blank" rel="noreferrer">RSS ↗</a>
						</div>
					</div>
				</div>
			</Infobox>
		</aside>

		<div class="wiki__body">
			<section id="scope" class="wiki-section">
				<h2 class="wiki-h2 serif">{art.sections.scope}</h2>
				<table class="wiki-table">
					<thead>
						<tr>
							<th scope="col">{art.scopeHeaders.domain}</th>
							<th scope="col">{art.scopeHeaders.tools}</th>
						</tr>
					</thead>
					<tbody>
						{#each art.scopeRows as row}
							<tr>
								<th scope="row">{row.domain}</th>
								<td>{row.tools}</td>
							</tr>
						{/each}
					</tbody>
				</table>
				<p class="tooling-line">
					<span class="tooling-line__label mono">{art.tooling.label}:</span>{' '}
					{art.tooling.value}
				</p>
			</section>

			<section id="career" class="wiki-section">
				<h2 class="wiki-h2 serif">{art.sections.career}</h2>
				<div class="career-list">
					{#each art.career as item}
						<section class="career-entry">
							<div class="career-entry__head">
								<h3 class="career-entry__title serif">{item.heading}</h3>
								<span class="career-entry__period mono">
									{#if item.current}
										<span class="infobox__dot" aria-hidden="true"></span>
									{/if}
									{item.period} · {item.location}
								</span>
							</div>
							<p class="career-entry__role">{item.role}</p>
							<p class="career-entry__body">
								{item.body}{#if item.refIds?.length}
									{#each item.refIds as refId}
										{' '}<a class="cite-link mono" href={`#ref-${refId}`}>[{refId}]</a>
									{/each}
								{/if}
							</p>
							{#if item.seeHref && item.seeLabel}
								<p class="career-entry__see serif">
									<a class="wikilink" href={item.seeHref}>{item.seeLabel} →</a>
								</p>
							{/if}
						</section>
					{/each}
				</div>
			</section>

			<section id="systems" class="wiki-section">
				<div class="wiki-h2-row">
					<h2 class="wiki-h2 serif">{art.sections.systems}</h2>
					<a class="wikilink wiki-h2-more mono" href="/projetos">{copy.actions.allProjects} →</a>
				</div>
				<ul class="dir-list">
					{#each copy.projects.items as item}
						<li class="dir-row">
							<div class="dir-row__main">
								<a class="wikilink dir-row__name" href={`/projetos#${item.id}`}>{item.shortName}</a>
								<span class="dir-row__sep" aria-hidden="true">—</span>
								<span class="dir-row__desc">{item.summary}</span>
							</div>
							{#if item.demoTag}
								<a class="dir-row__live mono" href={`/projetos#${item.id}`}>[{item.demoTag}]</a>
							{:else}
								<span class="dir-row__status mono">{copy.projects.statusLabels[item.status].toLowerCase()}</span>
							{/if}
						</li>
					{/each}
				</ul>
			</section>

			<section id="services" class="wiki-section">
				<h2 class="wiki-h2 serif">{art.sections.services}</h2>
				<div class="career-list">
					{#each art.services as service}
						<section class="career-entry" id={service.id}>
							<h3 class="career-entry__title serif">{service.title}</h3>
							<p class="career-entry__body">{service.context}</p>
							<p class="service-delivery">{service.delivery}</p>
						</section>
					{/each}
				</div>
				<p class="services-note">
					{art.servicesNote}{' '}
					<a class="wikilink mono" href={CONTACT.mailto}>{CONTACT.email}</a>
				</p>
			</section>

			<section id="essays" class="wiki-section">
				<div class="wiki-h2-row">
					<h2 class="wiki-h2 serif">{art.sections.essays}</h2>
					<a class="wikilink wiki-h2-more mono" href="/ensaios">{copy.actions.allEssays} →</a>
				</div>
				<ul class="dir-list">
					{#each featuredEssays as essay}
						<li class="dir-row">
							<div class="dir-row__main">
								<a class="wikilink dir-row__name" href={`/ensaios/${essay.slug}`}>{essay.title}</a>
								<span class="dir-row__axis mono">· {copy.essays.axes[essay.axis]}</span>
							</div>
							<span class="dir-row__date mono">{essay.date}</span>
						</li>
					{/each}
				</ul>
			</section>

			<section id="references" class="wiki-section">
				<h2 class="wiki-h2 serif">{art.sections.references}</h2>
				<ol class="ref-list">
					{#each art.references as refItem}
						<li id={`ref-${refItem.id}`}>
							<span>{refItem.text}</span>
							{#if refItem.href}
								{' '}<a
									class="wikilink mono ref-link"
									href={refItem.href}
									target={refItem.external ? '_blank' : undefined}
									rel={refItem.external ? 'noreferrer' : undefined}
								>
									{refItem.external ? '↗' : '→'}
								</a>
							{/if}
						</li>
					{/each}
				</ol>
			</section>

			<section id="see-also" class="wiki-section">
				<h2 class="wiki-h2 serif">{art.sections.seeAlso}</h2>
				<ul class="see-list">
					{#each art.seeAlsoItems as item}
						<li>
							<a
								class="wikilink"
								href={item.href}
								target={item.external ? '_blank' : undefined}
								rel={item.external ? 'noreferrer' : undefined}
							>
								{item.label}{item.external ? ' ↗' : ''}
							</a>
							<span class="see-list__note"> — {item.note}</span>
						</li>
					{/each}
				</ul>
			</section>
		</div>
	</div>
</article>

<style>
	.wiki {
		padding-block: clamp(2rem, 4.5vw, 3.25rem) 0;
	}

	.wiki__header {
		position: relative;
		display: grid;
		gap: 1.25rem;
		padding: clamp(1.15rem, 2.5vw, 1.85rem);
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		overflow: hidden;
	}

	.wiki__header-copy {
		position: relative;
		z-index: 1;
		min-inline-size: 0;
	}

	.wiki__header-instrument {
		display: none;
		pointer-events: none;
	}

	.wiki__title {
		margin: 0;
		font-size: clamp(2.1rem, 4.2vw, 2.95rem);
		font-weight: 400;
		letter-spacing: -0.025em;
		line-height: 1.08;
	}

	.wiki__thesis {
		margin: 0.45rem 0 0;
		font-size: clamp(1.02rem, 1.5vw, 1.18rem);
		font-weight: 400;
		line-height: 1.38;
		color: var(--foreground);
	}

	.wiki__subtitle {
		margin: 0.3rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.84rem;
	}

	@media (min-width: 720px) {
		.wiki__header {
			grid-template-columns: minmax(0, 1.35fr) minmax(14rem, 22rem);
			align-items: center;
		}

		.wiki__header-instrument {
			display: block;
			block-size: 14.25rem;
			margin-block: -1.15rem -1.85rem;
			margin-inline-end: -1.25rem;
		}
	}

	.wiki__grid {
		display: grid;
		grid-template-areas:
			'lead'
			'infobox'
			'body';
		gap: 1.75rem 2.75rem;
		margin-block-start: 1.5rem;
		align-items: start;
	}

	.wiki__lead {
		grid-area: lead;
		display: grid;
		gap: 1.25rem;
	}

	.lead-copy {
		margin: 0;
		max-inline-size: 64ch;
		font-size: 0.985rem;
		line-height: 1.72;
		color: var(--foreground);
	}

	.toc {
		justify-self: start;
		min-inline-size: min(17rem, 100%);
		padding: 0.8rem 1rem;
		border: 1px solid var(--rule);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
	}

	.toc__title {
		margin: 0 0 0.45rem;
		color: var(--muted-foreground);
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.toc__list {
		margin: 0;
		padding-inline-start: 1.2rem;
		list-style: decimal;
		display: grid;
		gap: 0.22rem;
		font-size: 0.84rem;
		line-height: 1.45;
		color: var(--muted-foreground);
	}

	.toc__list li::marker {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--muted-foreground);
	}

	.wiki__infobox {
		grid-area: infobox;
	}

	.infobox__mono {
		font-size: 0.74rem !important;
		line-height: 1.5;
	}

	.pdf-list {
		margin: 0;
		padding: 0;
		list-style: none;
		display: grid;
		gap: 0.35rem;
	}

	.pdf-list li {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem;
		font-size: 0.82rem;
	}

	.pdf-list__langs {
		display: inline-flex;
		gap: 0.35rem;
		font-size: 0.74rem;
		color: var(--muted-foreground);
	}

	.infobox__links {
		display: grid;
		gap: 0.3rem;
		font-size: 0.75rem;
	}

	.infobox__email-row {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.35rem;
	}

	.infobox__email {
		color: var(--foreground);
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, var(--foreground) 32%, transparent);
		text-underline-offset: 0.22em;
		font-weight: 500;
		word-break: break-all;
	}

	.infobox__email:hover {
		text-decoration-color: var(--foreground);
	}

	.infobox__copy {
		appearance: none;
		border: 0;
		padding: 0;
		background: transparent;
		color: var(--muted-foreground);
		font-size: 0.68rem;
		cursor: pointer;
	}

	.infobox__copy:hover {
		color: var(--accent-blue);
	}

	.cite-link {
		color: var(--accent-blue);
		font-size: 0.72rem;
		text-decoration: none;
		vertical-align: super;
	}

	.cite-link:hover {
		color: var(--foreground);
		text-decoration: underline;
	}

	.ref-list {
		margin: 0;
		padding-inline-start: 1.3rem;
		list-style: decimal;
		display: grid;
		gap: 0.45rem;
		font-size: 0.87rem;
		line-height: 1.55;
		color: var(--muted-foreground);
	}

	.ref-list li::marker {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--muted-foreground);
	}

	.ref-link {
		font-size: 0.74rem;
		text-decoration: none;
	}

	.infobox__socials {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		color: var(--muted-foreground);
	}

	.wiki__body {
		grid-area: body;
		display: grid;
		gap: 2.35rem;
		max-inline-size: 64ch;
	}

	.wiki-section {
		scroll-margin-block-start: calc(var(--shell-height) + 1.25rem);
	}

	.wiki-h2-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		border-block-end: 1px solid var(--rule);
		margin-block-end: 0.9rem;
	}

	.wiki-h2-row .wiki-h2 {
		border-block-end: 0;
		margin-block-end: 0;
		padding-block-end: 0.35rem;
	}

	.wiki-h2-more {
		font-size: 0.74rem;
		white-space: nowrap;
	}

	.wiki-h2 {
		margin: 0 0 0.95rem;
		padding-block-end: 0.35rem;
		border-block-end: 1px solid var(--rule);
		font-size: 1.5rem;
		font-weight: 400;
		letter-spacing: -0.02em;
		line-height: 1.2;
	}

	.career-list {
		display: grid;
		gap: 1.45rem;
	}

	.career-entry__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.25rem 1rem;
	}

	.career-entry__title {
		margin: 0;
		font-size: 1.18rem;
		font-weight: 500;
		letter-spacing: -0.012em;
	}

	.career-entry__period {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--muted-foreground);
		font-size: 0.72rem;
	}

	.career-entry__role {
		margin: 0.15rem 0 0;
		color: var(--accent-blue);
		font-size: 0.86rem;
		font-weight: 500;
	}

	.career-entry__body {
		margin: 0.45rem 0 0;
		color: var(--foreground);
		font-size: 0.935rem;
		line-height: 1.66;
	}

	.career-entry__see {
		margin: 0.4rem 0 0;
		font-style: italic;
		font-size: 0.9rem;
	}

	.service-delivery {
		margin: 0.3rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.875rem;
		line-height: 1.58;
	}

	.services-note {
		margin: 1.15rem 0 0;
		padding-block-start: 0.75rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.85rem;
		line-height: 1.55;
	}

	.tooling-line {
		margin: 0.9rem 0 0;
		color: var(--muted-foreground);
		font-size: 0.84rem;
		line-height: 1.62;
	}

	.tooling-line__label {
		color: var(--foreground);
		font-size: 0.74rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.wiki-table {
		inline-size: 100%;
		border-collapse: collapse;
		font-size: 0.88rem;
		line-height: 1.55;
	}

	.wiki-table th,
	.wiki-table td {
		padding: 0.65rem 0.75rem 0.65rem 0;
		border-block-end: 1px solid var(--rule);
		text-align: start;
		vertical-align: top;
	}

	.wiki-table thead th {
		padding-block: 0.4rem 0.55rem;
		color: var(--muted-foreground);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 500;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		border-block-end-color: var(--border);
	}

	.wiki-table tbody th {
		inline-size: 32%;
		font-weight: 600;
		color: var(--foreground);
		white-space: nowrap;
		padding-inline-end: 1.25rem;
	}

	.wiki-table tbody td {
		color: var(--muted-foreground);
	}

	.dir-list {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.dir-row {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.25rem 1rem;
		padding-block: 0.65rem;
		border-block-end: 1px solid var(--rule);
		font-size: 0.92rem;
		line-height: 1.52;
	}

	.dir-row__main {
		min-inline-size: 0;
	}

	.dir-row__name {
		font-weight: 500;
	}

	.dir-row__sep {
		margin-inline: 0.35rem;
		color: var(--muted-foreground);
	}

	.dir-row__desc {
		color: var(--muted-foreground);
	}

	.dir-row__axis {
		margin-inline-start: 0.45rem;
		color: var(--muted-foreground);
		font-size: 0.72rem;
	}

	.dir-row__live {
		color: var(--primary);
		font-size: 0.72rem;
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
	}

	.dir-row__live:hover {
		text-decoration: underline;
	}

	.dir-row__status,
	.dir-row__date {
		color: var(--muted-foreground);
		font-size: 0.72rem;
		white-space: nowrap;
	}

	.see-list {
		margin: 0;
		padding-inline-start: 1.2rem;
		list-style: disc;
		display: grid;
		gap: 0.45rem;
		font-size: 0.91rem;
		line-height: 1.55;
	}

	.see-list li::marker {
		color: var(--muted-foreground);
	}

	.see-list__note {
		color: var(--muted-foreground);
	}

	@media (min-width: 640px) {
		.dir-row {
			flex-direction: row;
			align-items: baseline;
			justify-content: space-between;
		}

		.dir-row__main {
			flex: 1 1 auto;
		}
	}

	.mob-hero {
		display: grid;
		gap: 0.85rem;
		padding-block-end: 1.25rem;
		border-block-end: 1px solid var(--rule);
	}

	.mob-hero__thesis {
		margin: 0;
		font-size: var(--t-base);
		line-height: 1.56;
		color: var(--foreground);
	}

	.mob-hero__proofs {
		display: grid;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
	}

	.mob-hero__proof {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.56rem 0.75rem;
		border-block-end: 1px solid var(--rule);
		text-decoration: none;
		color: var(--foreground);
		font-size: var(--t-sm);
		font-weight: 500;
	}

	.mob-hero__proof:last-child {
		border-block-end: 0;
	}

	.mob-hero__tag {
		color: var(--primary);
		font-size: var(--t-2xs);
		white-space: nowrap;
	}

	.mob-hero__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.mob-hero__meta {
		margin: 0;
		color: var(--muted-foreground);
		font-size: var(--t-2xs);
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}

	@media (min-width: 860px) {
		.mob-hero {
			display: none;
		}

		.wiki__grid {
			grid-template-columns: minmax(0, 1fr) minmax(18rem, 21.5rem);
			grid-template-rows: auto 1fr;
			grid-template-areas:
				'lead infobox'
				'body infobox';
		}

		.wiki__infobox {
			position: sticky;
			top: calc(var(--shell-height) + 1.5rem);
		}
	}
</style>
