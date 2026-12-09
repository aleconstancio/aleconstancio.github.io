<script lang="ts">
	import { goto } from '$app/navigation'
	import { onMount } from 'svelte'

	onMount(() => {
		void goto('/', { replaceState: true })
	})
</script>

<svelte:head>
	<meta http-equiv="refresh" content="0;url=/" />
</svelte:head>

<section class="unigrid" style="padding-block: 4rem;">
	<p><a href="/">/</a></p>
</section>
