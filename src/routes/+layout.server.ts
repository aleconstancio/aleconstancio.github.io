import { essaysFor } from '$lib/content/essays'
import type { LayoutServerLoad } from './$types'

export const load: LayoutServerLoad = () => ({
	essays: {
		pt: essaysFor('pt'),
		en: essaysFor('en'),
	},
})
