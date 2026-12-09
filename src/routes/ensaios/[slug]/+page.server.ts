import { error } from '@sveltejs/kit'
import { essaySlugs, relatedFor } from '$lib/content/essays'
import { loadEssay } from '$lib/content/essay-render'
import type { EntryGenerator, PageServerLoad } from './$types'

export const prerender = true

export const entries: EntryGenerator = () => essaySlugs.map((slug) => ({ slug }))

export const load: PageServerLoad = async ({ params }) => {
	const essay = await loadEssay(params.slug)
	if (!essay) throw error(404, 'Essay not found')
	return {
		essay,
		related: {
			pt: relatedFor(params.slug, 'pt'),
			en: relatedFor(params.slug, 'en'),
		},
	}
}
