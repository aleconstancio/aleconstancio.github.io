import type { EssayAxis } from './essays'

export type Lang = 'en' | 'pt'
export type ProjectLens = 'all' | 'data' | 'ai' | 'frontend'
export type MaturityState = 'OPEN SOURCE' | 'PRODUCAO' | 'CONSTRUCAO'

export interface Metric {
	value: string
	label: string
}

export interface TimelineEntry {
	id: string
	company: string
	role: string
	period: string
	location: string
	summary: string
}

export interface ToolboxGroup {
	category: string
	items: string[]
}

export interface FlowNode {
	label: string
	kind: 'tech' | 'human'
}

export interface ProjectRecord {
	id: string
	lenses: Exclude<ProjectLens, 'all'>[]
	status: MaturityState
	title: string
	subtitle: string
	thesis: string
	constraint: string
	flow: FlowNode[]
	decisions: string[]
	outcome: string
	stack: string[]
	demo?: 'magi' | 'probat' | 'mycelium'
	repo?: string
}

export interface ModuleStep {
	id: string
	name: string
	role: string
	enforces: string
}

export interface TrackSpec {
	id: 'software' | 'data' | 'ai'
	label: string
	roleTitle: string
	scope: string
	proof: string
	stack: string[]
	cvLabel: string
	cvHref: string
	altCvLabel: string
	altCvHref: string
	projectsHref: string
}

export interface SiteCopy {
	meta: { title: string; description: string }
	nav: { home: string; projects: string; essays: string }
	actions: {
		exploreSystems: string
		downloadCv: string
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
	home: {
		location: string
		name: string
		thesis: string
		lede: string
		matrixTitle: string
		matrixProofLabel: string
		matrixStackLabel: string
		matrixProjectsLink: string
		tracks: TrackSpec[]
		stats: Metric[]
		timelineTitle: string
		toolboxTitle: string
		toolbox: ToolboxGroup[]
		overflowProjectsTitle: string
		overflowEssaysTitle: string
		educationLine: string
		contactTitle: string
		contactLede: string
		cvSectionTitle: string
	}
	projects: {
		title: string
		lede: string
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
		lede: string
		axes: Record<'all' | EssayAxis, string>
		minRead: string
		related: string
		sidenoteTitle: string
		linkedSystemsTitle: string
		rss: string
	}
	cv: {
		primaryHref: string
		variants: { label: string; hint: string; href: string }[]
	}
	footer: {
		location: string
		education: string
		languages: string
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
	timeline: TimelineEntry[]
	error: {
		title: string
		body: string
		back: string
	}
}

export const site: Record<Lang, SiteCopy> = {
	pt: {
		meta: {
			title: 'Alexandre Constancio — Engenheiro de Software (Backend, Dados & IA)',
			description:
				'Perfil técnico, experiência em produção, stack e projetos de Alexandre Constancio — 5 anos em engenharia de software, Python, Go, TypeScript/Node.js, SQL/PostgreSQL e sistemas de IA.',
		},
		nav: {
			home: 'Perfil',
			projects: 'Projetos',
			essays: 'Ensaios',
		},
		actions: {
			exploreSystems: 'Explorar projetos',
			downloadCv: 'Baixar CV',
			openPalette: 'Buscar',
			toggleTheme: 'Alternar tema claro/escuro',
			language: 'Idioma',
			menu: 'Menu',
			close: 'Fechar',
			copy: 'Copiar',
			copied: 'Copiado',
			reset: 'Redefinir',
			backToEssays: 'Voltar aos ensaios',
			readEssay: 'Ler ensaio',
			inspectAdr: 'Abrir arquitetura',
			collapseAdr: 'Recolher',
			allProjects: 'Ver todos os projetos',
			allEssays: 'Ver todos os ensaios',
		},
		home: {
			location: 'São Carlos, SP · UTC-3 · Remoto Brasil / Internacional',
			name: 'Alexandre Constancio',
			thesis:
				'Engenheiro de Software & Desenvolvedor — Backend, Dados & Sistemas de IA.',
			lede:
				'Cinco anos em produção construindo sistemas onde schema, API, pipeline e interface compartilham o mesmo contrato. Liderei entregas de produtos web/mobile (Node.js/React/GCP) na ManejeBem (4–8 devs, Prêmio TOP ONE), conduzi a migração íntegra de 100+ ERPs SQL Server na EasyDental e hoje projeto sistemas multi-tenant em PostgreSQL 17, serviços Python/Go/TypeScript e fluxos auditáveis com IA.',
			matrixTitle: 'Atuação por trilha · selecione para ver prova e CV',
			matrixProofLabel: 'Entrega em produção',
			matrixStackLabel: 'Stack principal',
			matrixProjectsLink: 'Ver arquitetura nos projetos',
			tracks: [
				{
					id: 'software',
					label: 'Software & APIs',
					roleTitle: 'Backend, Full-Stack & Sistemas em Nuvem',
					scope:
						'Serviços, APIs e interfaces orientadas a estado onde regra de negócio, banco relacional e testes automatizados não se separam.',
					proof:
						'Scrum Master de produtos SaaS web/mobile (Node.js, React, React Native) na ManejeBem; sistemas PostgreSQL 17 RLS, Cloud Run, Go/Python e SvelteKit em produção.',
					stack: ['Python / FastAPI', 'TypeScript / Node.js', 'Go', 'PostgreSQL 17', 'SvelteKit / React', 'Docker / Cloud Run'],
					cvLabel: 'CV Software · PT (PDF)',
					cvHref: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_PT.pdf',
					altCvLabel: 'Versão EN',
					altCvHref: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_EN.pdf',
					projectsHref: '/projetos',
				},
				{
					id: 'data',
					label: 'Dados & SQL',
					roleTitle: 'Engenharia de Dados, Analytics & Migrações',
					scope:
						'Pipelines de ingestão, modelagem dimensional, saneamento e reconciliação financeira para dados confiáveis em produção.',
					proof:
						'Migração ponta a ponta de 100+ bancos SQL Server legados na EasyDental com 100% de integridade; pipelines BigQuery, Airflow e Power BI na ManejeBem.',
					stack: ['PostgreSQL / T-SQL', 'Google BigQuery', 'Apache Airflow', 'Python (Pandas)', 'Modelagem Dimensional', 'Power BI / DAX'],
					cvLabel: 'CV Dados · PT (PDF)',
					cvHref: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf',
					altCvLabel: 'Versão EN',
					altCvHref: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf',
					projectsHref: '/projetos?lens=data',
				},
				{
					id: 'ai',
					label: 'IA & Automação',
					roleTitle: 'Soluções de IA, Workflows & Revisão Humana',
					scope:
						'Automação de processos reais com modelos LLM sob fronteiras determinísticas, memória durável, MCP e aprovação humana verificável.',
					proof:
						'Autor do Probat (substrato anti-TOCTOU em Go/Ed25519) e MAGI (skills de fluxo para agentes), além de integrações WhatsApp Cloud API + HITL.',
					stack: ['APIs Gemini / OpenAI', 'MCP & Workflows', 'RAG / Embeddings', 'HITL / Probat', 'Playwright / Pytest', 'WhatsApp Cloud API'],
					cvLabel: 'CV IA · PT (PDF)',
					cvHref: '/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf',
					altCvLabel: 'Versão EN',
					altCvHref: '/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf',
					projectsHref: '/projetos?lens=ai',
				},
			],
			stats: [
				{ value: '5 anos', label: 'Em produção (software, dados e nuvem)' },
				{ value: '100+ ERPs', label: 'Bancos SQL Server migrados com integridade' },
				{ value: '4–8 devs', label: 'Liderança técnica & Scrum Master (TOP ONE)' },
				{ value: 'PT · EN', label: 'Inglês fluente (EFSET) · Remoto BR / USD' },
			],
			timelineTitle: 'Experiência profissional',
			toolboxTitle: 'Base técnica',
			toolbox: [
				{
					category: 'Linguagens & Backend',
					items: ['Python (FastAPI, Pandas, Streamlit)', 'TypeScript / JavaScript', 'Node.js', 'Go (serviços & CLIs)', 'APIs REST / Webhooks / SSE', 'Linux / Bash'],
				},
				{
					category: 'Dados, SQL & Pipelines',
					items: ['PostgreSQL 17 (FORCE RLS, triggers)', 'SQL Server / T-SQL', 'Google BigQuery', 'Apache Airflow', 'Modelagem Relacional & Dimensional', 'SQLite / JSONB / NoSQL · Power BI'],
				},
				{
					category: 'Frontend & Qualidade',
					items: ['SvelteKit / Svelte 5', 'React / React Native', 'Tailwind CSS', 'Pytest / Playwright / Vitest', 'Interfaces orientadas a estado', 'Acessibilidade & Contraste'],
				},
				{
					category: 'Cloud, Infra & IA',
					items: ['GCP (Cloud Run, Build, Serverless)', 'Docker & GitHub Actions (CI/CD)', 'Workflows & Agentes LLM (Gemini / OpenAI)', 'MCP & Revisão Humana (HITL)', 'Embeddings / RAG', 'WhatsApp Cloud API'],
				},
			],
			overflowProjectsTitle: 'Projetos & ferramentas em destaque',
			overflowEssaysTitle: 'Ensaios recentes',
			educationLine:
				'Engenharia da Computação — UNIVESP (2025–2030, remoto) · Português Nativo · Inglês Fluente (EFSET Certified)',
			contactTitle: 'Currículos & Contato assíncrono',
			contactLede:
				'Disponível para posição fixa remota (CLT, PJ ou USD) em Engenharia de Software (Python/TypeScript/Go), Engenharia de Dados / Analytics ou Soluções de IA.',
			cvSectionTitle: 'Baixar currículo por especialidade (PDF)',
		},
		timeline: [
			{
				id: '2026',
				company: 'Projetos & Consultoria Independente',
				role: 'Engenheiro de Software, Dados & IA',
				period: 'JAN 2026 — ATUAL',
				location: 'Remoto · São Carlos, SP',
				summary:
					'Arquitetura PostgreSQL 17 multi-tenant (FORCE RLS, triggers append-only, PII cifrada), backends Python/Go/TypeScript em Cloud Run + Docker, integrações REST/WhatsApp Cloud API e ferramentas MIT (Probat, MAGI).',
			},
			{
				id: 'easydental',
				company: 'EasyDental',
				role: 'Engenheiro de Migração de Dados & SQL',
				period: 'FEV 2025 — DEZ 2025',
				location: 'São Carlos, SP',
				summary:
					'Migração ponta a ponta de 100+ bases de ERPs SQL Server legados para nuvem com 100% de integridade referencial/financeira, ETL em T-SQL e cutover com usuários finais.',
			},
			{
				id: 'manejebem-lead',
				company: 'ManejeBem',
				role: 'Líder Técnico de Projetos & Engenheiro de Dados',
				period: 'FEV 2023 — MAI 2024',
				location: 'Remoto · Florianópolis, SC',
				summary:
					'Scrum Master e liderança técnica de 4–8 devs em produtos SaaS web e mobile (Node.js, React, React Native); pipelines Apache Airflow na GCP com dashboards Python; Prêmio TOP ONE e apresentações internacionais em inglês.',
			},
			{
				id: 'manejebem-data',
				company: 'ManejeBem',
				role: 'Analista de Dados → Assistente de Tecnologia',
				period: 'AGO 2021 — FEV 2023',
				location: 'Remoto · Florianópolis, SC',
				summary:
					'Pipelines analíticos em Google BigQuery, painéis Power BI / PowerQuery e protocolos de validação de dados em campo.',
			},
		],
		projects: {
			title: 'Projetos & Ferramentas',
			lede: 'Software open-source, arquiteturas multi-tenant e experimentos de engenharia com sandboxes interativos e decisões registradas.',
			filters: {
				all: 'Todos',
				data: 'Dados & Infra',
				ai: 'IA & Agentes',
				frontend: 'Frontend & Design',
			},
			statusLabels: {
				'OPEN SOURCE': 'OPEN SOURCE',
				PRODUCAO: 'PRODUÇÃO',
				CONSTRUCAO: 'EM CONSTRUÇÃO',
			},
			adrLabels: {
				constraint: 'Restrição inicial',
				flow: 'Fluxo estrutural',
				decisions: 'Decisões & trade-offs',
				outcome: 'Resultado / status',
				humanNode: 'Intervenção humana',
				techNode: 'Camada técnica',
				repo: 'Repositório',
			},
			items: [
				{
					id: 'probat',
					lenses: ['ai', 'data'],
					status: 'OPEN SOURCE',
					title: 'Probat — Substrato de Decisão Anti-TOCTOU',
					subtitle: 'MIT · ChallengeHash JCS & Ed25519',
					thesis: 'Uma aprovação humana só tem valor jurídico e operacional se não puder ser reaplicada a um artefato alterado após a revisão.',
					constraint:
						'Agentes LLM podem sofrer alteração concorrente de evidência entre o instante da revisão humana (check) e a execução (use).',
					flow: [
						{ label: 'Proposta & Evidências', kind: 'tech' },
						{ label: 'ChallengeHash (JCS)', kind: 'tech' },
						{ label: 'Aprovação Humana', kind: 'human' },
						{ label: 'AuditBundle Ed25519', kind: 'tech' },
					],
					decisions: [
						'Canonicalização RFC 8785 (JCS) + SHA-256 sobre artefato, argumentos e evidências; qualquer deriva falha fechada (ErrStaleApproval).',
						'Separação de deveres no substrato e verificação offline por chave pública Ed25519.',
					],
					outcome: 'Publicado sob licença MIT com sandbox verificável em tempo real abaixo.',
					stack: ['Go', 'RFC 8785 JCS', 'Ed25519', 'SHA-256', 'HITL'],
					demo: 'probat',
					repo: 'https://github.com/aleconstancio/probat',
				},
				{
					id: 'magi',
					lenses: ['ai'],
					status: 'OPEN SOURCE',
					title: 'MAGI — Suíte de Fluxo Cognitivo para Agentes',
					subtitle: 'MIT · Orçamento de atenção em 5 skills',
					thesis: 'Separar síntese expansiva de rigor de execução em skills curtas verificadas por CI.',
					constraint:
						'Prompts longos diluem a atenção do modelo e induzem execução parcial ou narrativa teatral em vez de código verificado.',
					flow: [
						{ label: 'magi (Síntese)', kind: 'human' },
						{ label: 'tdd (Construção)', kind: 'tech' },
						{ label: 'verify (Prova)', kind: 'tech' },
						{ label: 'audit + docs', kind: 'human' },
					],
					decisions: [
						'Cada SKILL.md limitado a menos de 40 linhas com validação automática no CI.',
						'Estrutura cíclica explícita com critérios objetivos de saída por papel.',
					],
					outcome: 'Publicado sob licença MIT (`npx skills add aleconstancio/magi`).',
					stack: ['Agent Skills', 'MCP', 'TDD', 'CI Gates'],
					demo: 'magi',
					repo: 'https://github.com/aleconstancio/magi',
				},
				{
					id: 'mycelium',
					lenses: ['frontend'],
					status: 'CONSTRUCAO',
					title: 'Mycelium — Kernel de Tokens OKLCH & Contraste APCA',
					subtitle: 'Design Engineering · Validação perceptual em build-time',
					thesis: 'Decisões de contraste e legibilidade devem ser invariantes matemáticas compiladas no sistema de design, não ajustes manuais.',
					constraint:
						'Razões WCAG 2.x clássicas falham em temas de papel técnico e superfícies escuras de instrumentação.',
					flow: [
						{ label: 'Espaço OKLCH', kind: 'tech' },
						{ label: 'Clamp sRGB Linear', kind: 'tech' },
						{ label: 'Cálculo APCA Lc', kind: 'tech' },
						{ label: 'Leitura Humana AA/AAA', kind: 'human' },
					],
					decisions: [
						'Conversão direta OKLCH → sRGB linear com clamp de gamut antes do cálculo APCA 0.1.9.',
						'Sonda interativa integrada para validar tokens antes da publicação.',
					],
					outcome: 'Kernel funcional validado na calibração da paleta azul-laranja deste site.',
					stack: ['OKLCH', 'APCA 0.1.9', 'TypeScript', 'Design Tokens'],
					demo: 'mycelium',
				},
				{
					id: 'postgres-rls',
					lenses: ['data', 'ai'],
					status: 'PRODUCAO',
					title: 'Arquitetura Multi-Tenant PostgreSQL 17 & Fluxos HITL',
					subtitle: 'Consultoria 2026 · RLS, Cloud Run & WhatsApp Cloud API',
					thesis: 'Garantir isolamento estrito por tenant no banco de dados e supervisão humana explícita antes de ações externas.',
					constraint:
						'Aplicações SaaS com dados sensíveis e automações via APIs externas não podem depender apenas de filtros na camada de aplicação.',
					flow: [
						{ label: 'PostgreSQL 17 FORCE RLS', kind: 'tech' },
						{ label: 'Cloud Run + Docker', kind: 'tech' },
						{ label: 'Revisão Humana (HITL)', kind: 'human' },
						{ label: 'WhatsApp / REST API', kind: 'tech' },
					],
					decisions: [
						'Isolamento multi-tenant via FORCE ROW LEVEL SECURITY, triggers de auditoria append-only e cifragem de PII.',
						'Deploy containerizado no Google Cloud Run com pipelines determinísticos de validação e CI/CD.',
					],
					outcome: 'Serviços em produção com trilha de auditoria imutável e fronteira explícita de aprovação humana.',
					stack: ['PostgreSQL 17', 'RLS', 'Cloud Run', 'Docker', 'WhatsApp Cloud API'],
				},
				{
					id: 'forge',
					lenses: ['frontend'],
					status: 'PRODUCAO',
					title: 'Forge — Estúdio Editorial & Topografia em Tempo Real',
					subtitle: 'SvelteKit 2, Svelte 5, Three.js Ortográfico & Unigrid',
					thesis: 'Substituir portfólios pesados por arquitetura estática bilíngue com instrumentação WebGL isolada e ensaios em leitura Tufte.',
					constraint:
						'Cenas WebGL costumam degradar o carregamento inicial e vazar sobre o texto quando acopladas fora da grade.',
					flow: [
						{ label: 'SvelteKit Static + Tailwind', kind: 'tech' },
						{ label: 'Three.js Lazy + Isolinhas', kind: 'tech' },
						{ label: 'Corte Interativo do Cursor', kind: 'human' },
						{ label: 'Ensaios Tufte + PDF CV', kind: 'tech' },
					],
					decisions: [
						'Câmera ortográfica, marching squares em tempo real, IntersectionObserver e fallback SVG para prefers-reduced-motion.',
						'Transições sem queda de opacidade (#forge-stage) e zero APIs externas em runtime.',
					],
					outcome: 'Site-estúdio publicado no GitHub Pages com pipeline validado por TypeScript check e testes Playwright.',
					stack: ['Svelte 5', 'SvelteKit', 'TypeScript', 'Three.js', 'Playwright'],
					repo: 'https://github.com/aleconstancio/aleconstancio.github.io',
				},
			],
			magi: {
				label: 'MAGI — Ciclo interativo',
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
						enforces: 'Manter documentação mínima não inferível; escrever handoffs com cursores crus e ledger negativo.',
					},
				],
				note: 'Cada SKILL.md permanece abaixo de 40 linhas via CI.',
			},
			probat: {
				label: 'Probat — Sandbox Anti-TOCTOU',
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
				label: 'Mycelium — Sonda OKLCH & APCA',
				foreground: 'Tinta (Foreground)',
				background: 'Substrato (Background)',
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
				note: 'APCA Lc calculado a partir da luminância linear sRGB após clamp de gamut OKLCH → sRGB.',
			},
		},
		essays: {
			title: 'Ensaios',
			lede: 'Textos sobre arquitetura de dados, limites determinísticos em IA, interfaces como contrato e leitura institucional de sistemas.',
			axes: {
				all: 'Todos',
				data: 'Dados & Sistemas',
				ai: 'IA & Agentes',
				design: 'Design & Sociedade',
			},
			minRead: 'min de leitura',
			related: 'Ensaios conectados',
			sidenoteTitle: 'Nota marginal',
			linkedSystemsTitle: 'Projetos relacionados',
			rss: 'Feed RSS',
		},
		cv: {
			primaryHref: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_PT.pdf',
			variants: [
				{
					label: 'CV Software & Backend · PT (PDF)',
					hint: 'Python, Go, TypeScript/Node.js, PostgreSQL 17, Cloud Run',
					href: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_PT.pdf',
				},
				{
					label: 'CV Software & Backend · EN (PDF)',
					hint: 'Python, Go, TypeScript/Node.js, PostgreSQL 17, Cloud Run',
					href: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_EN.pdf',
				},
				{
					label: 'CV Dados & Analytics · PT (PDF)',
					hint: 'SQL, migrações, BigQuery, Airflow, GCP',
					href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf',
				},
				{
					label: 'CV Dados & Analytics · EN (PDF)',
					hint: 'SQL migrations, BigQuery, Airflow, GCP',
					href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf',
				},
				{
					label: 'CV Soluções de IA · PT (PDF)',
					hint: 'Agentes, MCP/HITL, PostgreSQL 17, Cloud Run',
					href: '/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf',
				},
				{
					label: 'CV Soluções de IA · EN (PDF)',
					hint: 'AI workflows, MCP/HITL, PostgreSQL 17, Cloud Run',
					href: '/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf',
				},
			],
		},
		footer: {
			location: 'São Carlos, SP · UTC-3',
			education: 'UNIVESP · Eng. Computação (2025–2030)',
			languages: 'PT Nativo · EN Fluente (EFSET)',
			rights: '© 2026 Alexandre Constancio',
		},
		palette: {
			placeholder: 'Ir para página, projeto, ensaio, CV ou alternar tema…',
			noResults: 'Nenhum item encontrado.',
			pages: 'Navegação',
			projects: 'Projetos & ADRs',
			essays: 'Ensaios',
			cvs: 'Currículos (PDF)',
			actions: 'Controles',
			switchLang: 'Switch language to English (EN)',
			switchTheme: 'Alternar modo claro / azul-noite',
			hint: '↑↓ mover · ↵ abrir · esc fechar',
		},
		error: {
			title: 'Página não encontrada.',
			body: 'não está disponível nesta rota.',
			back: 'Voltar ao perfil',
		},
	},
	en: {
		meta: {
			title: 'Alexandre Constancio — Software Engineer (Backend, Data & AI)',
			description:
				'Technical profile, production experience, stack, and projects by Alexandre Constancio — 5 years in software engineering, Python, Go, TypeScript/Node.js, SQL/PostgreSQL, and AI systems.',
		},
		nav: {
			home: 'Profile',
			projects: 'Projects',
			essays: 'Essays',
		},
		actions: {
			exploreSystems: 'Explore projects',
			downloadCv: 'Download CV',
			openPalette: 'Search',
			toggleTheme: 'Toggle light/dark theme',
			language: 'Language',
			menu: 'Menu',
			close: 'Close',
			copy: 'Copy',
			copied: 'Copied',
			reset: 'Reset',
			backToEssays: 'Back to essays',
			readEssay: 'Read essay',
			inspectAdr: 'Open architecture',
			collapseAdr: 'Collapse',
			allProjects: 'View all projects',
			allEssays: 'View all essays',
		},
		home: {
			location: 'São Carlos, SP · UTC-3 · Remote Brazil / International',
			name: 'Alexandre Constancio',
			thesis:
				'Software Engineer & Developer — Backend, Data & AI Systems.',
			lede:
				'Five years in production building systems where schema, API, pipeline, and interface share one explicit contract. From leading web/mobile product delivery (Node.js/React/GCP) at ManejeBem (4–8 devs, TOP ONE award) to migrating 100+ SQL Server ERPs at EasyDental and architecting multi-tenant PostgreSQL 17 systems, Python/Go/TypeScript services, and auditable AI workflows.',
			matrixTitle: 'Focus by track · select to inspect proof & CV',
			matrixProofLabel: 'Production proof',
			matrixStackLabel: 'Core stack',
			matrixProjectsLink: 'Inspect architecture in projects',
			tracks: [
				{
					id: 'software',
					label: 'Software & APIs',
					roleTitle: 'Backend, Full-Stack & Cloud Systems',
					scope:
						'Services, APIs, and state-driven interfaces where business rules, relational schemas, and automated tests stay coupled.',
					proof:
						'Scrum Master for web/mobile SaaS products (Node.js, React, React Native) at ManejeBem; multi-tenant PostgreSQL 17 RLS, Cloud Run, Go/Python, and SvelteKit systems in production.',
					stack: ['Python / FastAPI', 'TypeScript / Node.js', 'Go', 'PostgreSQL 17', 'SvelteKit / React', 'Docker / Cloud Run'],
					cvLabel: 'CV Software · EN (PDF)',
					cvHref: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_EN.pdf',
					altCvLabel: 'PT version',
					altCvHref: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_PT.pdf',
					projectsHref: '/projetos',
				},
				{
					id: 'data',
					label: 'Data & SQL',
					roleTitle: 'Data Engineering, Analytics & Migrations',
					scope:
						'Ingestion pipelines, dimensional modeling, cleansing, and financial reconciliation for trustworthy production data.',
					proof:
						'End-to-end migration of 100+ legacy SQL Server databases at EasyDental with 100% referential integrity; BigQuery, Airflow, and Power BI pipelines at ManejeBem.',
					stack: ['PostgreSQL / T-SQL', 'Google BigQuery', 'Apache Airflow', 'Python (Pandas)', 'Dimensional Modeling', 'Power BI / DAX'],
					cvLabel: 'CV Data · EN (PDF)',
					cvHref: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf',
					altCvLabel: 'PT version',
					altCvHref: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf',
					projectsHref: '/projetos?lens=data',
				},
				{
					id: 'ai',
					label: 'AI & Automation',
					roleTitle: 'AI Solutions, Workflows & Human Oversight',
					scope:
						'Automating real operational workflows with LLMs under deterministic boundaries, durable memory, MCP, and verifiable human approval.',
					proof:
						'Author of Probat (anti-TOCTOU substrate in Go/Ed25519) and MAGI (agent workflow skills), plus WhatsApp Cloud API + HITL integrations.',
					stack: ['Gemini / OpenAI APIs', 'MCP & Workflows', 'RAG / Embeddings', 'HITL / Probat', 'Playwright / Pytest', 'WhatsApp Cloud API'],
					cvLabel: 'CV AI · EN (PDF)',
					cvHref: '/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf',
					altCvLabel: 'PT version',
					altCvHref: '/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf',
					projectsHref: '/projetos?lens=ai',
				},
			],
			stats: [
				{ value: '5 years', label: 'In production (software, data & cloud)' },
				{ value: '100+ ERPs', label: 'SQL Server DBs migrated with integrity' },
				{ value: '4–8 devs', label: 'Tech lead & Scrum Master (TOP ONE)' },
				{ value: 'PT · EN', label: 'Fluent English (EFSET) · Remote BR / USD' },
			],
			timelineTitle: 'Professional experience',
			toolboxTitle: 'Technical foundation',
			toolbox: [
				{
					category: 'Languages & Backend',
					items: ['Python (FastAPI, Pandas, Streamlit)', 'TypeScript / JavaScript', 'Node.js', 'Go (services & CLIs)', 'REST APIs / Webhooks / SSE', 'Linux / Bash'],
				},
				{
					category: 'Data, SQL & Pipelines',
					items: ['PostgreSQL 17 (FORCE RLS, triggers)', 'SQL Server / T-SQL', 'Google BigQuery', 'Apache Airflow', 'Relational & Dimensional Modeling', 'SQLite / JSONB / NoSQL · Power BI'],
				},
				{
					category: 'Frontend & Quality',
					items: ['SvelteKit / Svelte 5', 'React / React Native', 'Tailwind CSS', 'Pytest / Playwright / Vitest', 'State-driven interfaces', 'Accessibility & Contrast'],
				},
				{
					category: 'Cloud, Infra & AI',
					items: ['GCP (Cloud Run, Build, Serverless)', 'Docker & GitHub Actions (CI/CD)', 'LLM Workflows & Agents (Gemini / OpenAI)', 'MCP & Human Review (HITL)', 'Embeddings / RAG', 'WhatsApp Cloud API'],
				},
			],
			overflowProjectsTitle: 'Featured projects & tools',
			overflowEssaysTitle: 'Recent essays',
			educationLine:
				'B.Sc. Computer Engineering — UNIVESP (2025–2030, remote) · Portuguese Native · English Fluent (EFSET Certified)',
			contactTitle: 'Resumes & Asynchronous Contact',
			contactLede:
				'Available for full-time remote roles (BR CLT/PJ or international USD) in Software Engineering (Python/TypeScript/Go), Data / Analytics Engineering, or AI Solutions.',
			cvSectionTitle: 'Download resume by track (PDF)',
		},
		timeline: [
			{
				id: '2026',
				company: 'Independent Projects & Consulting',
				role: 'Software, Data & AI Engineer',
				period: 'JAN 2026 — PRESENT',
				location: 'Remote · São Carlos, SP',
				summary:
					'Multi-tenant PostgreSQL 17 architecture (FORCE RLS, append-only audit triggers, encrypted PII), Python/Go/TypeScript services on Cloud Run + Docker, REST/WhatsApp Cloud API integrations, and MIT tools (Probat, MAGI).',
			},
			{
				id: 'easydental',
				company: 'EasyDental',
				role: 'Data Migration & SQL Engineer',
				period: 'FEB 2025 — DEC 2025',
				location: 'São Carlos, SP',
				summary:
					'End-to-end migration of 100+ legacy SQL Server ERP databases to the cloud with 100% referential and financial integrity, T-SQL ETL pipelines, and end-user cutovers.',
			},
			{
				id: 'manejebem-lead',
				company: 'ManejeBem',
				role: 'Technical Project Lead & Data Engineer',
				period: 'FEB 2023 — MAY 2024',
				location: 'Remote · Florianópolis, SC',
				summary:
					'Scrum Master and tech lead for 4–8 devs across web and mobile SaaS products (Node.js, React, React Native); Apache Airflow pipelines on GCP feeding Python dashboards; TOP ONE award and international English presentations.',
			},
			{
				id: 'manejebem-data',
				company: 'ManejeBem',
				role: 'Data Analyst → Technology Assistant',
				period: 'AUG 2021 — FEB 2023',
				location: 'Remote · Florianópolis, SC',
				summary:
					'Analytical pipelines in Google BigQuery, Power BI / PowerQuery reporting, and field data quality protocols.',
			},
		],
		projects: {
			title: 'Projects & Tools',
			lede: 'Open-source software, multi-tenant architectures, and engineering experiments with live sandboxes and architecture records.',
			filters: {
				all: 'All',
				data: 'Data & Infra',
				ai: 'AI & Agents',
				frontend: 'Frontend & Design',
			},
			statusLabels: {
				'OPEN SOURCE': 'OPEN SOURCE',
				PRODUCAO: 'PRODUCTION',
				CONSTRUCAO: 'IN PROGRESS',
			},
			adrLabels: {
				constraint: 'Initial constraint',
				flow: 'Structural flow',
				decisions: 'Decisions & trade-offs',
				outcome: 'Outcome / status',
				humanNode: 'Human intervention',
				techNode: 'Technical layer',
				repo: 'Repository',
			},
			items: [
				{
					id: 'probat',
					lenses: ['ai', 'data'],
					status: 'OPEN SOURCE',
					title: 'Probat — Anti-TOCTOU Decision Substrate',
					subtitle: 'MIT · JCS ChallengeHash & Ed25519',
					thesis: 'A human approval is only meaningful if it cannot be replayed against a modified artifact after review.',
					constraint:
						'Concurrent updates or revoked evidence between human review (time-of-check) and execution (time-of-use) invalidate static approvals.',
					flow: [
						{ label: 'Proposal & Evidence', kind: 'tech' },
						{ label: 'ChallengeHash (JCS)', kind: 'tech' },
						{ label: 'Human Approval', kind: 'human' },
						{ label: 'Ed25519 AuditBundle', kind: 'tech' },
					],
					decisions: [
						'RFC 8785 (JCS) canonicalization + SHA-256 over artifact, args, and evidence; any drift fails closed (ErrStaleApproval).',
						'Separation of duties enforced in the substrate and offline Ed25519 verification.',
					],
					outcome: 'Published under MIT with a live browser verification sandbox below.',
					stack: ['Go', 'RFC 8785 JCS', 'Ed25519', 'SHA-256', 'HITL'],
					demo: 'probat',
					repo: 'https://github.com/aleconstancio/probat',
				},
				{
					id: 'magi',
					lenses: ['ai'],
					status: 'OPEN SOURCE',
					title: 'MAGI — Cognitive Workflow Suite for Agents',
					subtitle: 'MIT · 5-skill attention budget',
					thesis: 'Separate expansive synthesis from execution rigor using short, CI-enforced agent skills.',
					constraint:
						'Monolithic prompts dilute model attention and encourage partial patches or theatrical narration over verified execution.',
					flow: [
						{ label: 'magi (Synthesis)', kind: 'human' },
						{ label: 'tdd (Construction)', kind: 'tech' },
						{ label: 'verify (Proof)', kind: 'tech' },
						{ label: 'audit + docs', kind: 'human' },
					],
					decisions: [
						'Every SKILL.md capped under 40 lines with automated CI enforcement.',
						'Explicit cyclic workflow with verifiable exit criteria per role.',
					],
					outcome: 'Published under MIT (`npx skills add aleconstancio/magi`).',
					stack: ['Agent Skills', 'MCP', 'TDD', 'CI Gates'],
					demo: 'magi',
					repo: 'https://github.com/aleconstancio/magi',
				},
				{
					id: 'mycelium',
					lenses: ['frontend'],
					status: 'CONSTRUCAO',
					title: 'Mycelium — OKLCH & APCA Contrast Kernel',
					subtitle: 'Design Engineering · Build-time perceptual validation',
					thesis: 'Contrast and legibility should be mathematical invariants compiled into design tokens rather than manual guesses.',
					constraint:
						'Legacy WCAG 2.x ratios misjudge perceptual legibility on light technical paper and dark instrumentation surfaces.',
					flow: [
						{ label: 'OKLCH Space', kind: 'tech' },
						{ label: 'Linear sRGB Clamp', kind: 'tech' },
						{ label: 'APCA Lc Kernel', kind: 'tech' },
						{ label: 'Human Legibility', kind: 'human' },
					],
					decisions: [
						'Direct OKLCH → linear sRGB gamut clamping prior to APCA 0.1.9 luminance contrast.',
						'Interactive probe integrated to validate token pairs before release.',
					],
					outcome: 'Working kernel used to calibrate the blue-orange Unigrid palette on this site.',
					stack: ['OKLCH', 'APCA 0.1.9', 'TypeScript', 'Design Tokens'],
					demo: 'mycelium',
				},
				{
					id: 'postgres-rls',
					lenses: ['data', 'ai'],
					status: 'PRODUCAO',
					title: 'Multi-Tenant PostgreSQL 17 & HITL Workflows',
					subtitle: 'Consulting 2026 · RLS, Cloud Run & WhatsApp Cloud API',
					thesis: 'Enforce strict tenant isolation inside the database and explicit human oversight before external side effects.',
					constraint:
						'SaaS platforms handling sensitive data and external API automations cannot rely solely on application-layer WHERE filters.',
					flow: [
						{ label: 'PostgreSQL 17 FORCE RLS', kind: 'tech' },
						{ label: 'Cloud Run + Docker', kind: 'tech' },
						{ label: 'Human Review (HITL)', kind: 'human' },
						{ label: 'WhatsApp / REST API', kind: 'tech' },
					],
					decisions: [
						'Tenant isolation via FORCE ROW LEVEL SECURITY, append-only SQL audit triggers, and encrypted PII.',
						'Containerized Google Cloud Run deployments with deterministic validation pipelines and CI/CD.',
					],
					outcome: 'Production services with immutable audit trails and explicit human commit boundaries.',
					stack: ['PostgreSQL 17', 'RLS', 'Cloud Run', 'Docker', 'WhatsApp Cloud API'],
				},
				{
					id: 'forge',
					lenses: ['frontend'],
					status: 'PRODUCAO',
					title: 'Forge — Editorial Studio & Live Contour Topography',
					subtitle: 'SvelteKit 2, Svelte 5, Orthographic Three.js & Unigrid',
					thesis: 'Replace heavy portfolios with a static bilingual architecture pairing isolated WebGL instrumentation and Tufte essays.',
					constraint:
						'WebGL scenes often degrade initial load and bleed across typography when mounted outside strict layout cells.',
					flow: [
						{ label: 'SvelteKit Static + Tailwind', kind: 'tech' },
						{ label: 'Lazy Three.js + Isolines', kind: 'tech' },
						{ label: 'Live Cursor Slice', kind: 'human' },
						{ label: 'Tufte Essays + PDF CV', kind: 'tech' },
					],
					decisions: [
						'Orthographic projection, live marching-squares isolines, IntersectionObserver pause, and reduced-motion SVG fallback.',
						'No-dip #forge-stage view transitions and zero external runtime APIs.',
					],
					outcome: 'Published on GitHub Pages with full TypeScript check and Playwright verification.',
					stack: ['Svelte 5', 'SvelteKit', 'TypeScript', 'Three.js', 'Playwright'],
					repo: 'https://github.com/aleconstancio/aleconstancio.github.io',
				},
			],
			magi: {
				label: 'MAGI — Interactive Cycle',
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
						enforces: 'Keep docs minimal and non-inferable; write handoffs from raw cursors and negative ledgers.',
					},
				],
				note: 'Every SKILL.md stays under 40 lines via CI.',
			},
			probat: {
				label: 'Probat — Anti-TOCTOU Sandbox',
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
				label: 'Mycelium — OKLCH & APCA Probe',
				foreground: 'Ink (Foreground)',
				background: 'Substrate (Background)',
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
				note: 'APCA Lc is computed from linear sRGB luminance after OKLCH → sRGB gamut clamping.',
			},
		},
		essays: {
			title: 'Essays',
			lede: 'Writing on data architecture, deterministic AI boundaries, interfaces as contracts, and institutional legibility.',
			axes: {
				all: 'All',
				data: 'Data & Systems',
				ai: 'AI & Agents',
				design: 'Design & Society',
			},
			minRead: 'min read',
			related: 'Connected essays',
			sidenoteTitle: 'Margin note',
			linkedSystemsTitle: 'Related projects',
			rss: 'RSS feed',
		},
		cv: {
			primaryHref: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_EN.pdf',
			variants: [
				{
					label: 'CV Software & Backend · EN (PDF)',
					hint: 'Python, Go, TypeScript/Node.js, PostgreSQL 17, Cloud Run',
					href: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_EN.pdf',
				},
				{
					label: 'CV Software & Backend · PT (PDF)',
					hint: 'Python, Go, TypeScript/Node.js, PostgreSQL 17, Cloud Run',
					href: '/dossier/AlexandreConstancio_SoftwareBackendEngineer_PT.pdf',
				},
				{
					label: 'CV Data & Analytics · EN (PDF)',
					hint: 'SQL migrations, BigQuery, Airflow, GCP',
					href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf',
				},
				{
					label: 'CV Data & Analytics · PT (PDF)',
					hint: 'SQL, migrações, BigQuery, Airflow, GCP',
					href: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf',
				},
				{
					label: 'CV AI Solutions · EN (PDF)',
					hint: 'AI workflows, MCP/HITL, PostgreSQL 17, Cloud Run',
					href: '/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf',
				},
				{
					label: 'CV AI Solutions · PT (PDF)',
					hint: 'Agentes, MCP/HITL, PostgreSQL 17, Cloud Run',
					href: '/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf',
				},
			],
		},
		footer: {
			location: 'São Carlos, SP · UTC-3',
			education: 'UNIVESP · B.Sc. Computer Engineering (2025–2030)',
			languages: 'PT Native · EN Fluent (EFSET)',
			rights: '© 2026 Alexandre Constancio',
		},
		palette: {
			placeholder: 'Jump to page, project, essay, CV, or toggle theme…',
			noResults: 'No matching items.',
			pages: 'Navigation',
			projects: 'Projects & ADRs',
			essays: 'Essays',
			cvs: 'Resumes (PDF)',
			actions: 'Controls',
			switchLang: 'Mudar idioma para Português (PT)',
			switchTheme: 'Toggle light / abyssal dark mode',
			hint: '↑↓ move · ↵ open · esc close',
		},
		error: {
			title: 'Page not found.',
			body: 'is not available at this route.',
			back: 'Back to profile',
		},
	},
}
