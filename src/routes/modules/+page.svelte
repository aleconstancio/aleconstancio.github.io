<script lang="ts">
	import { goto } from '$app/navigation'
	import { onMount } from 'svelte'

	onMount(() => {
		void goto('/projetos/', { replaceState: true })
	})
</script>

<svelte:head>
	<meta http-equiv="refresh" content="0;url=/projetos/" />
</svelte:head>

<section class="unigrid" style="padding-block: 4rem;">
	<p><a href="/projetos/">/projetos/</a></p>
</section>
