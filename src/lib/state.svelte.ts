import { site, type Lang, type SiteCopy } from './content/site'

export type ThemeMode = 'light' | 'dark'

const LANG_KEY = 'portfolio:lang'
const THEME_KEY = 'portfolio:theme'

function readStorage(key: string): string | null {
	if (typeof localStorage === 'undefined') return null
	try {
		return localStorage.getItem(key)
	} catch {
		return null
	}
}

function writeStorage(key: string, value: string): void {
	if (typeof localStorage === 'undefined') return
	try {
		localStorage.setItem(key, value)
	} catch {
		// Storage might be blocked; in-memory state stays authoritative.
	}
}

class PortfolioState {
	lang = $state<Lang>('pt')
	theme = $state<ThemeMode>('light')
	paletteOpen = $state(false)
	mounted = $state(false)

	get copy(): SiteCopy {
		return site[this.lang]
	}

	init(): void {
		if (this.mounted) return
		this.mounted = true

		const storedLang = readStorage(LANG_KEY)
		if (storedLang === 'en' || storedLang === 'pt') {
			this.lang = storedLang
		} else if (typeof navigator !== 'undefined' && !navigator.language.toLowerCase().startsWith('pt')) {
			this.lang = 'en'
		}

		const storedTheme = readStorage(THEME_KEY)
		if (storedTheme === 'light' || storedTheme === 'dark') {
			this.theme = storedTheme
		}

		this.applyDocumentLang()
		this.applyDocumentTheme()
	}

	setLang(lang: Lang): void {
		this.lang = lang
		writeStorage(LANG_KEY, lang)
		this.applyDocumentLang()
	}

	toggleLang(): void {
		this.setLang(this.lang === 'pt' ? 'en' : 'pt')
	}

	setTheme(theme: ThemeMode): void {
		this.theme = theme
		writeStorage(THEME_KEY, theme)
		this.applyDocumentTheme()
	}

	toggleTheme(): void {
		this.setTheme(this.theme === 'light' ? 'dark' : 'light')
	}

	openPalette(): void {
		this.paletteOpen = true
	}

	closePalette(): void {
		this.paletteOpen = false
	}

	private applyDocumentLang(): void {
		if (typeof document === 'undefined') return
		document.documentElement.lang = this.lang === 'pt' ? 'pt-BR' : 'en'
	}

	private applyDocumentTheme(): void {
		if (typeof document === 'undefined') return
		document.documentElement.dataset.theme = this.theme
	}
}

export const portfolio = new PortfolioState()
