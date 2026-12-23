<script lang="ts">
	import { goto } from '$app/navigation'
	import { SITE_ORIGIN } from '$lib/content/profile'
	import { onMount } from 'svelte'

	const target = '/ensaios/'

	onMount(() => {
		void goto(target, { replaceState: true })
	})
</script>

<svelte:head>
	<title>Ensaios & Notas Técnicas — Alexandre Constancio</title>
	<meta name="robots" content="noindex, follow" />
	<link rel="canonical" href={`${SITE_ORIGIN}${target}`} />
	<meta http-equiv="refresh" content={`0;url=${target}`} />
</svelte:head>

<section class="unigrid" style="padding-block: 4rem;">
	<p><a href={target}>{target}</a></p>
</section>
