<script lang="ts">
	import { goto } from '$app/navigation'
	import { onMount } from 'svelte'

	onMount(() => {
		void goto('/ensaios/', { replaceState: true })
	})
</script>

<svelte:head>
	<meta http-equiv="refresh" content="0;url=/ensaios/" />
</svelte:head>

<section class="unigrid" style="padding-block: 4rem;">
	<p><a href="/ensaios/">/ensaios/</a></p>
</section>
