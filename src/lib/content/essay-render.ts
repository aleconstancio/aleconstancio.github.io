import { marked } from 'marked'
import { createHighlighter, type Highlighter } from 'shiki'
import { essays, type EssayMeta, type EssayRecord } from './essays'
import type { Lang } from './site'

export interface EssayHeading {
	id: string
	text: string
}

export interface EssayBundle {
	meta: Record<Lang, EssayMeta>
	html: Record<Lang, string>
	headings: Record<Lang, EssayHeading[]>
	slug: string
}

let highlighterPromise: Promise<Highlighter> | null = null

function highlighter(): Promise<Highlighter> {
	highlighterPromise ??= createHighlighter({
		themes: ['github-light-default', 'github-dark-default'],
		langs: ['bash', 'json', 'sql', 'ts', 'typescript', 'go', 'markdown', 'python'],
	})
	return highlighterPromise
}

function slugifyHeading(text: string): string {
	return text
		.replace(/`([^`]+)`/g, '$1')
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
}

function escapeHtml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
}

function renderer(instance: Highlighter, headings: EssayHeading[]) {
	const render = new marked.Renderer()
	const usedIds = new Map<string, number>()

	render.heading = function ({ tokens, depth, text }) {
		const inner = this.parser.parseInline(tokens)
		const base = slugifyHeading(text) || 'section'
		const count = usedIds.get(base) ?? 0
		usedIds.set(base, count + 1)
		const id = count === 0 ? base : `${base}-${count + 1}`
		if (depth === 2) {
			headings.push({ id, text: text.replace(/`([^`]+)`/g, '$1') })
		}
		return `<h${depth} id="${id}">${inner}</h${depth}>\n`
	}
	render.code = ({ text, lang }: { text: string; lang?: string }) => {
		const language = lang && instance.getLoadedLanguages().includes(lang) ? lang : 'text'
		if (language === 'text') {
			return `<pre class="shiki"><code>${escapeHtml(text)}</code></pre>`
		}
		return instance.codeToHtml(text, {
			lang: language,
			themes: {
				light: 'github-light-default',
				dark: 'github-dark-default',
			},
			defaultColor: 'light',
		})
	}
	render.link = ({ href, title, text }: { href: string; title?: string | null; text: string }) => {
		const target = href.startsWith('http') ? ' target="_blank" rel="noreferrer"' : ''
		const titleAttr = title ? ` title="${escapeHtml(title)}"` : ''
		return `<a href="${escapeHtml(href)}"${titleAttr}${target}>${text}</a>`
	}
	return render
}

export async function renderMarkdown(
	markdown: string,
): Promise<{ html: string; headings: EssayHeading[] }> {
	const instance = await highlighter()
	const headings: EssayHeading[] = []
	const html = marked.parse(markdown, {
		renderer: renderer(instance, headings),
		gfm: true,
		async: false,
	}) as string
	return { html, headings }
}

export async function loadEssay(slug: string): Promise<EssayBundle | null> {
	const pt = essays.find((essay) => essay.slug === slug && essay.lang === 'pt')
	const en = essays.find((essay) => essay.slug === slug && essay.lang === 'en')
	const source = pt ?? en
	if (!source) return null
	const metaPt = pt ?? { ...source, lang: 'pt' as Lang }
	const metaEn = en ?? { ...source, lang: 'en' as Lang }
	const strip = ({ markdown: _markdown, ...meta }: EssayRecord): EssayMeta => meta
	const [renderedPt, renderedEn] = await Promise.all([
		renderMarkdown((pt ?? en)!.markdown),
		renderMarkdown((en ?? pt)!.markdown),
	])
	return {
		slug,
		meta: { pt: strip(metaPt), en: strip(metaEn) },
		html: { pt: renderedPt.html, en: renderedEn.html },
		headings: { pt: renderedPt.headings, en: renderedEn.headings },
	}
}
