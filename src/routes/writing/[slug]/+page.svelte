<script lang="ts">
	import { goto } from '$app/navigation'
	import { page } from '$app/state'
	import { SITE_ORIGIN } from '$lib/content/profile'
	import { onMount } from 'svelte'

	let { data } = $props()

	const target = $derived(`/ensaios/${page.params.slug ?? ''}/`)
	const title = $derived(`${data.essay.meta.pt.title} — Alexandre Constancio`)

	onMount(() => {
		void goto(target, { replaceState: true })
	})
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="robots" content="noindex, follow" />
	<link rel="canonical" href={`${SITE_ORIGIN}${target}`} />
	<meta http-equiv="refresh" content={`0;url=${target}`} />
</svelte:head>

<section class="unigrid" style="padding-block: 4rem;">
	<p><a href={target}>{target}</a></p>
</section>
