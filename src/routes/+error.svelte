<script lang="ts">
	import { page } from '$app/state'
	import { forge } from '$lib/state.svelte'

	const err = $derived(forge.copy.error)
</script>

<section class="shell error">
	<p class="eyebrow">404</p>
	<h1 class="display error__title">{err.title}</h1>
	<p class="error__body"><code>{page.url.pathname}</code> {err.body}</p>
	<a class="button-forge" data-variant="primary" href="/">{err.back}</a>
</section>

<style>
	.error {
		padding-block: 16vh 8rem;
	}

	.error__title {
		margin: 0.8rem 0 0;
		font-size: clamp(2.2rem, 5vw, 4rem);
	}

	.error__body {
		margin: 1rem 0 1.8rem;
		color: var(--muted-foreground);
		font-size: 0.95rem;
	}

	.error__body code {
		color: var(--foreground);
		font-family: var(--font-mono);
	}
</style>
