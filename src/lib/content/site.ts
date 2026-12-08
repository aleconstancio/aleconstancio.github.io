export type Lang = 'en' | 'pt'
export type RoleId = 'forge' | 'ai' | 'data' | 'lead'

export interface Metric {
	value: string
	label: string
}

export interface ExperienceEntry {
	id: string
	company: string
	role: string
	period: string
	location: string
	summary: string
	bullets: string[]
	tags: string[]
}

export interface ModuleStep {
	id: string
	name: string
	role: string
	enforces: string
}

export interface SiteCopy {
	meta: { title: string; description: string }
	nav: { home: string; work: string; modules: string; writing: string; dossier: string }
	actions: {
		readEssays: string
		seeWork: string
		openPalette: string
		copy: string
		copied: string
		close: string
		menu: string
		language: string
		roleLens: string
		back: string
		allEssays: string
		viewModule: string
		reset: string
	}
	roles: Record<RoleId, { label: string; short: string; thesis: string; bullets: string[] }>
	home: {
		eyebrow: string
		titleLead: string
		titleAccent: string
		titleTail: string
		lede: string
		stats: Metric[]
		tripartite: { eyebrow: string; title: string; lede: string }
		field: { eyebrow: string; title: string; lede: string; cta: string }
		essays: { eyebrow: string; title: string; lede: string; cta: string }
		dossier: { eyebrow: string; title: string; lede: string; cta: string }
	}
	work: {
		eyebrow: string
		title: string
		lede: string
		experienceTitle: string
		educationTitle: string
		education: {
			institution: string
			degree: string
			period: string
			mode: string
		}
		languagesLabel: string
		languages: string[]
		stackTitle: string
		stackLede: string
		stack: { label: string; items: string[] }[]
		experience: ExperienceEntry[]
		guardrail: string
	}
	modules: {
		eyebrow: string
		title: string
		lede: string
		magi: {
			label: string
			tagline: string
			description: string
			install: string
			cycle: string
			steps: ModuleStep[]
			note: string
		}
		probat: {
			label: string
			tagline: string
			description: string
			artifactLabel: string
			artifactPlaceholder: string
			stepHash: string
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
			currentHash: string
			signature: string
			explain: string
		}
		mycelium: {
			label: string
			tagline: string
			description: string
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
	writing: {
		eyebrow: string
		title: string
		lede: string
		graphTitle: string
		graphHint: string
		mobileHint: string
		zoomIn: string
		zoomOut: string
		fitView: string
		read: string
		minRead: string
		related: string
		rss: string
	}
	dossier: {
		eyebrow: string
		title: string
		lede: string
		cvTitle: string
		cvLede: string
		cvs: { label: string; description: string; href: string }[]
		servicesTitle: string
		servicesLede: string
		services: { title: string; body: string }[]
		contactTitle: string
		contactLede: string
		contactRules: string[]
	}
	footer: { note: string; built: string; source: string; rights: string }
	palette: {
		placeholder: string
		noResults: string
		pages: string
		essays: string
		actions: string
		switchLang: string
		lensPrefix: string
		hint: string
	}
	error: {
		title: string
		body: string
		back: string
	}
}

const sharedNavEn = { home: 'Home', work: 'Field', modules: 'Modules', writing: 'Writing', dossier: 'Dossier' }
const sharedNavPt = { home: 'Início', work: 'Campo', modules: 'Módulos', writing: 'Ensaios', dossier: 'Dossiê' }

export const roleOrder: Record<RoleId, string[]> = {
	forge: ['2026', 'easydental', 'manejebem-lead', 'manejebem-data'],
	ai: ['2026', 'manejebem-lead', 'easydental', 'manejebem-data'],
	data: ['easydental', 'manejebem-data', 'manejebem-lead', '2026'],
	lead: ['manejebem-lead', '2026', 'easydental', 'manejebem-data'],
}

export const site: Record<Lang, SiteCopy> = {
	en: {
		meta: {
			title: 'Alexandre Constancio — CONSTANCIO // FORGE',
			description:
				'Engineering studio of Alexandre Constancio: auditable AI agent systems, data and cloud architecture, and open-source tools for deterministic execution.',
		},
		nav: sharedNavEn,
		actions: {
			readEssays: 'Read the essays',
			seeWork: 'Inspect the field record',
			openPalette: 'Open command palette',
			copy: 'Copy',
			copied: 'Copied',
			close: 'Close',
			menu: 'Menu',
			language: 'Language',
			roleLens: 'Role lens',
			back: 'Back to writing',
			allEssays: 'All essays',
			viewModule: 'Open module',
			reset: 'Reset',
		},
		roles: {
			forge: {
				label: 'Forge',
				short: 'Full spectrum',
				thesis: 'The whole stack, from evidence to interface.',
				bullets: [
					'Data, cloud and AI in one accountable system.',
					'Architecture that can be inspected, not just demoed.',
					'Editorial interfaces for technical work.',
				],
			},
			ai: {
				label: 'AI Solutions & FDE',
				short: 'Agent systems',
				thesis: 'Forward-deployed systems that survive contact with production.',
				bullets: [
					'Deterministic pipelines around non-deterministic models.',
					'MCP, tool boundaries and human approval at the commit edge.',
					'Evidence, privacy and audit trails designed in from day one.',
				],
			},
			data: {
				label: 'Data & Cloud',
				short: 'Data engineering',
				thesis: 'Relational truth under pressure: migration, modeling, governance.',
				bullets: [
					'100+ legacy SQL Server ERP databases migrated with financial integrity.',
					'BigQuery, Airflow, GCP and Power BI pipelines for field operations.',
					'PostgreSQL 17 with FORCE RLS, immutable audit triggers and encrypted PII.',
				],
			},
			lead: {
				label: 'Tech Lead',
				short: 'Delivery',
				thesis: 'Technical direction that ends in a working cutover, not a slide deck.',
				bullets: [
					'Scrum Master for a 4–8 developer product team.',
					'Discovery with stakeholders and validation with final users.',
					'International demos in English; TOP ONE innovation award.',
				],
			},
		},
		home: {
			eyebrow: 'Engineering studio · São Carlos, Brazil · UTC-3',
			titleLead: 'Software that earns',
			titleAccent: 'trust',
			titleTail: 'under load.',
			lede:
				'I build auditable AI agent systems, data platforms and interfaces where the commit boundary is explicit. Four years of production work, two open-source tools published under MIT, and a bias for evidence over theater.',
			stats: [
				{ value: '4+', label: 'years in production data & software' },
				{ value: '100+', label: 'ERP databases migrated with integrity' },
				{ value: '4–8', label: 'developers led as Scrum Master' },
				{ value: '2', label: 'MIT open-source systems published' },
			],
			tripartite: {
				eyebrow: 'Tripartite core',
				title: 'Three modules. One contract.',
				lede:
					'MAGI governs how the agent reasons. Probat governs when it is allowed to act. Mycelium governs what the operator sees. The forge is the seam where those three become one system.',
			},
			field: {
				eyebrow: 'Field proven',
				title: 'Architecture validated where rollback is expensive.',
				lede:
					'Legacy ERP migrations, cloud data pipelines, multi-tenant PostgreSQL and human-in-the-loop agent workflows. No fictional clients, no borrowed case studies.',
				cta: 'Read the full record',
			},
			essays: {
				eyebrow: 'Curated essays',
				title: 'Notes from the commit boundary.',
				lede:
					'Long-form arguments on interfaces as contracts, attention budgets for agents, and deterministic trust in regulated systems.',
				cta: 'Open the writing',
			},
			dossier: {
				eyebrow: 'Dossier',
				title: 'The working document.',
				lede:
					'One-page CVs in English and Portuguese, the consulting catalog, and the constraints I will not trade away.',
				cta: 'Open the dossier',
			},
		},
		work: {
			eyebrow: 'Field record',
			title: 'What the systems actually had to survive.',
			lede:
				'Privacy-safe descriptions of production work. Commercial product names stay private; the architecture, constraints and results do not.',
			experienceTitle: 'Experience',
			educationTitle: 'Education & languages',
			education: {
				institution: 'UNIVESP',
				degree: 'B.Sc. in Computer Engineering',
				period: 'Aug 2025 — Dec 2030',
				mode: 'In progress · Remote',
			},
			languagesLabel: 'Languages',
			languages: [
				'Portuguese · Native',
				'English · Fluent (EFSET Certified; international technical presentations)',
			],
			stackTitle: 'Stack, ordered by what I defend live',
			stackLede:
				'No framework badges. The tools below are the ones I can reason about, debug and operate under pressure.',
			stack: [
				{
					label: 'Data, SQL & ETL',
					items: ['PostgreSQL', 'SQL Server / T-SQL', 'BigQuery', 'Apache Airflow', 'Python (Pandas, Streamlit)', 'Power BI / DAX'],
				},
				{
					label: 'AI architecture',
					items: ['LLM workflows', 'Context engineering', 'MCP', 'RAG', 'HITL gates', 'Deterministic evaluation'],
				},
				{
					label: 'Cloud & delivery',
					items: ['GCP (Cloud Run, Build)', 'Docker', 'GitHub Actions', 'TypeScript / SvelteKit', 'Go', 'Nix / Forgejo'],
				},
				{
					label: 'Product & leadership',
					items: ['Scrum / backlog', 'Technical discovery', 'Migration cutover', 'Executive demos (PT/EN)'],
				},
			],
			experience: [
				{
					id: '2026',
					company: 'Independent consulting',
					role: 'Data & AI Solutions Engineer',
					period: 'Jan 2026 — present',
					location: 'Remote · São Carlos',
					summary:
						'Architecture of private multi-tenant SaaS platforms plus two published open-source systems for agent governance.',
					bullets: [
						'PostgreSQL 17 multi-tenant isolation with FORCE ROW LEVEL SECURITY, append-only audit triggers and encrypted PII.',
						'Human-in-the-loop agent workflows on Google Cloud Run with Docker, REST/WhatsApp Cloud API integrations and CI/CD.',
						'MAGI and Probat published under MIT: cognitive workflow skills and an accountable decision substrate.',
					],
					tags: ['PostgreSQL 17', 'RLS', 'Cloud Run', 'MCP', 'HITL', 'Go', 'SvelteKit'],
				},
				{
					id: 'easydental',
					company: 'EasyDental',
					role: 'Data Migration & SQL Engineer',
					period: 'Feb 2025 — Dec 2025',
					location: 'São Carlos, SP',
					summary:
						'End-to-end migration of legacy ERP databases from on-premises SQL Server to cloud environments.',
					bullets: [
						'100+ databases migrated with 100% referential and financial integrity across decades of clinical and tax records.',
						'Custom T-SQL ETL, cleansing and reconciliation pipelines normalized heterogeneous schemas for live dashboards.',
						'Led the technical cutover and post-migration validation with hundreds of final users.',
					],
					tags: ['SQL Server', 'T-SQL', 'ETL', 'Data cleansing', 'Cutover'],
				},
				{
					id: 'manejebem-lead',
					company: 'ManejeBem',
					role: 'Technical Project Lead & Data Engineer',
					period: 'Feb 2023 — May 2024',
					location: 'Remote · Florianópolis',
					summary:
						'Airflow/BigQuery pipelines for socio-environmental indicators and technical leadership of a product squad.',
					bullets: [
						'Shipped orchestrated Airflow pipelines on GCP feeding Python/Pandas and Streamlit dashboards.',
						'Served as Scrum Master for 4–8 developers across SaaS web and mobile products.',
						'Received the TOP ONE innovation award; presented technical work in English at national and international forums.',
					],
					tags: ['GCP', 'Airflow', 'BigQuery', 'Scrum', 'Leadership'],
				},
				{
					id: 'manejebem-data',
					company: 'ManejeBem',
					role: 'Data Analyst → Technology Assistant',
					period: 'Aug 2021 — Feb 2023',
					location: 'Remote · Florianópolis',
					summary:
						'Analytical pipelines in BigQuery and Power BI for field indicators and geographic bases.',
					bullets: [
						'Modeled SQL pipelines in Google BigQuery and relational models for operational analytics.',
						'Built Power BI / PowerQuery panels that reduced latency in field indicator processing.',
						'Defined validation and quality protocols for field data collection, reducing ingestion failures.',
					],
					tags: ['BigQuery', 'Power BI', 'SQL', 'Data quality'],
				},
			],
			guardrail:
				'Commercial product names from 2026 remain private. Every claim above is either public (MAGI, Probat) or anonymized architecture that can be defended in an interview.',
		},
		modules: {
			eyebrow: 'Interactive modules',
			title: 'The stack is the argument.',
			lede:
				'Three working probes, not screenshots. Cycle the skill suite, break a human approval, and measure a palette with APCA — all in the browser.',
			magi: {
				label: 'MAGI',
				tagline: 'Cognitive workflow suite · MIT',
				description:
					'MAGI separates expansive synthesis from execution rigor. Five skills, each with a strict attention budget, composed as a cycle rather than a checklist.',
				install: 'npx skills add aleconstancio/magi',
				cycle: 'Cycle',
				steps: [
					{
						id: 'magi',
						name: 'magi',
						role: 'Synthesis & framing',
						enforces: 'Zoom out across the field, elevate the prompt, ground it in material reality, execute without invented schedules.',
					},
					{
						id: 'tdd',
						name: 'tdd',
						role: 'Construction',
						enforces: 'Public seams first, deletion-tested depth, two real adapters before abstracting, zero test theater.',
					},
					{
						id: 'verify',
						name: 'verify',
						role: 'Proof & debug',
						enforces: 'Inspect live runtime before editing, tight red repros, a three-strike structural cap, fresh post-edit gates.',
					},
					{
						id: 'audit',
						name: 'audit',
						role: 'Adversarial review',
						enforces: 'Cold diff audit: spec completeness, concrete failure scenarios, security, irreversibility and deletable complexity.',
					},
					{
						id: 'docs',
						name: 'docs',
						role: 'Memory & handoff',
						enforces: 'Minimal non-inferable docs and zero-summary handoffs built from raw cursors and a negative ledger.',
					},
				],
				note: 'Every SKILL.md stays under 40 lines. The CI enforces the attention budget instead of trusting good intentions.',
			},
			probat: {
				label: 'Probat',
				tagline: 'Accountable decision substrate · MIT',
				description:
					'A human approval is only useful if it cannot be replayed against a different artifact. This sandbox binds an approval to a JCS challenge hash, then lets you tamper with the evidence and watch the commit fail closed.',
				artifactLabel: 'Deliverable text',
				artifactPlaceholder: 'Paste the artifact the agent wants to commit…',
				stepHash: 'Bind challenge',
				stepApprove: 'Approve',
				stepTamper: 'Tamper artifact',
				stepRevoke: 'Revoke evidence',
				stepBundle: 'Sign & verify bundle',
				stepForge: 'Forge signature',
				download: 'Download bundle',
				statusApproved: 'Approval bound to the current challenge.',
				statusStale: 'ErrStaleApproval — the bound challenge no longer matches the artifact.',
				statusUnsigned: 'Unsigned bundle — verification fails closed.',
				statusForged: 'Signature does not verify against the trust anchor.',
				statusVerified: 'Ed25519 signature verified against the exported public key.',
				statusTampered: 'Hash drift detected before commit.',
				challengeHash: 'ChallengeHash',
				boundHash: 'Bound at approval',
				currentHash: 'Current hash',
				signature: 'Signature',
				explain:
					'ChallengeHash = SHA-256(JCS(artifact hash + canonical args + evidence hashes + claim IDs + policy digest)). Revoking evidence or editing the artifact changes the challenge, so the old approval cannot authorize the new commit.',
			},
			mycelium: {
				label: 'Mycelium',
				tagline: 'OKLCH token system · private beta',
				description:
					'Palette decisions are engineering decisions. Move the foreground in OKLCH space and read the APCA contrast live; the same kernel gates the design tokens.',
				foreground: 'Foreground',
				background: 'Background',
				lightness: 'Lightness',
				chroma: 'Chroma',
				hue: 'Hue',
				apca: 'APCA Lc',
				ratio: 'WCAG ratio',
				body: 'Body text',
				large: 'Large text',
				ui: 'UI boundary',
				pass: 'pass',
				fail: 'fail',
				preview: 'Preview',
				note: 'APCA is computed from linear-light sRGB luminance after OKLCH → sRGB gamut clamping. The theme shown is laranja.',
			},
		},
		writing: {
			eyebrow: 'Curated essays',
			title: 'Arguments with consequences.',
			lede:
				'Essays distilled from daily practice: interface contracts, attention budgets for agents, and the geometry of trust in regulated systems.',
			graphTitle: 'Latticework',
			graphHint: 'Scroll to zoom at the pointer, drag to pan, double-click to fit.',
			mobileHint: 'Linear reading path — the graph collapses to connected cards on small screens.',
			zoomIn: 'Zoom in',
			zoomOut: 'Zoom out',
			fitView: 'Fit to view',
			read: 'Read essay',
			minRead: 'min read',
			related: 'Connected essays',
			rss: 'RSS feed',
		},
		dossier: {
			eyebrow: 'Dossier',
			title: 'Hire the architecture, not the vocabulary.',
			lede:
				'One page per positioning, in both languages. The catalog and the constraints are below; the contact is direct.',
			cvTitle: 'One-page CVs',
			cvLede: 'ATS-clean, no fictional employers, no private product names.',
			cvs: [
				{ label: 'AI Solutions Engineer · EN', description: 'Agent workflows, MCP/HITL, data and cloud.', href: '/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf' },
				{ label: 'AI Solutions Engineer · PT', description: 'Fluxos de agentes, MCP/HITL, dados e nuvem.', href: '/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf' },
				{ label: 'Data & Analytics Engineer · EN', description: 'SQL, migrations, BigQuery, Airflow, GCP.', href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf' },
				{ label: 'Data & Analytics Engineer · PT', description: 'SQL, migrações, BigQuery, Airflow, GCP.', href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf' },
			],
			servicesTitle: 'Consulting catalog',
			servicesLede: 'Short discovery sprints, scoped delivery, or monthly retainers under PJ.',
			services: [
				{
					title: 'Architecture & technical diagnosis',
					body: 'Codebase audit, performance, multi-tenancy/PostgreSQL RLS, CI/CD and security. A short sprint with a written verdict.',
				},
				{
					title: 'Full-stack / backend delivery',
					body: 'Go, TypeScript and Svelte 5 under fixed scope or monthly allocation. Interfaces and data models included.',
				},
				{
					title: 'Deterministic AI systems',
					body: 'Auditable agent pipelines, SSE/streaming, orchestration and guardrails without a black box.',
				},
				{
					title: 'Reproducible infrastructure',
					body: 'NixOS, Forgejo, self-hosting, flakes, private CI, hardening and cloud cost reduction.',
				},
			],
			contactTitle: 'Direct line',
			contactLede: 'Remote from São Carlos, Brazil (UTC-3). Portuguese native, English fluent.',
			contactRules: [
				'PJ contracting with NFS-e; fixed scope or monthly package.',
				'Commercial product names from private work stay private.',
				'Architecture and results are always defensible in a live interview.',
			],
		},
		footer: {
			note: 'Static editorial engineering studio. Built for inspection.',
			built: 'São Carlos · UTC-3',
			source: 'Open-source: MAGI · Probat',
			rights: '© 2026 Alexandre Constancio',
		},
		palette: {
			placeholder: 'Jump to a page, module, essay or action…',
			noResults: 'No match. Try “Probat”, “APCA” or “essays”.',
			pages: 'Pages',
			essays: 'Essays',
			actions: 'Controls',
			switchLang: 'Switch language to Português (PT)',
			lensPrefix: 'Role lens',
			hint: '↑↓ to move · ↵ to open · esc to close',
		},
		error: {
			title: 'This path is not forged.',
			body: 'does not exist in this workshop.',
			back: 'Return to the forge',
		},
	},
	pt: {
		meta: {
			title: 'Alexandre Constancio — CONSTANCIO // OFICINA',
			description:
				'Oficina de engenharia de Alexandre Constancio: sistemas de agentes de IA auditáveis, arquitetura de dados e nuvem, e ferramentas open-source para execução determinística.',
		},
		nav: sharedNavPt,
		actions: {
			readEssays: 'Ler os ensaios',
			seeWork: 'Ver o registro de campo',
			openPalette: 'Abrir paleta de comandos',
			copy: 'Copiar',
			copied: 'Copiado',
			close: 'Fechar',
			menu: 'Menu',
			language: 'Idioma',
			roleLens: 'Lente de papel',
			back: 'Voltar aos ensaios',
			allEssays: 'Todos os ensaios',
			viewModule: 'Abrir módulo',
			reset: 'Redefinir',
		},
		roles: {
			forge: {
				label: 'Oficina',
				short: 'Espectro completo',
				thesis: 'A pilha inteira, da evidência à interface.',
				bullets: [
					'Dados, nuvem e IA num único sistema responsável.',
					'Arquitetura que pode ser inspecionada, não só demonstrada.',
					'Interfaces editoriais para trabalho técnico.',
				],
			},
			ai: {
				label: 'IA & FDE',
				short: 'Sistemas de agentes',
				thesis: 'Sistemas embarcados no cliente que sobrevivem à produção.',
				bullets: [
					'Pipelines determinísticos em volta de modelos não determinísticos.',
					'MCP, fronteiras de ferramentas e aprovação humana na borda do commit.',
					'Evidência, privacidade e trilhas de auditoria desde o primeiro dia.',
				],
			},
			data: {
				label: 'Dados & Nuvem',
				short: 'Engenharia de dados',
				thesis: 'Verdade relacional sob pressão: migração, modelagem e governança.',
				bullets: [
					'100+ bases de ERPs SQL Server migradas com integridade financeira.',
					'Pipelines BigQuery, Airflow, GCP e Power BI para operação de campo.',
					'PostgreSQL 17 com FORCE RLS, triggers imutáveis e PII cifrada.',
				],
			},
			lead: {
				label: 'Liderança Técnica',
				short: 'Entrega',
				thesis: 'Direção técnica que termina em cutover funcionando, não em slide.',
				bullets: [
					'Scrum Master de um time de produto com 4–8 devs.',
					'Descoberta com stakeholders e validação com usuários finais.',
					'Apresentações internacionais em inglês; prêmio TOP ONE.',
				],
			},
		},
		home: {
			eyebrow: 'Oficina de engenharia · São Carlos, Brasil · UTC-3',
			titleLead: 'Software que conquista',
			titleAccent: 'confiança',
			titleTail: 'sob carga.',
			lede:
				'Construo sistemas de agentes de IA auditáveis, plataformas de dados e interfaces onde a borda do commit é explícita. Quatro anos de produção, duas ferramentas open-source publicadas sob MIT e preferência por evidência, não teatro.',
			stats: [
				{ value: '4+', label: 'anos em dados e software de produção' },
				{ value: '100+', label: 'bases de ERP migradas com integridade' },
				{ value: '4–8', label: 'devs liderados como Scrum Master' },
				{ value: '2', label: 'sistemas open-source MIT publicados' },
			],
			tripartite: {
				eyebrow: 'Núcleo tripartite',
				title: 'Três módulos. Um contrato.',
				lede:
					'A MAGI governa como o agente raciocina. O Probat governa quando ele pode agir. O Mycelium governa o que o operador vê. A oficina é a costura onde os três viram um sistema.',
			},
			field: {
				eyebrow: 'Campo comprovado',
				title: 'Arquitetura validada onde rollback é caro.',
				lede:
					'Migração de ERPs legados, pipelines de dados em nuvem, PostgreSQL multi-tenant e fluxos de agentes com revisão humana. Zero clientes fictícios, zero estudo de caso emprestado.',
				cta: 'Ler o registro completo',
			},
			essays: {
				eyebrow: 'Ensaios curados',
				title: 'Notas da borda do commit.',
				lede:
					'Argumentos longos sobre interface como contrato, orçamento de atenção para agentes e confiança determinística em sistemas regulados.',
				cta: 'Abrir os ensaios',
			},
			dossier: {
				eyebrow: 'Dossiê',
				title: 'O documento de trabalho.',
				lede:
					'CVs de uma página em inglês e português, o catálogo de consultoria e as restrições que não negocio.',
				cta: 'Abrir o dossiê',
			},
		},
		work: {
			eyebrow: 'Registro de campo',
			title: 'O que os sistemas realmente tiveram de suportar.',
			lede:
				'Descrições seguras de trabalho em produção. Nomes de produtos comerciais continuam privados; a arquitetura, as restrições e os resultados não.',
			experienceTitle: 'Experiência',
			educationTitle: 'Formação & idiomas',
			education: {
				institution: 'UNIVESP',
				degree: 'Bacharelado em Engenharia da Computação',
				period: 'Ago 2025 — Dez 2030',
				mode: 'Em andamento · Remoto',
			},
			languagesLabel: 'Idiomas',
			languages: [
				'Português · Nativo',
				'Inglês · Fluente (EFSET Certified; apresentações técnicas internacionais)',
			],
			stackTitle: 'Stack, ordenada pelo que defendo ao vivo',
			stackLede:
				'Sem selo de framework. As ferramentas abaixo são as que consigo raciocinar, depurar e operar sob pressão.',
			stack: [
				{
					label: 'Dados, SQL & ETL',
					items: ['PostgreSQL', 'SQL Server / T-SQL', 'BigQuery', 'Apache Airflow', 'Python (Pandas, Streamlit)', 'Power BI / DAX'],
				},
				{
					label: 'Arquitetura de IA',
					items: ['Fluxos LLM', 'Engenharia de contexto', 'MCP', 'RAG', 'Gates HITL', 'Avaliação determinística'],
				},
				{
					label: 'Nuvem & entrega',
					items: ['GCP (Cloud Run, Build)', 'Docker', 'GitHub Actions', 'TypeScript / SvelteKit', 'Go', 'Nix / Forgejo'],
				},
				{
					label: 'Produto & liderança',
					items: ['Scrum / backlog', 'Descoberta técnica', 'Cutover de migração', 'Apresentações executivas (PT/EN)'],
				},
			],
			experience: [
				{
					id: '2026',
					company: 'Consultoria independente',
					role: 'Engenheiro de Dados & Soluções de IA',
					period: 'Jan 2026 — atual',
					location: 'Remoto · São Carlos',
					summary:
						'Arquitetura de plataformas SaaS privadas multi-tenant e dois sistemas open-source publicados para governança de agentes.',
					bullets: [
						'Isolamento multi-tenant em PostgreSQL 17 com FORCE ROW LEVEL SECURITY, triggers de auditoria append-only e PII cifrada.',
						'Fluxos de agentes com revisão humana no Google Cloud Run, com Docker, integrações REST/WhatsApp Cloud API e CI/CD.',
						'MAGI e Probat publicados sob MIT: skills de fluxo cognitivo e um substrato de decisão responsável.',
					],
					tags: ['PostgreSQL 17', 'RLS', 'Cloud Run', 'MCP', 'HITL', 'Go', 'SvelteKit'],
				},
				{
					id: 'easydental',
					company: 'EasyDental',
					role: 'Engenheiro de Migração de Dados & SQL',
					period: 'Fev 2025 — Dez 2025',
					location: 'São Carlos, SP',
					summary:
						'Migração ponta a ponta de bases de ERPs legados de SQL Server on-premises para ambientes em nuvem.',
					bullets: [
						'100+ bases migradas com 100% de integridade referencial e financeira em décadas de registros clínicos e fiscais.',
						'Pipelines customizados de ETL, saneamento e reconciliação em T-SQL padronizaram bases heterogêneas para dashboards ao vivo.',
						'Liderança técnica do cutover e da validação pós-migração junto a centenas de usuários finais.',
					],
					tags: ['SQL Server', 'T-SQL', 'ETL', 'Data cleansing', 'Cutover'],
				},
				{
					id: 'manejebem-lead',
					company: 'ManejeBem',
					role: 'Líder Técnico de Projetos & Engenheiro de Dados',
					period: 'Fev 2023 — Mai 2024',
					location: 'Remoto · Florianópolis',
					summary:
						'Pipelines Airflow/BigQuery para indicadores socioambientais e liderança técnica de um squad de produto.',
					bullets: [
						'Pipelines Airflow orquestrados na GCP alimentando dashboards em Python/Pandas e Streamlit.',
						'Scrum Master de 4–8 desenvolvedores em produtos SaaS web e mobile.',
						'Prêmio TOP ONE de inovação; apresentações técnicas em inglês em fóruns nacionais e internacionais.',
					],
					tags: ['GCP', 'Airflow', 'BigQuery', 'Scrum', 'Liderança'],
				},
				{
					id: 'manejebem-data',
					company: 'ManejeBem',
					role: 'Analista de Dados → Assistente de Tecnologia',
					period: 'Ago 2021 — Fev 2023',
					location: 'Remoto · Florianópolis',
					summary:
						'Pipelines analíticos em BigQuery e Power BI para indicadores de campo e bases geográficas.',
					bullets: [
						'Modelagem de pipelines SQL no Google BigQuery e modelos relacionais para analytics operacional.',
						'Painéis Power BI / PowerQuery que reduziram a latência no processamento de indicadores de campo.',
						'Protocolos de validação e qualidade na coleta de dados, reduzindo falhas de ingestão.',
					],
					tags: ['BigQuery', 'Power BI', 'SQL', 'Qualidade de dados'],
				},
			],
			guardrail:
				'Nomes de produtos comerciais de 2026 permanecem privados. Toda afirmação acima é pública (MAGI, Probat) ou arquitetura anonimizada defensável em entrevista.',
		},
		modules: {
			eyebrow: 'Módulos interativos',
			title: 'A stack é o argumento.',
			lede:
				'Três sondas funcionando, não capturas de tela. Percorra a suíte de skills, quebre uma aprovação humana e meça uma paleta com APCA — tudo no navegador.',
			magi: {
				label: 'MAGI',
				tagline: 'Suíte de fluxo cognitivo · MIT',
				description:
					'A MAGI separa síntese expansiva de rigor de execução. Cinco skills, cada uma com orçamento de atenção estrito, compostas como ciclo — não como checklist.',
				install: 'npx skills add aleconstancio/magi',
				cycle: 'Ciclo',
				steps: [
					{
						id: 'magi',
						name: 'magi',
						role: 'Síntese & enquadramento',
						enforces: 'Abrir o campo, elevar o pedido, ancorar na realidade material e executar sem cronogramas inventados.',
					},
					{
						id: 'tdd',
						name: 'tdd',
						role: 'Construção',
						enforces: 'Costuras públicas primeiro, profundidade testada por deleção, dois adaptadores reais antes de abstrair, zero teatro de teste.',
					},
					{
						id: 'verify',
						name: 'verify',
						role: 'Prova & depuração',
						enforces: 'Inspecionar o runtime antes de editar, repro vermelho curto, teto de três tentativas estruturais e gate fresco pós-edição.',
					},
					{
						id: 'audit',
						name: 'audit',
						role: 'Revisão adversarial',
						enforces: 'Diff auditado a frio: completude da spec, cenários concretos de falha, segurança, irreversibilidade e complexidade deletável.',
					},
					{
						id: 'docs',
						name: 'docs',
						role: 'Memória & handoff',
						enforces: 'Docs mínimos não inferíveis e handoffs sem resumo, feitos de cursores crus e um ledger negativo.',
					},
				],
				note: 'Todo SKILL.md fica abaixo de 40 linhas. O CI impõe o orçamento de atenção em vez de confiar em boas intenções.',
			},
			probat: {
				label: 'Probat',
				tagline: 'Substrato de decisão responsável · MIT',
				description:
					'Uma aprovação humana só serve se não puder ser reaplicada a outro artefato. Esta sandbox amarra a aprovação a um ChallengeHash JCS e deixa você adulterar a evidência para ver o commit falhar fechado.',
				artifactLabel: 'Texto do entregável',
				artifactPlaceholder: 'Cole o artefato que o agente quer commitar…',
				stepHash: 'Amarrar desafio',
				stepApprove: 'Aprovar',
				stepTamper: 'Adulterar artefato',
				stepRevoke: 'Revogar evidência',
				stepBundle: 'Assinar & verificar bundle',
				stepForge: 'Forjar assinatura',
				download: 'Baixar bundle',
				statusApproved: 'Aprovação amarrada ao desafio atual.',
				statusStale: 'ErrStaleApproval — o desafio amarrado não corresponde mais ao artefato.',
				statusUnsigned: 'Bundle sem assinatura — verificação falha fechada.',
				statusForged: 'Assinatura não verifica contra a âncora de confiança.',
				statusVerified: 'Assinatura Ed25519 verificada contra a chave pública exportada.',
				statusTampered: 'Deriva de hash detectada antes do commit.',
				challengeHash: 'ChallengeHash',
				boundHash: 'Amarrado na aprovação',
				currentHash: 'Hash atual',
				signature: 'Assinatura',
				explain:
					'ChallengeHash = SHA-256(JCS(hash do artefato + args canônicos + hashes de evidência + IDs de claims + digest de política)). Revogar evidência ou editar o artefato muda o desafio, então a aprovação antiga não autoriza o novo commit.',
			},
			mycelium: {
				label: 'Mycelium',
				tagline: 'Sistema de tokens OKLCH · beta privado',
				description:
					'Decisão de paleta é decisão de engenharia. Mova o foreground no espaço OKLCH e leia o contraste APCA ao vivo; o mesmo kernel valida os tokens de design.',
				foreground: 'Foreground',
				background: 'Background',
				lightness: 'Luminosidade',
				chroma: 'Croma',
				hue: 'Matiz',
				apca: 'APCA Lc',
				ratio: 'Razão WCAG',
				body: 'Texto corrido',
				large: 'Texto grande',
				ui: 'Borda de UI',
				pass: 'passa',
				fail: 'falha',
				preview: 'Prévia',
				note: 'APCA é calculado a partir da luminância linear sRGB depois do clamp de gamut OKLCH → sRGB. O tema exibido é laranja.',
			},
		},
		writing: {
			eyebrow: 'Ensaios curados',
			title: 'Argumentos com consequência.',
			lede:
				'Ensaios destilados da prática diária: interface como contrato, orçamento de atenção para agentes e a geometria da confiança em sistemas regulados.',
			graphTitle: 'Malha de conexões',
			graphHint: 'Role para ampliar no ponteiro, arraste para deslocar, clique duplo para ajustar.',
			mobileHint: 'Leitura linear — o grafo colapsa em cartões conectados em telas pequenas.',
			zoomIn: 'Ampliar',
			zoomOut: 'Reduzir',
			fitView: 'Ajustar à vista',
			read: 'Ler ensaio',
			minRead: 'min de leitura',
			related: 'Ensaios conectados',
			rss: 'Feed RSS',
		},
		dossier: {
			eyebrow: 'Dossiê',
			title: 'Contrate a arquitetura, não o vocabulário.',
			lede:
				'Uma página por posicionamento, nos dois idiomas. O catálogo e as restrições estão abaixo; o contato é direto.',
			cvTitle: 'CVs de uma página',
			cvLede: 'ATS-clean, sem empregador fictício, sem nome de produto privado.',
			cvs: [
				{ label: 'AI Solutions Engineer · EN', description: 'Fluxos de agentes, MCP/HITL, dados e nuvem.', href: '/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf' },
				{ label: 'AI Solutions Engineer · PT', description: 'Fluxos de agentes, MCP/HITL, dados e nuvem.', href: '/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf' },
				{ label: 'Data & Analytics Engineer · EN', description: 'SQL, migrações, BigQuery, Airflow, GCP.', href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf' },
				{ label: 'Data & Analytics Engineer · PT', description: 'SQL, migrações, BigQuery, Airflow, GCP.', href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf' },
			],
			servicesTitle: 'Catálogo de consultoria',
			servicesLede: 'Sprints curtos de descoberta, entrega por escopo fechado ou retainer mensal sob PJ.',
			services: [
				{
					title: 'Arquitetura & diagnóstico técnico',
					body: 'Auditoria de codebase, performance, multi-tenancy/RLS no PostgreSQL, CI/CD e segurança. Sprint curto com veredito escrito.',
				},
				{
					title: 'Entrega full-stack / backend',
					body: 'Go, TypeScript e Svelte 5 sob escopo fechado ou alocação mensal. Interfaces e modelos de dados incluídos.',
				},
				{
					title: 'Sistemas de IA determinística',
					body: 'Pipelines de agentes auditáveis, SSE/streaming, orquestração e guardrails sem caixa-preta.',
				},
				{
					title: 'Infraestrutura reprodutível',
					body: 'NixOS, Forgejo, self-hosting, flakes, CI privado, hardening e redução de custo de nuvem.',
				},
			],
			contactTitle: 'Linha direta',
			contactLede: 'Remoto de São Carlos, Brasil (UTC-3). Português nativo, inglês fluente.',
			contactRules: [
				'Contratação PJ com NFS-e; escopo fechado ou pacote mensal.',
				'Nomes de produtos comerciais do trabalho privado seguem privados.',
				'Arquitetura e resultados são sempre defensáveis em entrevista ao vivo.',
			],
		},
		footer: {
			note: 'Oficina editorial estática de engenharia. Construída para inspeção.',
			built: 'São Carlos · UTC-3',
			source: 'Open-source: MAGI · Probat',
			rights: '© 2026 Alexandre Constancio',
		},
		palette: {
			placeholder: 'Ir para uma página, módulo, ensaio ou ação…',
			noResults: 'Sem correspondência. Tente “Probat”, “APCA” ou “ensaios”.',
			pages: 'Páginas',
			essays: 'Ensaios',
			actions: 'Controles',
			switchLang: 'Mudar idioma para English (EN)',
			lensPrefix: 'Lente de papel',
			hint: '↑↓ para mover · ↵ para abrir · esc para fechar',
		},
		error: {
			title: 'Este caminho não foi forjado.',
			body: 'não existe nesta oficina.',
			back: 'Voltar à oficina',
		},
	},
}
