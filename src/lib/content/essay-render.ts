import { marked } from 'marked'
import { createHighlighter, type Highlighter } from 'shiki'
import { essays, type EssayMeta, type EssayRecord } from './essays'
import type { Lang } from './site'

export interface EssayBundle {
	meta: Record<Lang, EssayMeta>
	html: Record<Lang, string>
	slug: string
}

let highlighterPromise: Promise<Highlighter> | null = null

function highlighter(): Promise<Highlighter> {
	highlighterPromise ??= createHighlighter({
		themes: ['github-dark-default'],
		langs: ['bash', 'json', 'sql', 'ts', 'typescript', 'go', 'markdown'],
	})
	return highlighterPromise
}

function escapeHtml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
}

function renderer(instance: Highlighter) {
	const render = new marked.Renderer()
	render.code = ({ text, lang }: { text: string; lang?: string }) => {
		const language = lang && instance.getLoadedLanguages().includes(lang) ? lang : 'text'
		if (language === 'text') {
			return `<pre class="shiki"><code>${escapeHtml(text)}</code></pre>`
		}
		return instance.codeToHtml(text, { lang: language, theme: 'github-dark-default' })
	}
	render.link = ({ href, title, text }: { href: string; title?: string | null; text: string }) => {
		const target = href.startsWith('http') ? ' target="_blank" rel="noreferrer"' : ''
		const titleAttr = title ? ` title="${escapeHtml(title)}"` : ''
		return `<a href="${escapeHtml(href)}"${titleAttr}${target}>${text}</a>`
	}
	return render
}

export async function renderMarkdown(markdown: string): Promise<string> {
	const instance = await highlighter()
	return marked.parse(markdown, { renderer: renderer(instance), gfm: true, async: false }) as string
}

export async function loadEssay(slug: string): Promise<EssayBundle | null> {
	const pt = essays.find((essay) => essay.slug === slug && essay.lang === 'pt')
	const en = essays.find((essay) => essay.slug === slug && essay.lang === 'en')
	const source = pt ?? en
	if (!source) return null
	const metaPt = pt ?? { ...source, lang: 'pt' as Lang }
	const metaEn = en ?? { ...source, lang: 'en' as Lang }
	const strip = ({ markdown: _markdown, ...meta }: EssayRecord): EssayMeta => meta
	return {
		slug,
		meta: { pt: strip(metaPt), en: strip(metaEn) },
		html: {
			pt: await renderMarkdown((pt ?? en)!.markdown),
			en: await renderMarkdown((en ?? pt)!.markdown),
		},
	}
}
