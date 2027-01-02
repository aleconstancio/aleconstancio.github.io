<script lang="ts">
	import { page } from '$app/state'
	import { portfolio } from '$lib/state.svelte'

	const err = $derived(portfolio.copy.error)
</script>

<section class="unigrid error">
	<h1 class="error__title serif">{err.title}</h1>
	<p class="error__body"><code>{page.url.pathname}</code> {err.body}</p>
	<a class="btn-ink" href="/">{err.back}</a>
</section>

<style>
	.error {
		padding-block: 14vh 8rem;
	}

	.error__title {
		margin: 0;
		font-size: clamp(2.1rem, 4.6vw, 3.4rem);
		font-weight: 400;
		letter-spacing: -0.025em;
	}

	.error__body {
		margin: 1rem 0 1.8rem;
		color: var(--muted-foreground);
		font-size: 1rem;
	}

	.error__body code {
		color: var(--foreground);
		font-family: var(--font-mono);
	}
</style>
