export type ProjectStatus =
  | 'LIVE'
  | 'UNDER DEVELOPMENT'
  | 'ON ARCHITECTURE'
  | 'PRODUCT ARCHITECTURE';

export interface ProjectItem {
  id: 'chixus' | 'looma' | 'gloweave' | 'qorvex' | 'shopspurt' | 'atlas-data-analyst' | 'vision-label-studio' | 'neural-playground' | 'prompt-arena' | 'meiter';
  name: string;
  tagline: string;
  version?: string;
  status: ProjectStatus;
  filterGroup: 'live' | 'development' | 'architecture';
  attribution: string;
  company?: string;
  publicUrl?: string;
  definition: string;
  problemSolved: string;
  problemsList?: string[];
  capabilities: string[];
  pillars?: {
    title: string;
    detail: string;
  }[];
  targetUsers?: string[];
  revenueModel?: string[];
  governanceNotes: string[];
  accentHex: string;
}

export interface MethodologyStage {
  step: string;
  title: string;
  summary: string;
  humanRole: string;
  aiRole: string;
  artifact: string;
}

export interface CapabilityCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
}

export interface EducationEntry {
  institution: string;
  location: string;
}

export interface ExecutiveProfile {
  name: string;
  initials: string;
  role: string;
  summary: string;
  hasPortrait?: boolean;
  linkedinUrl?: string;
}

export interface CoreMemberProfile {
  name: string;
  initials: string;
  role: string;
  summary: string;
  linkedinUrl?: string;
  avatarUrl?: string;
}

export interface NetworkProfile {
  name: string;
  initials: string;
  classification: string;
  building?: string;
  linkedinUrl?: string;
  description: string;
}

export interface AudienceValueItem {
  audience: string;
  focus: string;
  summary: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const HERO_PROFILE = {
  name: 'Chinaza Joseph',
  fullName: 'Chinaza Success Joseph',
  title: 'Founder & CEO',
  positioningRoles: [
    'Founder & CEO',
    'AI Systems Architecture',
    'Advanced AI Prompt Architecture',
    'Multi-Model Orchestration',
    'Human-in-the-Loop (HITL) Systems',
    'AI-Driven Product Architecture & Technical Problem-Solving',
  ],
  focusLine:
    'AI Systems Architecture · Advanced AI Prompt Architecture · Multi-Model Orchestration · HITL Systems',
  intro:
    'I architect intelligent AI systems, coordinate multi-model orchestration pipelines with Human-in-the-Loop accountability, and translate complex technical problems into working, resilient software products.',
  company: 'CHIXUS Systems',
  mailtoHref: 'mailto:chinazajoseph952@gmail.com',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/chinazasuccess437-cloud',
      handle: '@chinazasuccess437-cloud',
    },
    {
      label: 'X',
      href: 'https://x.com/Chinazajos10',
      handle: '@Chinazajos10',
    },
    {
      label: 'Medium',
      href: 'https://medium.com/@chinazasuccess437',
      handle: '@chinazasuccess437',
    },
    {
      label: 'Lounge AI',
      href: 'https://ai.lounge.ai/@chinazasuccess437-cloud',
      handle: '@chinazasuccess437-cloud',
    },
    {
      label: 'CHIXUS Channel',
      href: 'https://whatsapp.com/channel/0029Vb93GeTIyPtaaXnK7P3A',
      handle: 'CHIXUS WhatsApp Channel',
    },
    {
      label: 'Quora',
      href: 'https://quora.com/profile/Chinaza-Joseph-12?ch=3&oid=3217569627&share=cfb174a4&srid=5MSZgu&target_type=user',
      handle: 'Chinaza Joseph',
    },
  ],
};

export const EXPERTISE_LIST: string[] = [
  'AI Systems Architecture & Integration',
  'Advanced AI Prompt Architecture',
  'Multi-Model Orchestration',
  'Human-in-the-Loop (HITL) Architecture',
  'AI-Driven Product Architecture & Technical Problem-Solving',
  'Full-Stack Web Application Development',
  'Backend Systems & API Architecture',
  'Offline-Capable Application Architecture',
];

export const AUDIENCE_VALUE_PROPOSITIONS: AudienceValueItem[] = [
  {
    audience: 'For Investors & Venture Evaluators',
    focus: 'Execution Clarity & Stage Honesty',
    summary:
      'Separates live platforms (CHIXUS, Looma, Meiter, Atlas Data Analyst, Vision Label Studio, Neural Playground, Prompt Arena) from active builds (Gloweave) and architectural systems (Qorvex, ShopSpurt™)—pairing founder product direction with disciplined scope and clear problem framing.',
  },
  {
    audience: 'For Hiring Managers & Engineering Leads',
    focus: 'Systems Ownership Beyond Code Generation',
    summary:
      'Brings architecture-first rigor across AI prompt hierarchies, Multi-Model Orchestration, Human-in-the-Loop verification gates, full-stack web delivery, and resilient API boundaries.',
  },
  {
    audience: 'For Clients, Founders & Collaborators',
    focus: 'Structured Technical Problem-Solving',
    summary:
      'Applies a seven-stage engineering workflow to transform ambiguous product challenges into deterministic system topologies, schema-enforced AI workflows, and responsive web applications.',
  },
];

export const EDUCATION_LIST: EducationEntry[] = [
  {
    institution: 'Corner Stone Preparation School (C.S.P.S)',
    location: 'Benin City',
  },
  {
    institution: 'Ekwe Secondary School',
    location: 'Imo state',
  },
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: '01',
    title: 'Problem Definition & Product Vision',
    summary:
      'Isolate the core real-world friction, define explicit system boundaries, and separate validated requirements from premature assumptions.',
    humanRole: 'Domain framing, constraint discovery, and product scope decisions.',
    aiRole: 'Rapid domain exploration and edge-case surfacing under strict framing.',
    artifact: 'Product Vision & Scope Specification',
  },
  {
    step: '02',
    title: 'Architectural Reasoning & System Design',
    summary:
      'Design data entities, state boundaries, API contracts, failure paths, and online-first or offline-capable persistence models before implementation.',
    humanRole: 'System topology decisions, trade-off evaluation, and invariant selection.',
    aiRole: 'Schema stress-testing and alternative pattern comparison.',
    artifact: 'System Topology & Interface Contracts',
  },
  {
    step: '03',
    title: 'Multi-Model Research & Comparison',
    summary:
      'Benchmark and assign specialized models to distinct reasoning, synthesis, verification, and generation tasks rather than relying on a single monolithic prompt.',
    humanRole: 'Evaluation rubric design and model-to-task routing.',
    aiRole: 'Parallel reasoning paths and comparative output generation.',
    artifact: 'Model Routing & Verification Matrix',
  },
  {
    step: '04',
    title: 'Advanced Prompt Engineering',
    summary:
      'Construct deterministic system instructions, structured context windows, role constraints, and schema-enforced output contracts.',
    humanRole: 'Instruction hierarchy authoring and guardrail calibration.',
    aiRole: 'Structured execution within explicit semantic boundaries.',
    artifact: 'Versioned Prompt Architecture & Guardrails',
  },
  {
    step: '05',
    title: 'AI-Assisted Implementation',
    summary:
      'Translate verified architectural blueprints into modular frontend, backend, and integration codebases through tightly scoped AI-assisted synthesis.',
    humanRole: 'Module decomposition, review direction, and integration stewardship.',
    aiRole: 'Accelerated component and service implementation inside typed contracts.',
    artifact: 'Modular Production Codebase',
  },
  {
    step: '06',
    title: 'Testing, Debugging & Validation',
    summary:
      'Verify type safety, runtime edge cases, responsiveness, accessibility, and real-world failure recovery across target environments.',
    humanRole: 'Root-cause diagnosis, verification criteria, and acceptance gates.',
    aiRole: 'Regression reproduction and targeted diagnostic analysis.',
    artifact: 'Verified Build & Validation Checklist',
  },
  {
    step: '07',
    title: 'Human Oversight & Architectural Decision-Making',
    summary:
      'Maintain continuous Human-in-the-Loop accountability so final judgment, truthfulness, security, and release readiness never defer blindly to automation.',
    humanRole: 'Final architectural sign-off and production accountability.',
    aiRole: 'Decision-support telemetry and structured option synthesis.',
    artifact: 'HITL Release & Governance Sign-Off',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chixus',
    name: 'CHIXUS',
    tagline: 'AI-Assisted Hardware Diagnostics & Industrial Intelligence Platform',
    version: 'v1.29.0',
    status: 'LIVE',
    filterGroup: 'live',
    attribution: 'Chinaza Joseph and Stephen Oni',
    company: 'CHIXUS Systems',
    publicUrl: 'https://chixus.vercel.app',
    definition:
      'CHIXUS is an AI-assisted hardware diagnostics and industrial intelligence platform designed to help users inspect equipment, understand technical faults and access structured diagnostic guidance.',
    problemSolved:
      'Field technicians and equipment operators often face opaque hardware faults without immediate structured diagnostic pathways connecting visual inspection with guided technical reasoning.',
    capabilities: [
      'Online-first visual equipment inspection workflow',
      'AI-assisted fault reasoning and structured diagnostic guidance',
      'Organized technical problem-solving steps for hardware assessment',
      'Responsive web application delivery deployed for active inspection',
    ],
    governanceNotes: [
      'CHIXUS is currently an online-first product; it is not presented as an offline-first application.',
      'Planned future capabilities are intentionally excluded from operational claims.',
    ],
    accentHex: '#35D6E8',
  },
  {
    id: 'looma',
    name: 'Looma',
    tagline: 'AI-Assisted Motion & Interface Design Studio',
    version: 'v2.5',
    status: 'LIVE',
    filterGroup: 'live',
    attribution: 'Chinaza Joseph',
    publicUrl: 'https://looma-plum.vercel.app',
    definition:
      'Looma is an AI-assisted design studio for creating, customizing and exporting logo animations, interface states, motion experiences, responsive layouts and reusable UI components.',
    problemSolved:
      'Developers and product designers frequently struggle to bridge static brand marks and production-ready motion states, responsive layouts, and exportable UI primitives in one coherent studio.',
    capabilities: [
      'Logo animation authoring, customization, and export workflows',
      'Interactive interface state and motion experience composition',
      'Responsive layout exploration and reusable UI component generation',
      'Developer-ready visual assets crafted for direct application integration',
    ],
    governanceNotes: [
      'Built independently by Chinaza Joseph and currently live at v2.5.',
    ],
    accentHex: '#35D6E8',
  },
  {
    id: 'gloweave',
    name: 'Gloweave',
    tagline: 'Global Problem-Discovery & Solution-Matching Platform',
    status: 'UNDER DEVELOPMENT',
    filterGroup: 'development',
    attribution: 'Chinaza Joseph and Emmanuel Bempong',
    definition:
      'Gloweave is a global problem-discovery and solution-matching platform designed to uncover real-world problems, analyse supporting evidence, identify existing solutions and connect problems with relevant startups, researchers and innovators.',
    problemSolved:
      'High-signal real-world problems, supporting evidence, existing startups, and structured solutions live in disconnected silos without an evidence-disciplined verification boundary.',
    capabilities: [
      'Core workflow: Discover → Match → Solve',
      'AI-assisted problem discovery and supporting evidence analysis',
      'Strict entity separation across Problems, Startups, Structured Solutions, and Community Discussions',
      'Independent human verification decoupled from AI coverage percentages',
    ],
    governanceNotes: [
      'Currently under active development and not presented as launched.',
      'AI coverage percentages are explicitly treated as analytical signals—never proof of successful solutions.',
      'Human verification remains an independent layer.',
    ],
    accentHex: '#8B70FF',
  },
  {
    id: 'qorvex',
    name: 'Qorvex',
    tagline: 'Independent Technology Platform Initiative',
    status: 'ON ARCHITECTURE',
    filterGroup: 'architecture',
    attribution: 'Architected by Chinaza Joseph',
    company: 'CHIXUS',
    definition:
      'Qorvex is an independent technology initiative owned by CHIXUS, intended to operate as a separate technology platform.',
    problemSolved:
      'Establishes a dedicated, isolated architectural foundation for an independent platform initiative separate from existing product lines.',
    capabilities: [
      'Foundational platform boundary definition',
      'Independent system architecture owned by CHIXUS',
      'Modular separation from sibling CHIXUS Systems ventures',
    ],
    governanceNotes: [
      'Currently at the architecture stage—not presented as a launched or operational application.',
      'Unconfirmed runtime features are intentionally omitted.',
    ],
    accentHex: '#B8C5D6',
  },
  {
    id: 'shopspurt',
    name: 'ShopSpurt™',
    tagline: 'Multi-Channel Social Commerce Super-App & Financial Trust Architecture',
    status: 'PRODUCT ARCHITECTURE',
    filterGroup: 'architecture',
    attribution: 'Engineered by CHIXUS Systems',
    company: 'CHIXUS Systems',
    definition:
      'ShopSpurt™ is a multi-channel social commerce super-app and financial trust layer engineered by CHIXUS Systems that turns everyday social media interactions and direct chats directly into verified, escrow-protected purchases.',
    problemSolved:
      'Millions of merchants and buyers trade daily across Instagram, TikTok, WhatsApp, Facebook and X, yet the buying journey remains fragmented and lacks reliable transaction trust.',
    problemsList: [
      'Zero Built-In Trust: Buyers fear paying upfront to unverified social accounts.',
      'Fragmented Tools: Sellers juggle multiple applications for listings, messages, shipping, foreign exchange, payments and receipts.',
      'Platform Lock-In and Regional Gaps: Native social checkout systems remain unavailable or restricted across many emerging markets.',
    ],
    capabilities: [
      'Multi-Channel Social Broadcasting with AI-assisted copy & hashtag optimization',
      'Real-Time Conversational Commerce (messaging, voice notes, WebRTC video inspection)',
      'In-Chat Dynamic Invoicing — SELL OUT workflow inside live chat threads',
      'Proposed Double-Entry Escrow Vault & conditional payout architecture',
      'Tiered Merchant Trust Verification (Gold, Silver, Blue), audits & GPS proximity context',
    ],
    pillars: [
      {
        title: 'Multi-Channel Social Broadcasting & AI Growth',
        detail:
          'Publish product listings across supported social platforms with AI-assisted copy and hashtag optimization.',
      },
      {
        title: 'Real-Time Conversational Commerce',
        detail:
          'Integrated messaging, voice notes and WebRTC video calls for buyer-seller communication and product inspection.',
      },
      {
        title: 'In-Chat Dynamic Invoicing — SELL OUT Workflow',
        detail:
          'Create itemized invoices directly inside chat conversations without breaking buyer momentum.',
      },
      {
        title: 'Double-Entry Escrow Vault & Payments Vision',
        detail:
          'Proposed financial architecture involving protected buyer funds and conditional seller payouts after confirmed delivery, alongside a broader product vision for P2P transfers, local bank payouts, 4-digit PIN and biometric security, and multi-currency FX support.',
      },
      {
        title: 'Trust & Proximity Verification',
        detail:
          'Tiered merchant verification badges (Gold, Silver and Blue), audit processes and GPS proximity information.',
      },
    ],
    targetUsers: [
      'Home-based social sellers',
      'MSMEs',
      'Wholesalers and B2B distributors',
      'Enterprise retail brands',
      'Everyday online shoppers',
    ],
    revenueModel: [
      'Escrow transaction micro-fees',
      'AI and broadcasting SaaS subscriptions',
      'Merchant verification audit fees',
      'Cross-border foreign exchange conversion margins',
    ],
    governanceNotes: [
      'Presented strictly as a product architecture and business vision—not a currently operational financial service.',
      'Payment partnerships, escrow custody, bank payouts, biometric systems, and platform integrations are architectural designs, not live operational claims.',
    ],
    accentHex: '#35D6E8',
  },
  {
    id: 'atlas-data-analyst',
    name: 'Atlas Data Analyst',
    tagline: 'Local-First Data Analysis & Classical Machine-Learning Workspace',
    status: 'LIVE',
    filterGroup: 'live',
    attribution: 'Built by Chinaza Joseph',
    publicUrl: 'https://atlas-data-analyst.vercel.app',
    definition:
      'Atlas Data Analyst is a browser-based data-science workspace for inspecting CSV datasets, profiling data quality, exploring statistical relationships and evaluating a compact classical machine-learning model.',
    problemSolved:
      'Analysing raw datasets often requires several disconnected tools, while data quality issues and model evaluation assumptions can remain difficult to inspect.',
    capabilities: [
      'Local browser-based CSV parsing and data-quality profiling',
      'Missing-value, duplicate-row, constant-column and potential outlier checks',
      'Pearson and Spearman correlation analysis',
      'Single-feature linear regression with deterministic holdout evaluation',
      'Exportable JSON analysis reports with methodology and model metrics',
    ],
    governanceNotes: [
      'CSV data is processed locally in the browser and is not sent to an application server.',
      'Uses transparent statistical calculations and a compact classical ML model, not an LLM or general AutoML system.',
      'Correlation and outlier flags are analytical signals, not proof of causation or data errors.',
    ],
    accentHex: '#6D9EFF',
  },
  {
    id: 'vision-label-studio',
    name: 'Vision Label Studio',
    tagline: 'Browser-Based Computer-Vision Annotation & Object Detection Workspace',
    status: 'LIVE',
    filterGroup: 'live',
    attribution: 'Built by Chinaza Joseph',
    publicUrl: 'https://vision-label-studio.vercel.app',
    definition:
      'Vision Label Studio is a browser-based workspace that combines pretrained object detection with editable image annotations, manual bounding boxes and dataset export formats.',
    problemSolved:
      'Preparing image datasets requires a workflow for generating initial labels, correcting them manually, reviewing annotation quality and exporting consistent formats.',
    capabilities: [
      'In-browser image loading and pretrained COCO-SSD Lite MobileNet detection',
      'Editable model-generated bounding boxes and class labels',
      'Manual box drawing, custom classes and undo',
      'Confidence filtering and annotation provenance tracking',
      'Annotation checks for bounds, overlap and very small boxes',
      'Export to native JSON, COCO detection JSON and YOLO label formats',
    ],
    governanceNotes: [
      'The pretrained detector runs in the browser; this project does not train or fine-tune the detection model.',
      'The first detection run requires internet access to retrieve model weights.',
      'General object detection may miss specialist defects; confidence scores require human review.',
      'YOLO support is label-format export, not YOLO inference or training; segmentation masks are not generated.',
    ],
    accentHex: '#9B83FF',
  },
  {
    id: 'neural-playground',
    name: 'Neural Playground',
    tagline: 'Interactive Neural-Network Learning & Experimentation Lab',
    status: 'LIVE',
    filterGroup: 'live',
    attribution: 'Built by Chinaza Joseph',
    publicUrl: 'https://neural-playground-one.vercel.app',
    definition:
      'Neural Playground is an interactive browser-based learning lab that trains a small neural network to classify a synthetic XOR dataset and exposes the training configuration and evaluation results.',
    problemSolved:
      'Neural-network concepts can be difficult to understand without a compact, interactive environment that makes training choices and evaluation metrics observable.',
    capabilities: [
      'Two-feature neural network with a four-unit tanh hidden layer and sigmoid output',
      'Hand-implemented backpropagation with binary cross-entropy',
      'Selectable Adam and stochastic-gradient-descent optimizers',
      'Configurable learning rate and training epochs',
      'Repeatable synthetic data and deterministic train/holdout split',
      'Training and holdout metrics, confusion counts and JSON experiment export',
    ],
    governanceNotes: [
      'Uses a synthetic XOR dataset for educational experiments.',
      'Holdout evaluation is not a substitute for cross-validation or representative real-world testing.',
      'Results demonstrate the configured experiment and do not establish real-world model generalization.',
    ],
    accentHex: '#43C6A5',
  },
  {
    id: 'prompt-arena',
    name: 'Prompt Arena',
    tagline: 'Prompt Engineering, Comparison & AI Guardrail Design Workspace',
    status: 'LIVE',
    filterGroup: 'live',
    attribution: 'Built by Chinaza Joseph',
    publicUrl: 'https://prompt-arena-seven.vercel.app',
    definition:
      'Prompt Arena is a browser-based prompt engineering workspace for comparing prompt structures, refining rough instructions and drafting AI application guardrail specifications.',
    problemSolved:
      'Prompt development is often informal and difficult to compare consistently, while application guardrail requirements can be scattered or left undocumented.',
    capabilities: [
      'Side-by-side prompt comparison using structural scoring signals',
      'Multi-topic prompt benchmarking with score stability summaries',
      'Prompt refinement templates for coding, image, video, writing, audio and general workflows',
      'Editable AI application guardrail specifications',
      'Prompt response phrase-coverage checks against user-defined criteria',
      'Installable Progressive Web App with an offline app-shell fallback',
    ],
    governanceNotes: [
      'Prompt scores are structural heuristics, not measurements of model intelligence or output quality.',
      'Prompt refinement and guardrail drafting use deterministic local templates and do not call an LLM.',
      'Generated guardrail documents are design aids; critical controls must be implemented and tested in trusted application code.',
    ],
    accentHex: '#F0A35E',
  },
  {
    id: 'meiter',
    name: 'Meiter',
    tagline: 'AI-Powered X Presence, Engagement & Content Operations',
    status: 'LIVE',
    filterGroup: 'live',
    attribution: 'Built by Chinaza Joseph',
    publicUrl: 'https://meiter.vercel.app',
    definition:
      'Meiter is an AI-assisted workspace for managing an X presence, developing posts and replies, organizing publishing schedules, reviewing engagement, and using personal knowledge to ground Qorvex-generated content.',
    problemSolved:
      'Managing a consistent presence on X can involve disconnected workflows for content drafting, replies, scheduling, performance review, and keeping AI-generated content aligned with the account owner’s own knowledge.',
    capabilities: [
      'X account connection and profile-aware workspace',
      'AI-assisted post and reply drafting',
      'Human approval workflow before publishing',
      'Post and thread management with scheduling',
      'Engagement and analytics workspace',
      'Personal Knowledge Engine for user-provided context',
    ],
    governanceNotes: [
      'Publishing is controlled through explicit human approval rather than unreviewed automatic posting.',
      'AI content is intended to be grounded in knowledge supplied by the individual account owner.',
    ],
    accentHex: '#8B9CFF',
  },
];

export const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    id: 'ai-systems',
    title: 'AI Systems Architecture & Integration',
    subtitle: 'Intelligent Workflows & Integration',
    description:
      'Designing end-to-end intelligent systems, model integration pipelines, structured state boundaries, and deterministic AI workflows aligned with real product constraints.',
    focusAreas: [
      'AI Systems Architecture & Integration',
      'Structured Output & Schema Contracts',
      'Evidence-Bounded Reasoning Pipelines',
    ],
  },
  {
    id: 'multi-model',
    title: 'Multi-Model Orchestration',
    subtitle: 'Coordinated Specialized Intelligence',
    description:
      'Coordinating distinct AI models for specialized reasoning, comparative research, synthesis, and implementation tasks—matching model strengths to each stage of the system.',
    focusAreas: [
      'Multi-Model Research & Comparison',
      'Specialized Model Task Routing',
      'Cross-Model Verification & Synthesis',
    ],
  },
  {
    id: 'prompt-architecture',
    title: 'Advanced AI Prompt Architecture',
    subtitle: 'Precision Instruction Systems',
    description:
      'Engineering layered system instructions, context hierarchies, anti-hallucination constraints, and repeatable model interaction protocols.',
    focusAreas: [
      'System Prompt Hierarchies',
      'Semantic Guardrails & Grounding',
      'Task-Specific Context Framing',
    ],
  },
  {
    id: 'hitl',
    title: 'Human-in-the-Loop (HITL) Architecture',
    subtitle: 'Accountability & Controlled Execution',
    description:
      'Preserving independent human verification, architectural judgment, validation gates, and explicit accountability across every automated decision boundary.',
    focusAreas: [
      'Independent Human Verification Gates',
      'Controlled AI Execution Loops',
      'Architectural Review & Sign-Off',
    ],
  },
  {
    id: 'app-architecture',
    title: 'Application, Backend & Offline-Capable Architecture',
    subtitle: 'Web, APIs & Resilient Systems',
    description:
      'Designing full-stack web applications, backend systems, resilient API architectures, and offline-capable application architectures alongside product direction.',
    focusAreas: [
      'Backend Systems & API Architecture',
      'Offline-Capable Application Architecture',
      'Product Architecture & Technical Direction',
    ],
  },
  {
    id: 'web-development',
    title: 'Full-Stack Web Application Development',
    subtitle: 'Interactive Digital Experiences',
    description:
      'Translating complex technical narratives and product architectures into fast, responsive, accessible, and visually distinctive websites and web applications.',
    focusAreas: [
      'Full-Stack Web Application Development',
      'Responsive Multi-Viewport Engineering',
      'Performance & Accessibility Optimization',
    ],
  },
];

export const EXECUTIVE_LEADERSHIP: ExecutiveProfile[] = [
  {
    name: 'Chioma Joseph',
    initials: 'CJ',
    role: 'COO',
    summary: 'Operations & Logistics Specialist overseeing operational delivery and structure.',
  },
  {
    name: 'Chinaza Success Joseph',
    initials: 'CSJ',
    role: 'Founder & CEO',
    summary:
      'Architects intelligent systems, multi-model orchestration pipelines, and resilient applications across CHIXUS Systems.',
    hasPortrait: true,
    linkedinUrl: 'https://www.linkedin.com/in/chinaza-joseph-6b26053ab',
  },
];

export const TEAM_ATTRIBUTIONS = [
  {
    project: 'CHIXUS',
    contributors: 'Chinaza Joseph and Stephen Oni',
    context: 'CHIXUS Systems',
    roleDetail: 'Co-built online-first hardware diagnostics and industrial intelligence platform.',
  },
  {
    project: 'Looma',
    contributors: 'Chinaza Joseph',
    context: 'Solo Venture',
    roleDetail: 'Independently built AI-assisted motion and UI design studio.',
  },
  {
    project: 'Gloweave',
    contributors: 'Chinaza Joseph and Emmanuel Bempong',
    context: 'Under Development',
    roleDetail: 'Co-building problem-discovery, evidence analysis, and solution-matching platform.',
  },
  {
    project: 'Qorvex',
    contributors: 'Architected by Chinaza Joseph',
    context: 'Owned by CHIXUS',
    roleDetail: 'Lead systems architecture for independent technology platform initiative.',
  },
  {
    project: 'ShopSpurt™',
    contributors: 'Engineered by CHIXUS Systems',
    context: 'CHIXUS Systems',
    roleDetail: 'Multi-channel social commerce and financial trust layer product architecture.',
  },
];

export const CORE_ENGINEERING_MEMBERS: CoreMemberProfile[] = [
  {
    name: 'Stephen Oni',
    initials: 'SO',
    role: 'CHIXUS Development Team',
    summary: 'Collaborating with Chinaza Joseph on the CHIXUS platform.',
    linkedinUrl: 'https://www.linkedin.com/in/stephen-omololu',
    avatarUrl: 'https://avatars.githubusercontent.com/u/250673594?v=4',
  },
  {
    name: 'Emmanuel Bempong',
    initials: 'EB',
    role: 'Gloweave Development Team',
    summary: 'Collaborating with Chinaza Joseph on the Gloweave platform.',
    linkedinUrl: 'https://www.linkedin.com/in/emmanuel-bempong-83813422b',
  },
];

export const PROFESSIONAL_NETWORK: NetworkProfile[] = [
  {
    name: 'James Freeborn',
    initials: 'JF',
    classification: 'Professional Connection',
    linkedinUrl: 'https://www.linkedin.com/in/james-freeborn-242332239',
    description:
      'Technical discussions and exchanges around software development, engineering and AI systems.',
  },
  {
    name: 'Alexander Kapitulsky',
    initials: 'AK',
    classification: 'Technical Advisor · Industrial Engineering & AI Systems',
    linkedinUrl: 'https://www.linkedin.com/in/kapitulsky',
    description:
      'Provides advisory perspective on industrial engineering, inspection workflows, AI systems architecture and human oversight. His involvement is advisory rather than an active operational role.',
  },
  {
    name: 'Ikenna Joseph',
    initials: 'IJ',
    classification: 'Senior Technical Manager · 25+ Years of Technical Experience',
    description:
      'Brings more than 25 years of technical experience and senior technical-management perspective. Listed in the professional network, not the executive leadership team.',
  },
  {
    name: 'Richard',
    initials: 'R',
    classification: 'Technical Mentor & Professional Connection',
    description:
      "Provides informal technical guidance, product strategy discussions and entrepreneurial perspectives, including feedback on CHIXUS's technical direction and MVP approach.",
  },
  {
    name: 'Yiğit Emir Karadağ',
    initials: 'YEK',
    classification: 'Co-Founder & CTO of Clarantica',
    building: 'Tempest',
    linkedinUrl: 'https://www.linkedin.com/in/yigit-emir',
    description:
      'Exchanges ideas about product growth, feedback and respective products. He has also reviewed CHIXUS and complimented its UI.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'multi-model-orchestration',
    category: 'Orchestration',
    question: 'How does Multi-Model Orchestration differ from relying on a single AI model?',
    answer:
      'Single-model workflows force one model to handle domain research, edge-case critique, structural formatting, and verification simultaneously. Multi-Model Orchestration assigns specialized models to distinct cognitive stages—pairing fast reasoning models for synthesis, deep analysis models for trade-off auditing, and explicit comparison matrices before code or product artifacts are finalized.',
  },
  {
    id: 'hitl-architecture',
    category: 'Governance',
    question: 'What role does Human-in-the-Loop (HITL) Architecture play in production systems?',
    answer:
      'HITL Architecture treats AI output as bounded assistance rather than autonomous authority. Every system includes explicit human verification gates—such as decoupling AI problem-coverage metrics from solution validation in Gloweave, or enforcing schema review and architectural sign-off prior to release.',
  },
  {
    id: 'prompt-architecture',
    category: 'Prompt Engineering',
    question: 'What makes Advanced AI Prompt Architecture deterministic enough for real products?',
    answer:
      'Rather than writing ad-hoc conversational prompts, prompt architecture defines layered system instructions, strict entity definitions, explicit negative constraints, and schema-enforced output contracts. Context windows are structured so models operate inside verifiable boundaries with minimal hallucination drift.',
  },
  {
    id: 'online-vs-offline',
    category: 'Infrastructure',
    question: 'How do you decide between online-first and offline-capable application architectures?',
    answer:
      'Infrastructure follows real operating conditions. CHIXUS is engineered as an online-first industrial diagnostics platform where live cloud inference drives inspection guidance, whereas emerging-market workflows often require local state persistence, optimistic synchronization queues, and resilient API boundaries that survive unstable connectivity.',
  },
  {
    id: 'lifecycle-stages',
    category: 'Delivery',
    question: 'How do initiatives progress from architectural blueprint to live release?',
    answer:
      'Every venture follows a transparent seven-stage engineering sequence: Problem Definition, System Topology Design, Multi-Model Benchmarking, Prompt Architecture, Modular Implementation, Validation, and HITL Sign-Off. This clarity separates live production platforms (CHIXUS, Looma, Meiter, Atlas Data Analyst, Vision Label Studio, Neural Playground, Prompt Arena) from active builds (Gloweave) and pure architecture stages (Qorvex, ShopSpurt™).',
  },
  {
    id: 'consulting-engagement',
    category: 'Collaboration',
    question: 'How can teams collaborate with Chinaza Joseph on AI systems or product architecture?',
    answer:
      'Engagements span AI systems architecture and integration, multi-model pipeline design, advanced prompt system authoring, full-stack web application direction, and technical MVP scoping. Reach out directly via the Email icon or connected social profiles in the Contact section to start a technical conversation.',
  },
];

