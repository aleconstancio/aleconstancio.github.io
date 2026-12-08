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
		downloadCv: string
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
	roles: Record<RoleId, { label: string; short: string; thesis: string }>
	home: {
		location: string
		name: string
		headline: string
		lede: string
		stats: Metric[]
		toolsTitle: string
		toolsLede: string
		toolsCta: string
		experienceTitle: string
		experienceLede: string
		experienceCta: string
		essaysTitle: string
		essaysLede: string
		essaysCta: string
		contactTitle: string
		contactLede: string
		contactCta: string
	}
	work: {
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
	}
	modules: {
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
		title: string
		lede: string
		graphTitle: string
		graphHint: string
		zoomIn: string
		zoomOut: string
		fitView: string
		read: string
		minRead: string
		related: string
		rss: string
	}
	dossier: {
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
		availability: string[]
	}
	footer: { location: string; rights: string }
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

export const roleOrder: Record<RoleId, string[]> = {
	forge: ['2026', 'easydental', 'manejebem-lead', 'manejebem-data'],
	ai: ['2026', 'manejebem-lead', 'easydental', 'manejebem-data'],
	data: ['easydental', 'manejebem-data', 'manejebem-lead', '2026'],
	lead: ['manejebem-lead', '2026', 'easydental', 'manejebem-data'],
}

export const site: Record<Lang, SiteCopy> = {
	en: {
		meta: {
			title: 'Alexandre Constancio — Data, SQL & AI Solutions Engineer',
			description:
				'Portfolio, experience, open-source tools, and essays of Alexandre Constancio — Data & Analytics Engineering, SQL migrations, and auditable AI workflows.',
		},
		nav: {
			home: 'Overview',
			work: 'Experience',
			modules: 'Tools',
			writing: 'Writing',
			dossier: 'CV & Contact',
		},
		actions: {
			readEssays: 'Read writing',
			seeWork: 'View experience',
			downloadCv: 'Download CV',
			openPalette: 'Search',
			copy: 'Copy',
			copied: 'Copied',
			close: 'Close',
			menu: 'Menu',
			language: 'Language',
			roleLens: 'Role lens',
			back: 'Back to writing',
			allEssays: 'All essays',
			viewModule: 'Open demo',
			reset: 'Reset',
		},
		roles: {
			forge: {
				label: 'All',
				short: 'Full profile',
				thesis: 'Production data pipelines, SQL migrations, cloud platforms, and auditable AI workflows.',
			},
			ai: {
				label: 'AI Solutions',
				short: 'Agents & MCP',
				thesis: 'Deterministic pipelines around LLMs, MCP tool boundaries, and human approval at commit time.',
			},
			data: {
				label: 'Data & SQL',
				short: 'ETL & Governance',
				thesis: '100+ SQL Server ERP migrations, BigQuery/Airflow pipelines on GCP, and PostgreSQL 17 RLS.',
			},
			lead: {
				label: 'Tech Lead',
				short: 'Delivery & Scrum',
				thesis: 'Scrum Master for a 4–8 developer squad, end-user cutovers, and English executive demos (TOP ONE award).',
			},
		},
		home: {
			location: 'São Carlos, SP · Remote (UTC-3) · PT / EN',
			name: 'Alexandre Constancio',
			headline: 'Data engineering, SQL migrations, and auditable AI systems.',
			lede:
				'Four years shipping BigQuery and Airflow pipelines, migrating 100+ legacy SQL Server ERP databases to the cloud, and building PostgreSQL 17 and human-in-the-loop agent workflows.',
			stats: [
				{ value: '4+ years', label: 'Production data pipelines & software engineering' },
				{ value: '100+ DBs', label: 'SQL Server ERP migrations with full integrity' },
				{ value: '4–8 devs', label: 'Product team led as Scrum Master (TOP ONE)' },
				{ value: 'UNIVESP', label: 'B.Sc. Computer Engineering (2025–2030)' },
			],
			toolsTitle: 'Open-source tools & live demos',
			toolsLede: 'Working implementations of agent workflow skills, cryptographic approval binding, and perceptual color contrast.',
			toolsCta: 'Open tools',
			experienceTitle: 'Experience',
			experienceLede: 'Production systems across ERP migration, cloud analytics, and multi-tenant SaaS.',
			experienceCta: 'Full history & stack',
			essaysTitle: 'Writing',
			essaysLede: 'Technical notes on interface contracts, agent attention budgets, and deterministic approval.',
			essaysCta: 'All essays',
			contactTitle: 'Available for full-time remote roles and scoped consulting',
			contactLede:
				'Looking for Data / Analytics Engineering or AI Solutions / Forward Deployed Engineering roles (Brazil or international remote UTC-3), plus select PJ engagements.',
			contactCta: 'CVs & direct contact',
		},
		work: {
			title: 'Experience & Stack',
			lede: 'Production track record across SQL migrations, GCP data engineering, technical leadership, and AI solutions.',
			experienceTitle: 'Work history',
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
			stackTitle: 'Technical stack',
			stackLede: 'Core tools used in production and live architectural design.',
			stack: [
				{
					label: 'Data, SQL & ETL',
					items: ['PostgreSQL 17', 'SQL Server / T-SQL', 'Google BigQuery', 'Apache Airflow', 'Python (Pandas, Streamlit)', 'Power BI / PowerQuery'],
				},
				{
					label: 'AI & Automation',
					items: ['LLM workflows', 'Context engineering', 'MCP', 'RAG', 'HITL approval gates', 'WhatsApp Cloud API'],
				},
				{
					label: 'Cloud & Web',
					items: ['GCP (Cloud Run, Cloud Build)', 'Docker', 'GitHub Actions', 'TypeScript / SvelteKit', 'Go', 'PostgreSQL RLS'],
				},
				{
					label: 'Leadership & Product',
					items: ['Scrum / Backlog', 'Technical discovery', 'Production cutovers', 'Demos & docs (PT/EN)'],
				},
			],
			experience: [
				{
					id: '2026',
					company: 'Independent consulting',
					role: 'Data & AI Solutions Engineer',
					period: 'Jan 2026 — present',
					location: 'Remote · São Carlos, SP',
					summary:
						'Multi-tenant PostgreSQL architectures, Google Cloud Run services, and two MIT-licensed open-source tools for agent reliability.',
					bullets: [
						'PostgreSQL 17 multi-tenant isolation with FORCE ROW LEVEL SECURITY, append-only SQL audit triggers, and encrypted PII.',
						'Human-in-the-loop agent workflows on Google Cloud Run with Docker, REST/Webhook and WhatsApp Cloud API integrations, and CI/CD.',
						'Published MAGI (modular agent skill suite) and Probat (anti-TOCTOU decision ledger) under MIT.',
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
						'End-to-end cloud migrations of legacy on-premises Microsoft SQL Server ERP databases.',
					bullets: [
						'Migrated 100+ databases with 100% referential and financial integrity across decades of clinical and fiscal records.',
						'Built custom T-SQL ETL, data cleansing, and reconciliation pipelines normalizing heterogeneous schemas for live dashboards.',
						'Led technical cutovers and post-migration validation alongside hundreds of end users.',
					],
					tags: ['SQL Server', 'T-SQL', 'ETL', 'Data cleansing', 'Cutover'],
				},
				{
					id: 'manejebem-lead',
					company: 'ManejeBem',
					role: 'Technical Project Lead & Data Engineer',
					period: 'Feb 2023 — May 2024',
					location: 'Remote · Florianópolis, SC',
					summary:
						'Airflow and BigQuery pipelines for socio-environmental indicators and technical delivery leadership.',
					bullets: [
						'Designed and shipped Apache Airflow pipelines on GCP feeding interactive Python (Pandas, Streamlit) dashboards.',
						'Served as Scrum Master for 4–8 developers across web and mobile SaaS products (Node.js, React, React Native).',
						'Awarded TOP ONE (company innovation award); presented technical solutions in English at national and international forums.',
					],
					tags: ['GCP', 'Airflow', 'BigQuery', 'Python', 'Scrum'],
				},
				{
					id: 'manejebem-data',
					company: 'ManejeBem',
					role: 'Data Analyst → Technology Assistant',
					period: 'Aug 2021 — Feb 2023',
					location: 'Remote · Florianópolis, SC',
					summary:
						'Analytical SQL pipelines in Google BigQuery and Power BI reporting for field operations.',
					bullets: [
						'Modeled BigQuery SQL pipelines and relational schemas, reducing latency on field and geographic indicators.',
						'Built Power BI / PowerQuery panels for operational monitoring across GCP data sources.',
						'Defined validation and quality protocols for field collection, reducing BI ingestion failures.',
					],
					tags: ['BigQuery', 'Power BI', 'SQL', 'Data quality'],
				},
			],
		},
		modules: {
			title: 'Tools & Live Demos',
			lede: 'Interactive demos of the skill framework, cryptographic approval substrate, and OKLCH contrast kernel.',
			magi: {
				label: 'MAGI',
				tagline: 'Cognitive workflow skills · MIT',
				description:
					'Five focused agent skills structured as an iterative cycle rather than a monolithic prompt.',
				install: 'npx skills add aleconstancio/magi',
				cycle: 'Step',
				steps: [
					{
						id: 'magi',
						name: 'magi',
						role: 'Synthesis & framing',
						enforces: 'Inspect the wider system, challenge weak assumptions, ground in runtime reality, and execute without invented schedules.',
					},
					{
						id: 'tdd',
						name: 'tdd',
						role: 'Construction',
						enforces: 'Define public seams first, keep module depth crisp, test against real contracts, and avoid mock theater.',
					},
					{
						id: 'verify',
						name: 'verify',
						role: 'Proof & debugging',
						enforces: 'Inspect runtime before editing, build a minimal failing repro, cap blind retries at three, and re-run gates after the last edit.',
					},
					{
						id: 'audit',
						name: 'audit',
						role: 'Adversarial review',
						enforces: 'Review diffs cold for spec gaps, concrete failure modes, security boundaries, and deletable complexity.',
					},
					{
						id: 'docs',
						name: 'docs',
						role: 'Memory & handoff',
						enforces: 'Keep docs minimal and non-inferable; write handoffs from raw cursors and negative ledgers rather than summaries.',
					},
				],
				note: 'Each SKILL.md is capped under 40 lines via CI to preserve model attention.',
			},
			probat: {
				label: 'Probat',
				tagline: 'Accountable decision ledger · MIT',
				description:
					'Binds a human approval to a canonical RFC 8785 (JCS) challenge hash so editing the artifact or revoking evidence invalidates the commit.',
				artifactLabel: 'Artifact payload',
				artifactPlaceholder: 'Edit the deliverable text to test hash drift…',
				stepApprove: 'Approve',
				stepTamper: 'Tamper artifact',
				stepRevoke: 'Revoke evidence',
				stepBundle: 'Sign & verify bundle',
				stepForge: 'Forge signature',
				download: 'Download JSON',
				statusApproved: 'Approval bound to current challenge hash.',
				statusStale: 'ErrStaleApproval — bound challenge no longer matches the current artifact or evidence.',
				statusUnsigned: 'No signed bundle generated yet.',
				statusForged: 'Signature does not verify against the bundle public key.',
				statusVerified: 'Ed25519 signature verified against exported public key.',
				statusTampered: 'Artifact changed; approve first to bind a challenge.',
				challengeHash: 'Current challenge',
				boundHash: 'Approved challenge',
				explain:
					'ChallengeHash = SHA-256(JCS(artifact_sha256 + args + evidence_hashes + claim_ids + policy_digest)). Any drift fails closed.',
			},
			mycelium: {
				label: 'Mycelium',
				tagline: 'OKLCH & APCA token probe',
				description:
					'Adjust foreground and background channels in OKLCH space to inspect live APCA Lc and WCAG 2.x contrast.',
				foreground: 'Foreground',
				background: 'Background',
				lightness: 'Lightness',
				chroma: 'Chroma',
				hue: 'Hue',
				apca: 'APCA Lc',
				ratio: 'WCAG ratio',
				body: 'Body text',
				large: 'Large text',
				ui: 'UI elements',
				pass: 'pass',
				fail: 'fail',
				preview: 'Sample',
				note: 'APCA Lc is calculated from linear sRGB luminance after OKLCH → sRGB gamut clamping.',
			},
		},
		writing: {
			title: 'Writing',
			lede: 'Technical notes on interface contracts, agent attention budgets, and deterministic trust in production systems.',
			graphTitle: 'Essay graph',
			graphHint: 'Scroll to zoom · drag to pan · double-click to reset',
			zoomIn: 'Zoom in',
			zoomOut: 'Zoom out',
			fitView: 'Fit to view',
			read: 'Read',
			minRead: 'min read',
			related: 'Related essays',
			rss: 'RSS feed',
		},
		dossier: {
			title: 'CV & Contact',
			lede: 'One-page resumes in English and Portuguese, consulting services, and direct contact.',
			cvTitle: 'Resumes (PDF)',
			cvLede: 'Tailored by focus area in English and Portuguese.',
			cvs: [
				{ label: 'AI Solutions Engineer · EN', description: 'Agent workflows, MCP/HITL, PostgreSQL, Cloud Run.', href: '/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf' },
				{ label: 'AI Solutions Engineer · PT', description: 'Fluxos de agentes, MCP/HITL, PostgreSQL, Cloud Run.', href: '/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf' },
				{ label: 'Data & Analytics Engineer · EN', description: 'SQL migrations, BigQuery, Airflow, GCP, Power BI.', href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf' },
				{ label: 'Data & Analytics Engineer · PT', description: 'Migrações SQL, BigQuery, Airflow, GCP, Power BI.', href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf' },
			],
			servicesTitle: 'Consulting services (PJ)',
			servicesLede: 'Available for short architecture audits, fixed-scope builds, or monthly retainers.',
			services: [
				{
					title: 'Architecture & technical audit',
					body: 'Codebase and SQL review, performance tuning, PostgreSQL multi-tenant RLS, CI/CD, and security diagnostics.',
				},
				{
					title: 'Data & backend delivery',
					body: 'Data pipelines, SQL migrations, Go / TypeScript / SvelteKit APIs and operational interfaces under fixed scope or retainer.',
				},
				{
					title: 'Auditable AI workflows',
					body: 'Deterministic agent orchestration, MCP integrations, streaming UIs, and human-in-the-loop approval gates.',
				},
				{
					title: 'Reproducible infrastructure',
					body: 'NixOS, Forgejo, self-hosted CI, hardening, and cloud cost optimization.',
				},
			],
			contactTitle: 'Direct contact',
			contactLede: 'São Carlos, SP — Brazil (UTC-3). Remote Brazil or international.',
			availability: [
				'Full-time remote roles in Data/Analytics Engineering or AI Solutions / FDE.',
				'PJ consulting with NFS-e (fixed scope or monthly allocation).',
				'Portuguese (Native) · English (Fluent — EFSET Certified).',
			],
		},
		footer: {
			location: 'São Carlos, SP · UTC-3',
			rights: '© 2026 Alexandre Constancio',
		},
		palette: {
			placeholder: 'Jump to page, tool, essay, or switch language…',
			noResults: 'No matching pages or essays.',
			pages: 'Pages',
			essays: 'Essays',
			actions: 'Controls',
			switchLang: 'Switch language to Português (PT)',
			lensPrefix: 'Focus',
			hint: '↑↓ move · ↵ open · esc close',
		},
		error: {
			title: 'Page not found.',
			body: 'is not available on this site.',
			back: 'Back to overview',
		},
	},
	pt: {
		meta: {
			title: 'Alexandre Constancio — Engenheiro de Dados, SQL & Soluções de IA',
			description:
				'Portfólio, experiência, ferramentas open-source e ensaios de Alexandre Constancio — Engenharia de Dados & Analytics, migrações SQL e fluxos de IA auditáveis.',
		},
		nav: {
			home: 'Início',
			work: 'Experiência',
			modules: 'Ferramentas',
			writing: 'Ensaios',
			dossier: 'CV & Contato',
		},
		actions: {
			readEssays: 'Ler ensaios',
			seeWork: 'Ver experiência',
			downloadCv: 'Baixar CV',
			openPalette: 'Buscar',
			copy: 'Copiar',
			copied: 'Copiado',
			close: 'Fechar',
			menu: 'Menu',
			language: 'Idioma',
			roleLens: 'Lente de papel',
			back: 'Voltar aos ensaios',
			allEssays: 'Todos os ensaios',
			viewModule: 'Abrir demo',
			reset: 'Redefinir',
		},
		roles: {
			forge: {
				label: 'Geral',
				short: 'Perfil completo',
				thesis: 'Pipelines de dados em produção, migrações SQL, nuvem e fluxos de IA auditáveis.',
			},
			ai: {
				label: 'Soluções de IA',
				short: 'Agentes & MCP',
				thesis: 'Pipelines determinísticos em volta de LLMs, fronteiras MCP e aprovação humana na borda do commit.',
			},
			data: {
				label: 'Dados & SQL',
				short: 'ETL & Governança',
				thesis: '100+ migrações de ERPs SQL Server, pipelines BigQuery/Airflow na GCP e PostgreSQL 17 RLS.',
			},
			lead: {
				label: 'Liderança Técnica',
				short: 'Entrega & Scrum',
				thesis: 'Scrum Master de squad com 4–8 devs, cutover com usuários finais e apresentações em inglês (prêmio TOP ONE).',
			},
		},
		home: {
			location: 'São Carlos, SP · Remoto (UTC-3) · PT / EN',
			name: 'Alexandre Constancio',
			headline: 'Engenharia de dados, migrações SQL e sistemas de IA auditáveis.',
			lede:
				'Quatro anos entregando pipelines em BigQuery e Airflow, migrando 100+ bases de ERPs SQL Server para nuvem e construindo arquiteturas em PostgreSQL 17 e fluxos de agentes com revisão humana.',
			stats: [
				{ value: '4+ anos', label: 'Pipelines de dados & software em produção' },
				{ value: '100+ bases', label: 'Migrações de ERPs SQL Server com integridade' },
				{ value: '4–8 devs', label: 'Time liderado como Scrum Master (TOP ONE)' },
				{ value: 'UNIVESP', label: 'Engenharia da Computação (2025–2030)' },
			],
			toolsTitle: 'Ferramentas open-source & demos',
			toolsLede: 'Implementações interativas de skills para agentes, aprovação criptográfica e contraste perceptual.',
			toolsCta: 'Abrir ferramentas',
			experienceTitle: 'Experiência',
			experienceLede: 'Sistemas em produção entre migração de ERPs, analytics em nuvem e SaaS multi-tenant.',
			experienceCta: 'Histórico & stack completos',
			essaysTitle: 'Ensaios',
			essaysLede: 'Notas técnicas sobre interface como contrato, orçamento de atenção e aprovação determinística.',
			essaysCta: 'Todos os ensaios',
			contactTitle: 'Disponível para posição fixa remota e consultoria sob demanda',
			contactLede:
				'Buscando atuação em Engenharia de Dados / Analytics ou Soluções de IA / FDE (Brasil ou remoto internacional UTC-3), além de projetos PJ seletivos.',
			contactCta: 'CVs & contato direto',
		},
		work: {
			title: 'Experiência & Stack',
			lede: 'Histórico em produção com migrações SQL, engenharia de dados na GCP, liderança técnica e soluções de IA.',
			experienceTitle: 'Trajetória',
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
			stackTitle: 'Stack técnica',
			stackLede: 'Ferramentas principais operadas em produção e defendidas em arquitetura ao vivo.',
			stack: [
				{
					label: 'Dados, SQL & ETL',
					items: ['PostgreSQL 17', 'SQL Server / T-SQL', 'Google BigQuery', 'Apache Airflow', 'Python (Pandas, Streamlit)', 'Power BI / PowerQuery'],
				},
				{
					label: 'IA & Automação',
					items: ['Fluxos LLM', 'Engenharia de contexto', 'MCP', 'RAG', 'Gates de revisão HITL', 'WhatsApp Cloud API'],
				},
				{
					label: 'Nuvem & Web',
					items: ['GCP (Cloud Run, Cloud Build)', 'Docker', 'GitHub Actions', 'TypeScript / SvelteKit', 'Go', 'PostgreSQL RLS'],
				},
				{
					label: 'Liderança & Produto',
					items: ['Scrum / Backlog', 'Descoberta técnica', 'Cutover em produção', 'Demos & docs (PT/EN)'],
				},
			],
			experience: [
				{
					id: '2026',
					company: 'Consultoria independente',
					role: 'Engenheiro de Dados & Soluções de IA',
					period: 'Jan 2026 — atual',
					location: 'Remoto · São Carlos, SP',
					summary:
						'Arquiteturas PostgreSQL multi-tenant, serviços no Google Cloud Run e duas ferramentas open-source MIT para confiabilidade de agentes.',
					bullets: [
						'Isolamento multi-tenant em PostgreSQL 17 com FORCE ROW LEVEL SECURITY, triggers de auditoria append-only e PII cifrada.',
						'Fluxos de agentes com revisão humana no Google Cloud Run com Docker, integrações REST/Webhook e WhatsApp Cloud API e CI/CD.',
						'Publicação do MAGI (suíte modular de skills) e Probat (ledger anti-TOCTOU) sob licença MIT.',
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
						'Migração ponta a ponta de bancos relacionais legados de ERPs Microsoft SQL Server on-premises para nuvem.',
					bullets: [
						'Migrou 100+ bases com 100% de integridade referencial e financeira em décadas de registros clínicos e fiscais.',
						'Desenvolveu pipelines customizados de ETL, saneamento e reconciliação em T-SQL para dashboards em tempo real.',
						'Liderou tecnicamente o cutover e a validação pós-migração junto a centenas de usuários finais.',
					],
					tags: ['SQL Server', 'T-SQL', 'ETL', 'Data cleansing', 'Cutover'],
				},
				{
					id: 'manejebem-lead',
					company: 'ManejeBem',
					role: 'Líder Técnico de Projetos & Engenheiro de Dados',
					period: 'Fev 2023 — Mai 2024',
					location: 'Remoto · Florianópolis, SC',
					summary:
						'Pipelines em Airflow e BigQuery para indicadores socioambientais e liderança técnica de entregas.',
					bullets: [
						'Projetou e colocou em produção pipelines Apache Airflow na GCP alimentando dashboards em Python (Pandas, Streamlit).',
						'Atuou como Scrum Master de 4–8 desenvolvedores em produtos SaaS web e mobile (Node.js, React, React Native).',
						'Prêmio TOP ONE (colaborador mais inovador); apresentações técnicas em inglês em fóruns nacionais e internacionais.',
					],
					tags: ['GCP', 'Airflow', 'BigQuery', 'Python', 'Scrum'],
				},
				{
					id: 'manejebem-data',
					company: 'ManejeBem',
					role: 'Analista de Dados → Assistente de Tecnologia',
					period: 'Ago 2021 — Fev 2023',
					location: 'Remoto · Florianópolis, SC',
					summary:
						'Pipelines analíticos em Google BigQuery e painéis Power BI para operação em campo.',
					bullets: [
						'Modelou pipelines SQL no BigQuery e esquemas relacionais, reduzindo latência em indicadores geográficos e de campo.',
						'Construiu painéis Power BI / PowerQuery integrados a fontes na GCP.',
						'Definiu protocolos de validação e qualidade na coleta em campo, reduzindo falhas de ingestão no BI.',
					],
					tags: ['BigQuery', 'Power BI', 'SQL', 'Qualidade de dados'],
				},
			],
		},
		modules: {
			title: 'Ferramentas & Demos ao Vivo',
			lede: 'Demos interativas da suíte de skills, do substrato de aprovação criptográfica e do kernel de contraste OKLCH.',
			magi: {
				label: 'MAGI',
				tagline: 'Skills de fluxo cognitivo · MIT',
				description:
					'Cinco skills focadas estruturadas como ciclo iterativo em vez de um prompt monolítico.',
				install: 'npx skills add aleconstancio/magi',
				cycle: 'Etapa',
				steps: [
					{
						id: 'magi',
						name: 'magi',
						role: 'Síntese & enquadramento',
						enforces: 'Inspecionar o sistema completo, questionar premissas fracas, ancorar no runtime real e executar sem cronogramas inventados.',
					},
					{
						id: 'tdd',
						name: 'tdd',
						role: 'Construção',
						enforces: 'Definir costuras públicas primeiro, manter módulos profundos, testar contratos reais e evitar teatro de mocks.',
					},
					{
						id: 'verify',
						name: 'verify',
						role: 'Prova & depuração',
						enforces: 'Inspecionar o runtime antes de editar, reproduzir a falha de forma mínima, limitar tentativas cegas a três e revalidar o gate após editar.',
					},
					{
						id: 'audit',
						name: 'audit',
						role: 'Revisão adversarial',
						enforces: 'Auditar diffs a frio buscando lacunas de especificação, falhas concretas, segurança e complexidade deletável.',
					},
					{
						id: 'docs',
						name: 'docs',
						role: 'Memória & handoff',
						enforces: 'Manter documentação mínima não inferível; escrever handoffs com cursores crus e ledger negativo em vez de resumos.',
					},
				],
				note: 'Cada SKILL.md fica abaixo de 40 linhas via CI para preservar a atenção do modelo.',
			},
			probat: {
				label: 'Probat',
				tagline: 'Ledger de decisão responsável · MIT',
				description:
					'Amarra a aprovação humana a um hash canônico RFC 8785 (JCS) para que editar o artefato ou revogar evidências invalide o commit.',
				artifactLabel: 'Payload do artefato',
				artifactPlaceholder: 'Edite o texto do entregável para testar a deriva de hash…',
				stepApprove: 'Aprovar',
				stepTamper: 'Adulterar artefato',
				stepRevoke: 'Revogar evidência',
				stepBundle: 'Assinar & verificar bundle',
				stepForge: 'Forjar assinatura',
				download: 'Baixar JSON',
				statusApproved: 'Aprovação amarrada ao desafio atual.',
				statusStale: 'ErrStaleApproval — o desafio amarrado não corresponde mais ao artefato ou às evidências.',
				statusUnsigned: 'Nenhum bundle assinado gerado ainda.',
				statusForged: 'A assinatura não verifica contra a chave pública do bundle.',
				statusVerified: 'Assinatura Ed25519 verificada contra a chave pública exportada.',
				statusTampered: 'Artefato alterado; aprove primeiro para amarrar um desafio.',
				challengeHash: 'Desafio atual',
				boundHash: 'Desafio aprovado',
				explain:
					'ChallengeHash = SHA-256(JCS(artifact_sha256 + args + evidence_hashes + claim_ids + policy_digest)). Qualquer deriva falha fechada.',
			},
			mycelium: {
				label: 'Mycelium',
				tagline: 'Sonda de tokens OKLCH & APCA',
				description:
					'Ajuste os canais de foreground e background no espaço OKLCH para medir contraste APCA Lc e razão WCAG 2.x ao vivo.',
				foreground: 'Foreground',
				background: 'Background',
				lightness: 'Luminosidade',
				chroma: 'Croma',
				hue: 'Matiz',
				apca: 'APCA Lc',
				ratio: 'Razão WCAG',
				body: 'Texto corrido',
				large: 'Texto grande',
				ui: 'Elementos de UI',
				pass: 'passa',
				fail: 'falha',
				preview: 'Amostra',
				note: 'APCA Lc é calculado a partir da luminância linear sRGB após clamp de gamut OKLCH → sRGB.',
			},
		},
		writing: {
			title: 'Ensaios',
			lede: 'Notas técnicas sobre interface como contrato, orçamento de atenção para agentes e confiança determinística em produção.',
			graphTitle: 'Mapa de ensaios',
			graphHint: 'Role para ampliar · arraste para mover · clique duplo para ajustar',
			zoomIn: 'Ampliar',
			zoomOut: 'Reduzir',
			fitView: 'Ajustar à vista',
			read: 'Ler',
			minRead: 'min de leitura',
			related: 'Ensaios conectados',
			rss: 'Feed RSS',
		},
		dossier: {
			title: 'CV & Contato',
			lede: 'Currículos de uma página em português e inglês, escopo de consultoria e contato direto.',
			cvTitle: 'Currículos (PDF)',
			cvLede: 'Versões direcionadas por área em português e inglês.',
			cvs: [
				{ label: 'AI Solutions Engineer · EN', description: 'Fluxos de agentes, MCP/HITL, PostgreSQL, Cloud Run.', href: '/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf' },
				{ label: 'AI Solutions Engineer · PT', description: 'Fluxos de agentes, MCP/HITL, PostgreSQL, Cloud Run.', href: '/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf' },
				{ label: 'Data & Analytics Engineer · EN', description: 'Migrações SQL, BigQuery, Airflow, GCP, Power BI.', href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf' },
				{ label: 'Data & Analytics Engineer · PT', description: 'Migrações SQL, BigQuery, Airflow, GCP, Power BI.', href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf' },
			],
			servicesTitle: 'Serviços de consultoria (PJ)',
			servicesLede: 'Disponível para diagnósticos curtos, entregas com escopo fechado ou alocação mensal.',
			services: [
				{
					title: 'Arquitetura & diagnóstico técnico',
					body: 'Revisão de código e SQL, tuning de performance, PostgreSQL multi-tenant RLS, CI/CD e segurança.',
				},
				{
					title: 'Entrega de dados & backend',
					body: 'Pipelines de dados, migrações SQL, APIs em Go / TypeScript / SvelteKit e interfaces operacionais.',
				},
				{
					title: 'Fluxos de IA auditáveis',
					body: 'Orquestração determinística de agentes, integrações MCP, interfaces com streaming e revisão humana (HITL).',
				},
				{
					title: 'Infraestrutura reprodutível',
					body: 'NixOS, Forgejo, CI privado, hardening e redução de custo em nuvem.',
				},
			],
			contactTitle: 'Contato direto',
			contactLede: 'São Carlos, SP — Brasil (UTC-3). Remoto Brasil ou internacional.',
			availability: [
				'Posição fixa remota em Engenharia de Dados / Analytics ou Soluções de IA / FDE.',
				'Consultoria PJ com NFS-e (escopo fechado ou pacote mensal).',
				'Português (Nativo) · Inglês (Fluente — EFSET Certified).',
			],
		},
		footer: {
			location: 'São Carlos, SP · UTC-3',
			rights: '© 2026 Alexandre Constancio',
		},
		palette: {
			placeholder: 'Ir para página, ferramenta, ensaio ou mudar idioma…',
			noResults: 'Nenhuma página ou ensaio encontrado.',
			pages: 'Páginas',
			essays: 'Ensaios',
			actions: 'Controles',
			switchLang: 'Switch language to English (EN)',
			lensPrefix: 'Foco',
			hint: '↑↓ mover · ↵ abrir · esc fechar',
		},
		error: {
			title: 'Página não encontrada.',
			body: 'não existe neste site.',
			back: 'Voltar ao início',
		},
	},
}
