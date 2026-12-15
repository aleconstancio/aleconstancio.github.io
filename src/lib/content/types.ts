import type { EssayAxis, EssayKind, EssayMaturity, EssayMocId, EssayTag } from './essays'

export type Lang = 'en' | 'pt'
export type ProjectLens = 'all' | 'product' | 'data' | 'ai'
export type MaturityState = 'OPEN SOURCE' | 'PRODUCAO' | 'CONSTRUCAO'

export interface CareerEntry {
	id: string
	heading: string
	period: string
	location: string
	role: string
	body: string
	current?: boolean
	seeHref?: string
	seeLabel?: string
	refIds?: string[]
}

export interface ScopeRow {
	domain: string
	tools: string
}

export interface ServiceItem {
	id: string
	title: string
	context: string
	delivery: string
}

export interface InfoboxRow {
	label: string
	value: string
	mono?: boolean
}

export interface DossierTrack {
	id: 'software' | 'data' | 'ai'
	title: string
	shortTitle: string
	scope: string
	enHref: string
	ptHref: string
}

export interface FlowNode {
	label: string
	kind: 'tech' | 'human'
}

export interface ProjectRecord {
	id: string
	shortName: string
	lenses: Exclude<ProjectLens, 'all'>[]
	status: MaturityState
	title: string
	subtitle: string
	summary: string
	thesis: string
	constraint: string
	flow: FlowNode[]
	decisions: string[]
	outcome: string
	stack: string[]
	demo?: 'magi' | 'probat' | 'mycelium'
	demoTag?: string
	repo?: string
}

export interface ModuleStep {
	id: string
	name: string
	role: string
	enforces: string
}

export interface SiteCopy {
	meta: { title: string; description: string }
	nav: { home: string; projects: string; essays: string }
	actions: {
		openPalette: string
		toggleTheme: string
		language: string
		menu: string
		close: string
		copy: string
		copied: string
		reset: string
		backToEssays: string
		readEssay: string
		inspectAdr: string
		collapseAdr: string
		allProjects: string
		allEssays: string
	}
	article: {
		title: string
		subtitle: string
		hatnoteBeforeSystems: string
		hatnoteSystemsLink: string
		hatnoteBetween: string
		hatnoteEssaysLink: string
		hatnoteAfter: string
		leadBefore: string
		leadMiddle: string
		leadEnd: string
		tocTitle: string
		sections: {
			career: string
			services: string
			scope: string
			systems: string
			essays: string
			references: string
			seeAlso: string
		}
		scopeHeaders: { domain: string; tools: string }
		scopeRows: ScopeRow[]
		tooling: { label: string; value: string }
		servicesNote: string
		services: ServiceItem[]
		career: CareerEntry[]
		featuredEssaySlugs: string[]
		references: { id: string; text: string; href?: string; external?: boolean }[]
		seeAlsoItems: { label: string; note: string; href: string; external?: boolean }[]
		infobox: {
			heading: string
			status: string
			rows: InfoboxRow[]
			resumesTitle: string
			linksTitle: string
		}
	}
	dossier: {
		tracks: DossierTrack[]
	}
	projects: {
		title: string
		subtitle: string
		hatnote: string
		jumpLabel: string
		filters: Record<ProjectLens, string>
		statusLabels: Record<MaturityState, string>
		adrLabels: {
			constraint: string
			flow: string
			decisions: string
			outcome: string
			humanNode: string
			techNode: string
			repo: string
			status: string
			scope: string
			stack: string
			proof: string
			source: string
			relatedEssays: string
		}
		items: ProjectRecord[]
		magi: {
			label: string
			install: string
			cycle: string
			steps: ModuleStep[]
			note: string
		}
		probat: {
			label: string
			artifactLabel: string
			artifactPlaceholder: string
			stepApprove: string
			stepTamper: string
			stepRevoke: string
			stepBundle: string
			stepForge: string
			download: string
			statusApproved: string
			statusStale: string
			statusUnsigned: string
			statusForged: string
			statusVerified: string
			statusTampered: string
			challengeHash: string
			boundHash: string
			explain: string
		}
		mycelium: {
			label: string
			foreground: string
			background: string
			lightness: string
			chroma: string
			hue: string
			apca: string
			ratio: string
			body: string
			large: string
			ui: string
			pass: string
			fail: string
			preview: string
			note: string
		}
	}
	essays: {
		title: string
		subtitle: string
		hatnote: string
		trailsTitle: string
		clearTrail: string
		axisLabel: string
		tagLabel: string
		mocs: { id: EssayMocId; kicker: string; title: string; description: string }[]
		axes: Record<'all' | EssayAxis, string>
		kinds: Record<EssayKind, string>
		maturity: Record<EssayMaturity, string>
		tags: Record<EssayTag, string>
		columns: { date: string; title: string; axis: string; length: string }
		minRead: string
		related: string
		sidenoteTitle: string
		tocTitle: string
		conceptsTitle: string
		linkedSystemsTitle: string
		metaLabels: { published: string; length: string; topic: string; language: string }
		rss: string
		emptyFiltered: string
	}
	cv: {
		primaryHref: string
		variants: { label: string; hint: string; href: string }[]
	}
	footer: {
		colophon: string
		resumesLabel: string
		rights: string
	}
	palette: {
		placeholder: string
		noResults: string
		pages: string
		projects: string
		essays: string
		cvs: string
		actions: string
		switchLang: string
		switchTheme: string
		hint: string
	}
	error: {
		title: string
		body: string
		back: string
	}
}
