import { essaysFor } from '$lib/content/essays'
import { site } from '$lib/content/site'
import type { RequestHandler } from './$types'

export const prerender = true

function escapeXml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;')
}

export const GET: RequestHandler = () => {
	const essays = essaysFor('pt')
	const items = essays
		.map(
			(essay) => `		<item>
			<title>${escapeXml(essay.title)}</title>
			<link>https://aleconstancio.github.io/ensaios/${essay.slug}/</link>
			<guid isPermaLink="true">https://aleconstancio.github.io/ensaios/${essay.slug}/</guid>
			<pubDate>${new Date(`${essay.date}T09:00:00-03:00`).toUTCString()}</pubDate>
			<description>${escapeXml(essay.summary)}</description>
		</item>`,
		)
		.join('\n')

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>${escapeXml(site.pt.meta.title)}</title>
		<link>https://aleconstancio.github.io/ensaios/</link>
		<description>${escapeXml(site.pt.meta.description)}</description>
		<language>pt-BR</language>
		<atom:link href="https://aleconstancio.github.io/rss.xml" rel="self" type="application/rss+xml" />
${items}
	</channel>
</rss>
`

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
		},
	})
}
