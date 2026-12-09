<script lang="ts">
	import { page } from '$app/state'
	import { forge } from '$lib/state.svelte'

	const err = $derived(forge.copy.error)
</script>

<section class="unigrid error">
	<h1 class="error__title">{err.title}</h1>
	<p class="error__body"><code>{page.url.pathname}</code> {err.body}</p>
	<a class="btn-primary" href="/">{err.back}</a>
</section>

<style>
	.error {
		padding-block: 14vh 8rem;
	}

	.error__title {
		margin: 0;
		font-size: clamp(2rem, 4.5vw, 3.2rem);
		font-weight: 600;
		letter-spacing: -0.03em;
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
