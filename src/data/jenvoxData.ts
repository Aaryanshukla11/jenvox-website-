export type PageId =
  | 'home'
  | 'about'
  | 'solutions'
  | 'brands'
  | 'products'
  | 'blog'
  | 'contact'

export interface MetricItem {
  value: string
  label: string
}

export interface PillarItem {
  id: string
  iconName: 'eye' | 'target' | 'layers'
  title: string
  description: string
}

export interface SolutionItem {
  id: string
  iconName: 'code' | 'box' | 'database' | 'zap' | 'cloud' | 'chart'
  title: string
  shortDesc: string
  fullDesc: string
  projectType: string
  accent: string
  deliverables: string[]
  stack: string[]
}

export interface ZentraProductItem {
  id: 'orbit' | 'forge' | 'canvas' | 'flow' | 'works'
  name: string
  tagline: string
  accent: string
  secondaryAccent: string
  surfaceTint: string
  borderTint: string
  glowRgba: string
  category: string
  status: string
  overview: string
  highlights: string[]
}

export interface BlogPostItem {
  id: string
  tag: string
  readTime: string
  date: string
  title: string
  excerpt: string
  accent: string
  body: string[]
}

export const CHAPTER_TABS: { id: PageId; code: string; label: string }[] = [
  { id: 'home', code: '01', label: 'Home' },
  { id: 'about', code: '02', label: 'About' },
  { id: 'solutions', code: '03', label: 'Solutions' },
  { id: 'brands', code: '04', label: 'Brands' },
  { id: 'products', code: '05', label: 'ZENTRA' },
  { id: 'contact', code: '06', label: 'Contact' },
]

export const HOME_METRICS: MetricItem[] = [
  { value: '25+', label: 'Projects Delivered' },
  { value: '10+', label: 'Industries' },
  { value: '100%', label: 'Client Focused' },
  { value: '1', label: 'Unified Ecosystem' },
]

export const ABOUT_PILLARS: PillarItem[] = [
  {
    id: 'vision',
    iconName: 'eye',
    title: 'Our Vision',
    description: 'Build technology that augments human potential.',
  },
  {
    id: 'mission',
    iconName: 'target',
    title: 'Our Mission',
    description: 'Create innovative, reliable and accessible solutions.',
  },
  {
    id: 'approach',
    iconName: 'layers',
    title: 'Our Approach',
    description: 'Product thinking, engineering excellence and real-world impact.',
  },
]

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    id: 'custom-software',
    iconName: 'code',
    title: 'Custom Software Development',
    shortDesc: 'Web, desktop and enterprise solutions built for your needs.',
    fullDesc:
      'End-to-end architecture and engineering of resilient web applications, cross-platform desktop software, and bespoke enterprise portals tailored around your exact operational workflows.',
    projectType: 'Custom Software Development',
    accent: '#a5b4fc',
    deliverables: [
      'Full-stack web & SaaS platforms',
      'Cross-platform desktop applications',
      'API ecosystems & third-party integrations',
      'Design systems & performance optimization',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Rust'],
  },
  {
    id: 'ai-agentic',
    iconName: 'box',
    title: 'AI & Agentic Systems',
    shortDesc: 'Autonomous agents, AI tools and domain-specific automation.',
    fullDesc:
      'Multi-agent orchestration, tool-calling autonomous assistants, RAG knowledge bases, and domain-tuned AI copilots designed with strict guardrails and observable execution.',
    projectType: 'AI & Agentic Systems',
    accent: '#a855f7',
    deliverables: [
      'Multi-agent autonomous workflows',
      'Enterprise RAG & semantic search',
      'Custom copilot interfaces & tool pipelines',
      'Evaluation harnesses & latency tuning',
    ],
    stack: ['Python', 'LangGraph', 'OpenAI / Gemini', 'Vector DBs', 'FastAPI'],
  },
  {
    id: 'ai-infrastructure',
    iconName: 'database',
    title: 'AI Infrastructure',
    shortDesc: 'Model routing, deployment, and managed AI services.',
    fullDesc:
      'Production-grade AI gateway architecture featuring intelligent multi-model routing, automatic fallbacks, token cost governance, GPU cluster serving, and low-latency edge inference.',
    projectType: 'AI Infrastructure',
    accent: '#818cf8',
    deliverables: [
      'Multi-provider LLM gateways & fallback routing',
      'Self-hosted open-weight model deployment',
      'Rate-limiting, telemetry & cost attribution',
      'High-throughput async inference queues',
    ],
    stack: ['vLLM', 'Kubernetes', 'Docker', 'Redis', 'Prometheus', 'Triton'],
  },
  {
    id: 'business-automation',
    iconName: 'zap',
    title: 'Business Automation',
    shortDesc: 'Workflow, document and Excel automation at scale.',
    fullDesc:
      'Eliminate repetitive manual bottlenecks across finance, operations, and reporting with automated document parsing, intelligent spreadsheet pipelines, and cross-app orchestration.',
    projectType: 'Business Automation',
    accent: '#c084fc',
    deliverables: [
      'Automated PDF, invoice & OCR extraction',
      'Excel & ERP reconciliation pipelines',
      'CRM & internal ops workflow triggers',
      'Zero-touch scheduled reporting engines',
    ],
    stack: ['Python', 'Playwright', 'n8n', 'OpenPyXL', 'Webhooks', 'Queue Workers'],
  },
  {
    id: 'cloud-devops',
    iconName: 'cloud',
    title: 'Cloud & DevOps',
    shortDesc: 'Scalable, secure and cost-optimized infrastructure.',
    fullDesc:
      'Infrastructure-as-Code environments engineered for high availability, automated CI/CD release velocity, zero-downtime deployments, and disciplined cloud cost control.',
    projectType: 'Cloud & DevOps',
    accent: '#60a5fa',
    deliverables: [
      'Terraform & reproducible cloud provisioning',
      'Zero-downtime CI/CD delivery pipelines',
      'Security hardening, IAM & secrets management',
      'Observability, alerting & auto-scaling',
    ],
    stack: ['AWS', 'GCP', 'Terraform', 'GitHub Actions', 'Docker', 'Cloudflare'],
  },
  {
    id: 'data-intelligence',
    iconName: 'chart',
    title: 'Data & Intelligence',
    shortDesc: 'Data pipelines, analytics and decision systems.',
    fullDesc:
      'Unified ETL/ELT pipelines, real-time streaming analytics, executive KPI cockpits, and predictive decision models that convert fragmented operational data into clarity.',
    projectType: 'Data & Intelligence',
    accent: '#34d399',
    deliverables: [
      'Automated ETL / ELT data warehouses',
      'Real-time operational telemetry dashboards',
      'Forecasting & anomaly detection models',
      'Data quality & lineage governance',
    ],
    stack: ['DuckDB', 'ClickHouse', 'dbt', 'Apache Kafka', 'Python', 'React'],
  },
]

export const ZENTRA_PRODUCTS: ZentraProductItem[] = [
  {
    id: 'orbit',
    name: 'ORBIT',
    tagline: 'Your digital world in sync.',
    accent: '#2575db',
    secondaryAccent: '#163c7a',
    surfaceTint: 'linear-gradient(155deg, rgba(226, 238, 255, 0.94) 0%, rgba(255, 255, 255, 0.9) 70%)',
    borderTint: 'rgba(37, 117, 219, 0.28)',
    glowRgba: 'rgba(37, 117, 219, 0.22)',
    category: 'Workspace & Cloud Sync',
    status: 'Core Platform',
    overview:
      'ORBIT unifies files, sessions, devices, and team knowledge streams into a single low-latency synchronization fabric so every workspace stays effortlessly aligned.',
    highlights: [
      'Instant cross-device workspace continuity',
      'Encrypted real-time state & asset sync',
      'Unified search across apps and cloud drives',
    ],
  },
  {
    id: 'forge',
    name: 'FORGE',
    tagline: 'Build without limits.',
    accent: '#e85d24',
    secondaryAccent: '#b83c10',
    surfaceTint: 'linear-gradient(155deg, rgba(255, 238, 229, 0.94) 0%, rgba(255, 255, 255, 0.9) 70%)',
    borderTint: 'rgba(232, 93, 36, 0.28)',
    glowRgba: 'rgba(232, 93, 36, 0.2)',
    category: 'Developer & AI Builder',
    status: 'Active Suite',
    overview:
      'FORGE is an accelerated creation engine for developers and technical teams to scaffold, test, and ship full-stack software and AI automations in record time.',
    highlights: [
      'Composable architecture & code generation',
      'Instant sandbox previews and CI checks',
      'Native AI agent & API workflow wiring',
    ],
  },
  {
    id: 'canvas',
    name: 'CANVAS',
    tagline: 'Ideas into images.',
    accent: '#318862',
    secondaryAccent: '#1f5e42',
    surfaceTint: 'linear-gradient(155deg, rgba(230, 246, 238, 0.94) 0%, rgba(255, 255, 255, 0.9) 70%)',
    borderTint: 'rgba(49, 136, 98, 0.28)',
    glowRgba: 'rgba(49, 136, 98, 0.2)',
    category: 'Visual & Creative Studio',
    status: 'Creative Engine',
    overview:
      'CANVAS transforms rough concepts, briefs, and brand guidelines into high-craft visual assets, interface mockups, and cohesive design systems.',
    highlights: [
      'Prompt-to-visual spatial studio',
      'Brand-consistent style & palette lock',
      'Vector, 3D surface & high-res exports',
    ],
  },
  {
    id: 'flow',
    name: 'FLOW',
    tagline: 'Turn ideas into motion.',
    accent: '#7868e6',
    secondaryAccent: '#463b96',
    surfaceTint: 'linear-gradient(155deg, rgba(238, 235, 255, 0.94) 0%, rgba(255, 255, 255, 0.9) 70%)',
    borderTint: 'rgba(120, 104, 230, 0.3)',
    glowRgba: 'rgba(120, 104, 230, 0.22)',
    category: 'Motion & Automation Pipeline',
    status: 'Next-Gen Studio',
    overview:
      'FLOW bridges dynamic visual storytelling and event-driven automation—helping teams animate prototypes, render interactive sequences, and chain automated triggers.',
    highlights: [
      'Timeline & node-based motion orchestration',
      'Real-time WebGL & video sequence export',
      'Event triggers linked across ZENTRA apps',
    ],
  },
  {
    id: 'works',
    name: 'WORKS',
    tagline: 'A smarter way to work.',
    accent: '#e5ac39',
    secondaryAccent: '#b97e14',
    surfaceTint: 'linear-gradient(155deg, rgba(254, 245, 224, 0.94) 0%, rgba(255, 255, 255, 0.9) 70%)',
    borderTint: 'rgba(229, 172, 57, 0.32)',
    glowRgba: 'rgba(229, 172, 57, 0.22)',
    category: 'Intelligent Productivity OS',
    status: 'Unified Suite',
    overview:
      'WORKS brings tasks, intelligent documents, meeting synthesis, and automated follow-ups together into a calm, high-velocity operating environment for modern teams.',
    highlights: [
      'AI-assisted docs, sprints & decision logs',
      'Automated spreadsheet & report drafting',
      'Deep integration with ORBIT & FORGE',
    ],
  },
]

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'agentic-systems-at-scale',
    tag: 'AI Architecture',
    readTime: '6 min read',
    date: 'Nov 2026',
    title: 'Designing Deterministic Guardrails for Autonomous Agentic Systems',
    excerpt:
      'How JENVOX engineers reliable multi-agent pipelines with structured tool contracts, model routing, and verifiable checkpoints.',
    accent: '#e05600',
    body: [
      'Autonomous agents become transformative in production only when unpredictability is replaced by deterministic boundaries. At JENVOX Internals LLP, we separate reasoning loops from execution contracts so every tool invocation is schema-validated, observable, and recoverable.',
      'By pairing fast frontier router models with specialized execution workers, enterprise workflows achieve sub-second decision latency while maintaining strict audit trails across finance, operations, and document pipelines.',
      'Our internal AI Infrastructure layer powers this pattern across client deployments and forms the backbone of the ZENTRA ecosystem.',
    ],
  },
  {
    id: 'inside-zentra-ecosystem',
    tag: 'Ecosystem',
    readTime: '4 min read',
    date: 'Oct 2026',
    title: 'Inside ZENTRA: Unifying Creation, Motion, Sync, and Work',
    excerpt:
      'Why we structured five focused products—ORBIT, FORGE, CANVAS, FLOW, and WORKS—around one shared intelligence fabric.',
    accent: '#3b82f6',
    body: [
      'Modern teams switch between dozens of disconnected tools just to move a single concept from ideation to production. ZENTRA was conceived to eliminate that friction without collapsing everything into a bloated monolith.',
      'Each ZENTRA product stays sharply focused on its craft—ORBIT for sync, FORGE for building, CANVAS for visual creation, FLOW for motion, and WORKS for daily operations—while sharing identity, context, and automation primitives underneath.',
    ],
  },
  {
    id: 'zero-friction-automation',
    tag: 'Automation',
    readTime: '5 min read',
    date: 'Sep 2026',
    title: 'From Messy Spreadsheets to Self-Healing Document & Excel Pipelines',
    excerpt:
      'Practical engineering lessons from automating high-volume financial reconciliation and enterprise reporting workflows.',
    accent: '#10b981',
    body: [
      'Most enterprise bottlenecks still live inside multi-tab Excel workbooks, scanned PDFs, and manual email handoffs. Replacing them requires empathy for existing business rules combined with rigorous validation.',
      'Our Business Automation practice builds resilient ingestion layers that validate anomalies automatically, reconcile multi-source schemas, and deliver clean executive outputs without disrupting existing teams.',
    ],
  },
]

export const CONTACT_INFO = {
  email: 'hello@jenvox.in',
  phone: '+91 98765 43210',
  location: 'Gurugram, Haryana, India',
  projectTypes: [
    'Custom Software Development',
    'AI & Agentic Systems',
    'AI Infrastructure',
    'Business Automation',
    'Cloud & DevOps',
    'Data & Intelligence',
    'ZENTRA Product Inquiry',
    'Partnership / General',
  ],
}
