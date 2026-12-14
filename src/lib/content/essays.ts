import type { Lang } from './site'

export type EssayAxis = 'software' | 'data' | 'ai' | 'systems'
export type EssayKind = 'essay' | 'note' | 'anatomy'
export type EssayMaturity = 'stable' | 'maturing'
export type EssayMocId = 'contracts' | 'ethics' | 'governance'

export const ESSAY_TAGS = [
	'contracts',
	'consistency',
	'ontology',
	'entropy',
	'human-agency',
	'privacy',
	'cybernetics',
	'governance',
	'interfaces',
	'verifiability',
] as const

export type EssayTag = (typeof ESSAY_TAGS)[number]

export interface EssayMeta {
	slug: string
	lang: Lang
	title: string
	summary: string
	date: string
	axis: EssayAxis
	kind: EssayKind
	maturity: EssayMaturity
	mocs: EssayMocId[]
	tags: EssayTag[]
	linksTo: string[]
	projects: string[]
	note: string
	minutes: number
}

export interface EssayRecord extends EssayMeta {
	markdown: string
}

const sources = import.meta.glob('/src/content/essays/*.md', {
	eager: true,
	query: '?raw',
	import: 'default',
}) as Record<string, string>

function parseInlineArray(value: string): string[] {
	const trimmed = value.trim()
	if (!trimmed) return []
	const body = trimmed.startsWith('[') && trimmed.endsWith(']') ? trimmed.slice(1, -1) : trimmed
	return body
		.split(',')
		.map((part) => part.trim().replace(/^["']|["']$/g, ''))
		.filter(Boolean)
}

function parseFrontmatter(source: string): { data: Record<string, string>; body: string } {
	if (!source.startsWith('---')) return { data: {}, body: source }
	const end = source.indexOf('\n---', 3)
	if (end === -1) return { data: {}, body: source }
	const raw = source.slice(3, end).trim()
	const body = source.slice(end + 4).replace(/^\n+/, '')
	const data: Record<string, string> = {}
	for (const line of raw.split('\n')) {
		const separator = line.indexOf(':')
		if (separator <= 0) continue
		const key = line.slice(0, separator).trim()
		const value = line.slice(separator + 1).trim()
		data[key] = value
	}
	return { data, body }
}

function estimateMinutes(markdown: string): number {
	const words = markdown.split(/\s+/).filter(Boolean).length
	return Math.max(1, Math.round(words / 210))
}

function defaultAxisFor(slug: string): EssayAxis {
	if (slug.includes('esquema') || slug.includes('ontologias')) return 'data'
	if (slug.includes('probat') || slug.includes('orcamento') || slug.includes('etica')) return 'ai'
	if (slug.includes('codigo') || slug.includes('isomorfismo')) return 'systems'
	return 'software'
}

const VALID_TAGS = new Set<string>(ESSAY_TAGS)
const VALID_AXES = new Set<string>(['software', 'data', 'ai', 'systems'])
const VALID_KINDS = new Set<string>(['essay', 'note', 'anatomy'])
const VALID_MATURITY = new Set<string>(['stable', 'maturing'])
const VALID_MOCS = new Set<string>(['contracts', 'ethics', 'governance'])

function toRecord(path: string, source: string): EssayRecord {
	const { data, body } = parseFrontmatter(source)
	const slug =
		data.slug ||
		path
			.split('/')
			.pop()
			?.replace(/\.(pt|en)\.md$/, '')
			.replace(/\.md$/, '') ||
		''
	const lang: Lang = data.lang === 'en' ? 'en' : 'pt'
	const axis: EssayAxis = VALID_AXES.has(data.axis || '')
		? (data.axis as EssayAxis)
		: defaultAxisFor(slug)
	const kind: EssayKind = VALID_KINDS.has(data.kind || '')
		? (data.kind as EssayKind)
		: 'essay'
	const maturity: EssayMaturity = VALID_MATURITY.has(data.maturity || '')
		? (data.maturity as EssayMaturity)
		: 'stable'
	const tags = parseInlineArray(data.tags || '').filter((t): t is EssayTag => VALID_TAGS.has(t))
	const mocs = parseInlineArray(data.mocs || '').filter((m): m is EssayMocId => VALID_MOCS.has(m))
	const projects = parseInlineArray(data.projects || '')
	return {
		slug,
		lang,
		title: data.title || slug,
		summary: data.summary || '',
		date: data.date || '2026-01-01',
		axis,
		kind,
		maturity,
		mocs,
		tags,
		linksTo: parseInlineArray(data.linksTo || ''),
		projects,
		note: data.note || '',
		minutes: estimateMinutes(body),
		markdown: body,
	}
}

export const essays: EssayRecord[] = Object.entries(sources)
	.map(([path, source]) => toRecord(path, source))
	.sort((a, b) => (a.date < b.date ? 1 : -1))

export const essaySlugs: string[] = [...new Set(essays.map((essay) => essay.slug))]

export function essaysFor(lang: Lang): EssayMeta[] {
	return essays
		.filter((essay) => essay.lang === lang)
		.sort((a, b) => (a.date < b.date ? 1 : -1))
		.map(({ markdown: _markdown, ...meta }) => meta)
}

export function relatedFor(slug: string, lang: Lang): EssayMeta[] {
	const record = essays.find((essay) => essay.slug === slug && essay.lang === lang)
	if (!record) return []
	const links = new Set(record.linksTo)
	return essaysFor(lang).filter((essay) => links.has(essay.slug) || essay.linksTo.includes(slug))
}
