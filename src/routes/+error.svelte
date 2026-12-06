<script lang="ts">
	import { page } from '$app/state'
</script>

<section class="shell error">
	<p class="eyebrow">404</p>
	<h1 class="display">This path is not forged.</h1>
	<p>The route <code>{page.url.pathname}</code> does not exist in this workshop.</p>
	<a class="button-forge" data-variant="primary" href="/">Return to the forge</a>
</section>

<style>
	.error {
		padding-block: 18vh 8rem;
	}
</style>
