import type { EssayAxis } from './essays'

export type Lang = 'en' | 'pt'
export type ProjectLens = 'all' | 'data' | 'fullstack' | 'ai'
export type MaturityState = 'PESQUISA' | 'ARQUITETURA' | 'CONSTRUCAO' | 'PRODUCAO'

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

export interface FlowNode {
	label: string
	kind: 'tech' | 'human'
}

export interface ProjectRecord {
	id: string
	layer: 'production' | 'lab'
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
		stats: Metric[]
		layersTitle: string
		layers: { layer: string; title: string; body: string }[]
		timelineTitle: string
		overflowProjectsTitle: string
		overflowEssaysTitle: string
		educationLine: string
		contactTitle: string
		contactLede: string
	}
	projects: {
		title: string
		lede: string
		filters: Record<ProjectLens, string>
		productionTitle: string
		productionLede: string
		labTitle: string
		labLede: string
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
			title: 'Alexandre Constancio — Sistemas Sócio-Técnicos, Dados & IA Auditável',
			description:
				'Perfil técnico, registros de decisão arquitetural (ADRs) e ensaios de Alexandre Constancio — teoria social, Product Ownership, engenharia de dados/SQL e software fullstack.',
		},
		nav: {
			home: 'Perfil',
			projects: 'Projetos',
			essays: 'Ensaios',
		},
		actions: {
			exploreSystems: 'Explorar sistemas',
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
			inspectAdr: 'Abrir ADR',
			collapseAdr: 'Recolher ADR',
			allProjects: 'Ver todos os projetos',
			allEssays: 'Ver todos os ensaios',
		},
		home: {
			location: 'SÃO CARLOS, SP · UTC-3 · REMOTO BR / INTERNACIONAL',
			name: 'Alexandre Constancio',
			thesis:
				'Sistemas sócio-técnicos da leitura institucional ao código auditável — unindo teoria social, Product Ownership, engenharia de dados e software fullstack.',
			lede:
				'Quatro anos em produção migrando 100+ bases de ERPs SQL Server na EasyDental, estruturando pipelines BigQuery e Airflow na ManejeBem (Prêmio TOP ONE) e arquitetando sistemas PostgreSQL 17 e fluxos de IA com revisão humana.',
			stats: [
				{ value: '4+ anos', label: 'Em produção (dados, SQL e software)' },
				{ value: '100+ bases', label: 'ERPs SQL Server migrados com integridade' },
				{ value: '4–8 devs', label: 'Liderança como Scrum Master (TOP ONE)' },
				{ value: 'UNIVESP', label: 'Eng. da Computação (2025–2030)' },
			],
			layersTitle: 'Quatro camadas de uma mesma disciplina',
			layers: [
				{
					layer: '01 · TEORIA SOCIAL',
					title: 'Incentivos e fricções',
					body: 'A sociologia lê onde instituições falham, quem absorve o risco e qual informação precisa permanecer legível.',
				},
				{
					layer: '02 · PRODUCT OWNERSHIP',
					title: 'Escopo e fronteira',
					body: 'Delimita o problema real, negocia restrições com stakeholders e define critérios verificáveis de entrega.',
				},
				{
					layer: '03 · DADOS & SQL',
					title: 'Verdade relacional',
					body: 'Formaliza regras de negócio em esquemas auditáveis, migrações T-SQL, BigQuery, Airflow e PostgreSQL RLS.',
				},
				{
					layer: '04 · FULLSTACK & IA',
					title: 'Interface utilizável',
					body: 'Materializa o contrato em APIs, interfaces acessíveis e gates de aprovação humana em fluxos com LLMs.',
				},
			],
			timelineTitle: 'Trajetória em produção',
			overflowProjectsTitle: 'Sistemas em destaque',
			overflowEssaysTitle: 'Ensaios recentes',
			educationLine:
				'Bacharelado em Engenharia da Computação — UNIVESP (Ago 2025 – Dez 2030, remoto) · Português Nativo · Inglês Fluente (EFSET Certified)',
			contactTitle: 'Contato assíncrono',
			contactLede:
				'Disponível para posição fixa remota em Engenharia de Dados / Analytics ou Soluções de IA, e consultoria PJ sob escopo.',
		},
		timeline: [
			{
				id: '2026',
				company: 'Consultoria Independente',
				role: 'Engenheiro de Dados & Soluções de IA',
				period: 'JAN 2026 — ATUAL',
				location: 'Remoto · São Carlos, SP',
				summary:
					'Arquitetura PostgreSQL 17 multi-tenant (FORCE RLS, triggers append-only, PII cifrada), Cloud Run com Docker, integrações REST/WhatsApp Cloud API e ferramentas MIT (MAGI, Probat).',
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
					'Pipelines Apache Airflow na GCP integrados a dashboards Python (Pandas, Streamlit); Scrum Master de 4–8 devs; Prêmio TOP ONE e apresentações internacionais em inglês.',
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
			title: 'Sistemas & Laboratório',
			lede: 'Registros de decisão arquitetural (ADRs) de entregas validadas em produção e iniciativas de P&D em curso.',
			filters: {
				all: 'Todos',
				data: 'Dados e SQL',
				fullstack: 'Fullstack e Produto',
				ai: 'Sistemas de IA',
			},
			productionTitle: 'Sistemas em Produção',
			productionLede: 'Migrações relacionais, pipelines de dados e serviços multi-tenant validados sob carga real.',
			labTitle: 'Laboratório e Gestação (P&D)',
			labLede: 'Ferramentas e substratos em desenvolvimento ativo com tese de produto e decisões de arquitetura abertas.',
			adrLabels: {
				constraint: 'Restrição inicial',
				flow: 'Fluxo estrutural',
				decisions: 'Decisões & trade-offs',
				outcome: 'Resultado / hipótese',
				humanNode: 'Intervenção humana',
				techNode: 'Camada técnica',
				repo: 'Repositório',
			},
			items: [
				{
					id: 'easydental-erp',
					layer: 'production',
					lenses: ['data'],
					status: 'PRODUCAO',
					title: 'Migração em Escala de ERPs SQL Server',
					subtitle: 'EasyDental · 100+ bases clínicas e fiscais para nuvem',
					thesis: 'Padronizar décadas de esquemas legados heterogêneos sem perda financeira ou interrupção operacional.',
					constraint:
						'Cada clínica operava variantes locais de Microsoft SQL Server com regras implícitas de cliente, títulos vencidos e registros fiscais sem margem para rollback.',
					flow: [
						{ label: 'SQL Server Local', kind: 'tech' },
						{ label: 'ETL & Saneamento T-SQL', kind: 'tech' },
						{ label: 'Validação & Cutover', kind: 'human' },
						{ label: 'Nuvem & Dashboards', kind: 'tech' },
					],
					decisions: [
						'Pipelines de reconciliação determinística em T-SQL antes da carga final, rejeitando divergências contábeis na origem.',
						'Protocolo de cutover assistido com centenas de usuários finais para validar saldos e agendamentos ao vivo.',
					],
					outcome: '100+ bases migradas com 100% de integridade referencial e financeira preservada.',
					stack: ['SQL Server', 'T-SQL', 'ETL', 'Reconciliação', 'Cutover'],
				},
				{
					id: 'manejebem-gcp',
					layer: 'production',
					lenses: ['data', 'fullstack'],
					status: 'PRODUCAO',
					title: 'Pipelines Socioambientais na GCP & Liderança de Squad',
					subtitle: 'ManejeBem · BigQuery, Airflow, Python & Scrum',
					thesis: 'Transformar dados heterogêneos de campo em indicadores auditáveis de impacto para parceiros nacionais e internacionais.',
					constraint:
						'Coleta em campo sujeita a falhas de conectividade e latência no processamento de bases geográficas e painéis operacionais.',
					flow: [
						{ label: 'Coleta em Campo', kind: 'human' },
						{ label: 'Airflow + BigQuery', kind: 'tech' },
						{ label: 'Python / Power BI', kind: 'tech' },
						{ label: 'Fóruns Técnicos (EN)', kind: 'human' },
					],
					decisions: [
						'Orquestração de DAGs no Apache Airflow na GCP alimentando dashboards interativos em Python (Pandas, Streamlit) e Power BI.',
						'Protocolos de validação na entrada que reduziram falhas de ingestão antes de atingir a camada analítica.',
					],
					outcome: 'Redução de latência nos indicadores de campo, liderança de 4–8 devs e Prêmio TOP ONE de inovação.',
					stack: ['BigQuery', 'Apache Airflow', 'GCP', 'Python', 'Power BI', 'Scrum'],
				},
				{
					id: 'postgres-rls',
					layer: 'production',
					lenses: ['data', 'fullstack', 'ai'],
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
					id: 'probat',
					layer: 'lab',
					lenses: ['ai', 'data'],
					status: 'PRODUCAO',
					title: 'Probat — Substrato de Decisão Anti-TOCTOU',
					subtitle: 'Open-source MIT · ChallengeHash JCS & Ed25519',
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
					layer: 'lab',
					lenses: ['ai', 'fullstack'],
					status: 'PRODUCAO',
					title: 'MAGI — Suíte de Fluxo Cognitivo para Agentes',
					subtitle: 'Open-source MIT · Orçamento de atenção em 5 skills',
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
					layer: 'lab',
					lenses: ['fullstack'],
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
					outcome: 'Kernel funcional validado na construção da paleta azul-laranja deste site.',
					stack: ['OKLCH', 'APCA 0.1.9', 'TypeScript', 'Design Tokens'],
					demo: 'mycelium',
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
			title: 'Teoria & Campo',
			lede: 'Ensaios sobre sistemas sócio-técnicos, legibilidade institucional, arquitetura de dados e fronteiras determinísticas.',
			axes: {
				all: 'Todos',
				systems: 'Sistemas e Dados',
				product: 'Produto e Organizações',
				theory: 'Teoria Social e Sociologia',
			},
			minRead: 'min de leitura',
			related: 'Ensaios conectados',
			sidenoteTitle: 'Notas marginais & lastro',
			linkedSystemsTitle: 'Materializado em código',
			rss: 'Feed RSS',
		},
		cv: {
			primaryHref: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf',
			variants: [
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
			title: 'Alexandre Constancio — Socio-Technical Systems, Data & Auditable AI',
			description:
				'Technical profile, architecture decision records (ADRs), and essays by Alexandre Constancio — social theory, Product Ownership, data/SQL engineering, and fullstack software.',
		},
		nav: {
			home: 'Profile',
			projects: 'Projects',
			essays: 'Essays',
		},
		actions: {
			exploreSystems: 'Explore systems',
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
			inspectAdr: 'Open ADR',
			collapseAdr: 'Collapse ADR',
			allProjects: 'View all projects',
			allEssays: 'View all essays',
		},
		home: {
			location: 'SÃO CARLOS, SP · UTC-3 · REMOTE BRAZIL / INTERNATIONAL',
			name: 'Alexandre Constancio',
			thesis:
				'Socio-technical systems from institutional reading to auditable code — connecting social theory, Product Ownership, data engineering, and fullstack software.',
			lede:
				'Four years in production migrating 100+ SQL Server ERP databases at EasyDental, building BigQuery and Airflow pipelines at ManejeBem (TOP ONE award), and architecting PostgreSQL 17 and human-in-the-loop AI workflows.',
			stats: [
				{ value: '4+ years', label: 'In production (data, SQL & software)' },
				{ value: '100+ DBs', label: 'SQL Server ERPs migrated with integrity' },
				{ value: '4–8 devs', label: 'Led as Scrum Master (TOP ONE)' },
				{ value: 'UNIVESP', label: 'B.Sc. Computer Engineering (2025–2030)' },
			],
			layersTitle: 'Four consecutive layers of one discipline',
			layers: [
				{
					layer: '01 · SOCIAL THEORY',
					title: 'Incentives & friction',
					body: 'Sociology reads where institutions break, who absorbs operational risk, and which facts must remain legible.',
				},
				{
					layer: '02 · PRODUCT OWNERSHIP',
					title: 'Scope & boundary',
					body: 'Frames the real problem, negotiates constraints with stakeholders, and sets verifiable delivery criteria.',
				},
				{
					layer: '03 · DATA & SQL',
					title: 'Relational truth',
					body: 'Formalizes business rules into auditable schemas, T-SQL migrations, BigQuery, Airflow, and PostgreSQL RLS.',
				},
				{
					layer: '04 · FULLSTACK & AI',
					title: 'Usable interface',
					body: 'Materializes the contract into APIs, accessible interfaces, and explicit human approval gates for LLM workflows.',
				},
			],
			timelineTitle: 'Production track record',
			overflowProjectsTitle: 'Selected systems',
			overflowEssaysTitle: 'Recent essays',
			educationLine:
				'B.Sc. in Computer Engineering — UNIVESP (Aug 2025 – Dec 2030, remote) · Portuguese Native · English Fluent (EFSET Certified)',
			contactTitle: 'Asynchronous contact',
			contactLede:
				'Available for full-time remote roles in Data / Analytics Engineering or AI Solutions, plus scoped PJ engagements.',
		},
		timeline: [
			{
				id: '2026',
				company: 'Independent Consulting',
				role: 'Data & AI Solutions Engineer',
				period: 'JAN 2026 — PRESENT',
				location: 'Remote · São Carlos, SP',
				summary:
					'Multi-tenant PostgreSQL 17 architecture (FORCE RLS, append-only audit triggers, encrypted PII), Cloud Run with Docker, REST/WhatsApp Cloud API integrations, and MIT tools (MAGI, Probat).',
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
					'Apache Airflow pipelines on GCP feeding Python (Pandas, Streamlit) dashboards; Scrum Master for 4–8 developers; TOP ONE award and international English presentations.',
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
			title: 'Systems & Lab',
			lede: 'Architecture decision records (ADRs) for validated production systems and ongoing R&D.',
			filters: {
				all: 'All',
				data: 'Data & SQL',
				fullstack: 'Fullstack & Product',
				ai: 'AI Systems',
			},
			productionTitle: 'Production Systems',
			productionLede: 'Relational migrations, data pipelines, and multi-tenant services validated under real load.',
			labTitle: 'Laboratory & R&D',
			labLede: 'Tools and substrates under active development with explicit product theses and architecture trade-offs.',
			adrLabels: {
				constraint: 'Initial constraint',
				flow: 'Structural flow',
				decisions: 'Decisions & trade-offs',
				outcome: 'Outcome / hypothesis',
				humanNode: 'Human intervention',
				techNode: 'Technical layer',
				repo: 'Repository',
			},
			items: [
				{
					id: 'easydental-erp',
					layer: 'production',
					lenses: ['data'],
					status: 'PRODUCAO',
					title: 'At-Scale SQL Server ERP Migration',
					subtitle: 'EasyDental · 100+ clinical and fiscal databases to cloud',
					thesis: 'Normalize decades of heterogeneous legacy schemas with zero financial loss or operational downtime.',
					constraint:
						'Each clinic ran local Microsoft SQL Server variants with implicit client rules, receivables, and fiscal records leaving zero margin for rollback.',
					flow: [
						{ label: 'On-Prem SQL Server', kind: 'tech' },
						{ label: 'T-SQL ETL & Cleansing', kind: 'tech' },
						{ label: 'Cutover Validation', kind: 'human' },
						{ label: 'Cloud & Live BI', kind: 'tech' },
					],
					decisions: [
						'Deterministic T-SQL reconciliation pipelines prior to load, rejecting accounting drift at the source.',
						'Assisted cutover protocol with hundreds of end users validating balances and schedules live.',
					],
					outcome: '100+ databases migrated with 100% referential and financial integrity.',
					stack: ['SQL Server', 'T-SQL', 'ETL', 'Reconciliation', 'Cutover'],
				},
				{
					id: 'manejebem-gcp',
					layer: 'production',
					lenses: ['data', 'fullstack'],
					status: 'PRODUCAO',
					title: 'Socio-Environmental Pipelines on GCP & Squad Lead',
					subtitle: 'ManejeBem · BigQuery, Airflow, Python & Scrum',
					thesis: 'Turn heterogeneous field collection into auditable impact indicators for national and international partners.',
					constraint:
						'Field data collection suffered from intermittent connectivity and high latency across geographic datasets.',
					flow: [
						{ label: 'Field Collection', kind: 'human' },
						{ label: 'Airflow + BigQuery', kind: 'tech' },
						{ label: 'Python / Power BI', kind: 'tech' },
						{ label: 'Global Demos (EN)', kind: 'human' },
					],
					decisions: [
						'Orchestrated Apache Airflow DAGs on GCP feeding interactive Python (Pandas, Streamlit) dashboards and Power BI.',
						'Input validation protocols that reduced ingestion failures before reaching the analytical layer.',
					],
					outcome: 'Reduced field-indicator latency, led 4–8 devs as Scrum Master, and won the TOP ONE innovation award.',
					stack: ['BigQuery', 'Apache Airflow', 'GCP', 'Python', 'Power BI', 'Scrum'],
				},
				{
					id: 'postgres-rls',
					layer: 'production',
					lenses: ['data', 'fullstack', 'ai'],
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
					id: 'probat',
					layer: 'lab',
					lenses: ['ai', 'data'],
					status: 'PRODUCAO',
					title: 'Probat — Anti-TOCTOU Decision Substrate',
					subtitle: 'Open-source MIT · JCS ChallengeHash & Ed25519',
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
					layer: 'lab',
					lenses: ['ai', 'fullstack'],
					status: 'PRODUCAO',
					title: 'MAGI — Cognitive Workflow Suite for Agents',
					subtitle: 'Open-source MIT · 5-skill attention budget',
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
					layer: 'lab',
					lenses: ['fullstack'],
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
			title: 'Theory & Field',
			lede: 'Essays on socio-technical systems, institutional legibility, data architecture, and deterministic boundaries.',
			axes: {
				all: 'All',
				systems: 'Systems & Data',
				product: 'Product & Organizations',
				theory: 'Social Theory & Sociology',
			},
			minRead: 'min read',
			related: 'Connected essays',
			sidenoteTitle: 'Margin notes & grounding',
			linkedSystemsTitle: 'Materialized in code',
			rss: 'RSS feed',
		},
		cv: {
			primaryHref: '/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf',
			variants: [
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
