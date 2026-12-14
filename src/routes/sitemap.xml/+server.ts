import { essaySlugs } from '$lib/content/essays'
import { SITE_ORIGIN } from '$lib/content/site'
import type { RequestHandler } from './$types'

export const prerender = true

export const GET: RequestHandler = () => {
	const pages = ['/', '/projetos/', '/ensaios/']
	const essays = essaySlugs.map((slug) => `/ensaios/${slug}/`)
	const urls = [...pages, ...essays]
		.map((path) => `	<url><loc>${SITE_ORIGIN}${path}</loc></url>`)
		.join('\n')

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	})
}
