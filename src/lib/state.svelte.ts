import { site, type Lang, type RoleId, type SiteCopy } from './content/site'

const LANG_KEY = 'forge:lang'
const ROLE_KEY = 'forge:role'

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
		// Storage might be blocked; the in-memory state stays authoritative.
	}
}

class ForgeState {
	lang = $state<Lang>('pt')
	role = $state<RoleId>('forge')
	paletteOpen = $state(false)
	mounted = $state(false)

	get copy(): SiteCopy {
		return site[this.lang]
	}

	init(): void {
		if (this.mounted) return
		this.mounted = true
		const storedLang = readStorage(LANG_KEY)
		const storedRole = readStorage(ROLE_KEY)
		if (storedLang === 'en' || storedLang === 'pt') {
			this.lang = storedLang
		} else if (typeof navigator !== 'undefined' && !navigator.language.toLowerCase().startsWith('pt')) {
			this.lang = 'en'
		}
		if (storedRole === 'forge' || storedRole === 'ai' || storedRole === 'data' || storedRole === 'lead') {
			this.role = storedRole
		}
		this.applyDocumentLang()
	}

	setLang(lang: Lang): void {
		this.lang = lang
		writeStorage(LANG_KEY, lang)
		this.applyDocumentLang()
	}

	toggleLang(): void {
		this.setLang(this.lang === 'pt' ? 'en' : 'pt')
	}

	setRole(role: RoleId): void {
		this.role = role
		writeStorage(ROLE_KEY, role)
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
}

export const forge = new ForgeState()
