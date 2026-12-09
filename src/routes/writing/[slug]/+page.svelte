<script lang="ts">
	import { goto } from '$app/navigation'
	import { page } from '$app/state'
	import { onMount } from 'svelte'

	const target = $derived(`/ensaios/${page.params.slug ?? ''}/`)

	onMount(() => {
		void goto(target, { replaceState: true })
	})
</script>

<svelte:head>
	<meta http-equiv="refresh" content={`0;url=${target}`} />
</svelte:head>

<section class="unigrid" style="padding-block: 4rem;">
	<p><a href={target}>{target}</a></p>
</section>
