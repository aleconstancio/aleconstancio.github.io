import type { DossierTrack, Lang } from './types'

export const SITE_ORIGIN = 'https://aleconstancio.github.io'

export const CONTACT = {
	name: 'Alexandre Constancio',
	email: 'alexandreconstancio14@gmail.com',
	mailto: 'mailto:alexandreconstancio14@gmail.com',
	github: 'https://github.com/aleconstancio',
	linkedin: 'https://www.linkedin.com/in/alexandreconstancio/',
	rss: '/rss.xml',
} as const

export const DOSSIER_FILES = {
	software: {
		en: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_EN.pdf',
		pt: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_PT.pdf',
	},
	data: {
		en: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf',
		pt: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf',
	},
	ai: {
		en: '/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf',
		pt: '/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf',
	},
} as const

export function buildCvVariants(
	tracks: DossierTrack[],
	primaryLang: Lang,
): { label: string; hint: string; href: string }[] {
	return tracks.flatMap((track) =>
		primaryLang === 'pt'
			? [
					{ label: `CV ${track.title} · PT (PDF)`, hint: track.scope, href: track.ptHref },
					{ label: `CV ${track.title} · EN (PDF)`, hint: track.scope, href: track.enHref },
				]
			: [
					{ label: `CV ${track.title} · EN (PDF)`, hint: track.scope, href: track.enHref },
					{ label: `CV ${track.title} · PT (PDF)`, hint: track.scope, href: track.ptHref },
				],
	)
}
