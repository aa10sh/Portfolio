export type ProjectCategory =
  | 'AI/ML'
  | 'Web Development'
  | 'Backend and Automation'
  | 'Other Projects';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  featured: boolean;
  flagship: boolean;
  primaryCategory: ProjectCategory;
  categories: ProjectCategory[];
  problem: string;
  whyBuilt: string;
  solutionOverview: string;
  architecture: string[];
  features: string[];
  challenges: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  mockupVariant:
    | 'cognify'
    | 'insuresense'
    | 'dealscorer'
    | 'documind'
    | 'dropout'
    | 'health'
    | 'playwright'
    | 'enose';
  highlightBadge?: string;
}

export interface TimelineEntry {
  id: string;
  type: 'experience' | 'education' | 'leadership';
  title: string;
  organization: string;
  location?: string;
  period: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export interface ServiceOffering {
  id: string;
  serviceOption:
    | 'Personal Brand Website'
    | 'Business / Marketing Website'
    | 'Business Management Application';
  title: string;
  headline: string;
  badge: string;
  problemStatement: string;
  targetCustomers: string[];
  deliverables: string[];
  ctaLabel: string;
  emphasis?: boolean;
}

export const portfolioConfig = {
  personal: {
    name: 'Adarsh Singh',
    initials: 'AS',
    shortRole: 'Software Developer & AI Systems Builder',
    headlineTitle: 'Software Developer | AI/ML Enthusiast | Technology Entrepreneur',
    heroHeadline: 'I Build Technology That Turns Ideas Into Impact.',
    heroSubheading:
      'I am a software developer focused on AI, intelligent systems, and practical digital solutions. I enjoy understanding complex business and operational problems and turning them into reliable software products.',
    brandTagline: 'From Business Problems to Digital Solutions.',
    philosophy:
      'I believe technology should solve real problems, not just demonstrate technical capabilities.',
    location: 'Ballia, Uttar Pradesh, India',
    collegeLocation: 'Sultanpur, Uttar Pradesh, India',
    email: 'adarshshahpur60@gmail.com',
    /**
     * Profile portrait stored in `public/avatar.png`.
     * Leave empty to display the monogram avatar frame instead.
     */
    avatarImage: '/avatar.png',
    /**
     * Resume PDF stored in `public/Resume_10Dec.pdf`.
     */
    resumePath: '/Resume_10Dec.pdf',
    resumeFilename: 'Adarsh_Singh_Resume.pdf',
    availabilityNote: 'Open to software roles, AI engineering, and selective client projects',
  },

  social: {
    github: 'https://github.com/aa10sh',
    githubRepositories: 'https://github.com/aa10sh?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/adarsh60/',
    x: 'https://x.com/asur_27',
  },

  contactForm: {
    /**
     * Configure a real submission endpoint in `.env` (no secrets exposed in client code):
     * - VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id
     * - or your own serverless/backend endpoint such as `/api/contact`
     * When unset, the form transparently guides the user to send via pre-filled email or copy the structured brief.
     */
    endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
    privacyNotice:
      'Your enquiry details are used solely to review your project request and reply by email. No data is sold, shared with third parties, or stored for marketing lists.',
  },

  homeCapabilities: [
    {
      id: 'web-dev',
      title: 'Custom Web Development',
      description:
        'Responsive company websites, product interfaces, and modern React + Tailwind web applications engineered for clarity, speed, and usability.',
    },
    {
      id: 'business-apps',
      title: 'Business Applications & Software',
      description:
        'Full-stack internal tools, dashboards, authentication workflows, and database-backed FastAPI systems designed around real operational processes.',
    },
    {
      id: 'ai-ml',
      title: 'AI/ML & Intelligent Applications',
      description:
        'Practical RAG document assistants, multi-agent LangGraph workflows, predictive ML pipelines, and LLM integrations built for measurable utility.',
    },
    {
      id: 'automation',
      title: 'Automation & Digital Transformation',
      description:
        'End-to-end Playwright test automation, CI/CD release pipelines, Docker containerization, and cloud deployment that cut manual overhead.',
    },
  ],

  ventureVision: {
    label: 'Early-Stage Initiative · My Technology Venture',
    title: 'Technology Should Be Accessible to Every Business.',
    homeDescription:
      'Alongside my engineering work, I am laying the groundwork for an early-stage technology-services venture focused on helping small and growing businesses adopt practical software without enterprise complexity.',
    goals: [
      'Understand everyday operational bottlenecks before recommending any software.',
      'Identify the simplest, highest-leverage technological solution for the business.',
      'Build tailored websites, dashboards, and business applications that teams actually use.',
      'Help businesses adopt digital tools smoothly without overwhelming workflows.',
      'Provide reliable, ongoing technical support and iteration as needs evolve.',
    ],
    consultancyDetails:
      'The primary objective of this early-stage initiative is hands-on technology delivery for business owners who need custom websites, operational software, or practical automation. Alongside core development services, an upcoming AI-powered business assistant is planned as a supporting layer to help business owners explore technical options, clarify requirements, and build confidence before starting a build.',
    disclaimer:
      'Currently an early-stage founder initiative — focused on transparent scoping, direct communication, and measurable delivery.',
  },

  about: {
    introParagraphs: [
      'I am a Computer Science & Engineering undergraduate at Kamla Nehru Institute of Technology (KNIT), Sultanpur (2023–2027), building at the intersection of full-stack software engineering, applied AI/ML, and automated quality engineering.',
      'My interest in technology goes beyond training models or shipping isolated code snippets. Across my internships at Alt Digital Technologies and HCLTech, as well as end-to-end systems like Cognify AI and InsureSense-AI, I have focused on how requirements, architecture, evaluation, and deployment come together to solve real problems reliably.',
      'Looking ahead, I am working toward building a technology-services venture that bridges the gap between modern software capabilities and everyday business operations—helping small and growing organizations move from manual workarounds to tailored, maintainable digital systems.',
    ],
    highlights: [
      { label: 'Education', value: 'B.Tech CSE · KNIT Sultanpur' },
      { label: 'Hackathon', value: 'Top 30 / 1,284 Teams · IIT Bhubaneswar' },
      { label: 'Problem Solving', value: '350+ DSA & 50+ MySQL Problems' },
      { label: 'Campus Impact', value: 'Placement Coordinator · 500+ Students' },
    ],
  },

  timeline: [
    {
      id: 'alt-digital',
      type: 'experience',
      title: 'QA Automation Intern',
      organization: 'Alt Digital Technologies',
      period: 'Jun 2026 – Present',
      summary:
        'Engineering automated end-to-end testing infrastructure for a production web platform.',
      bullets: [
        'Engineered end-to-end automated test coverage for a production web platform using Playwright and JavaScript.',
        'Architected a data-driven testing framework to execute parameterized tests across multiple datasets, reducing manual regression effort and expanding coverage.',
      ],
      tags: ['Playwright', 'JavaScript', 'Data-Driven Testing', 'E2E QA'],
    },
    {
      id: 'hcltech',
      type: 'experience',
      title: 'Data Science Intern',
      organization: 'HCLTech',
      period: 'Jul 2026 – Aug 2026',
      summary:
        'Applied deep learning sequence generation and validation on electronic-nose sensor time-series data.',
      bullets: [
        'Built a Transformer-based model in PyTorch to generate synthetic electronic-nose (E-Nose) time-series sensor data for Colombian coffee quality classification.',
        'Validated downstream utility by training LSTM classifiers across real, synthetic, and hybrid datasets, improving classification accuracy.',
      ],
      tags: ['PyTorch', 'Transformers', 'LSTM', 'Time-Series'],
    },
    {
      id: 'placement-coord',
      type: 'leadership',
      title: 'Placement Coordinator',
      organization: 'KNIT Sultanpur · Career Development Team',
      period: 'Campus Leadership',
      summary:
        'Leading student readiness and corporate recruitment coordination across the institute.',
      bullets: [
        'Mentoring 500+ students on technical preparation and placement readiness.',
        'Leading the Career Development team to coordinate placement drives with corporate partners.',
      ],
      tags: ['Leadership', 'Mentorship', 'Stakeholder Coordination'],
    },
    {
      id: 'gdg-knit',
      type: 'leadership',
      title: 'AI/ML Core Member',
      organization: 'Google Developer Group (GDG), KNIT Sultanpur',
      period: 'Community & Peer Learning',
      summary:
        'Contributing to hands-on AI/ML workshops, technical sessions, and peer engineering initiatives.',
      bullets: [
        'Organized and supported AI/ML workshops and knowledge-sharing sessions for campus developers.',
      ],
      tags: ['GDG', 'AI/ML Workshops', 'Community'],
    },
    {
      id: 'funtoosh',
      type: 'leadership',
      title: 'Coordinator, Funtoosh Club',
      organization: 'Literary Council, KNIT Sultanpur',
      period: 'Campus Community',
      summary:
        'Led stand-up comedy and humor sessions to strengthen community engagement and team morale.',
      bullets: [
        'Planned and hosted campus literary and comedy sessions that fostered collaboration and communication.',
      ],
      tags: ['Communication', 'Event Hosting'],
    },
    {
      id: 'knit-btech',
      type: 'education',
      title: 'B.Tech — Computer Science & Engineering',
      organization: 'Kamla Nehru Institute of Technology (KNIT), Sultanpur',
      period: '2023 – 2027',
      summary: 'Undergraduate degree focused on core computer science, software systems, and AI/ML.',
      bullets: [
        'CGPA: 8.0 / 10.0 across core CS coursework (OOP, DSA, DBMS, Operating Systems, Computer Networks).',
        'Winner at Bellatrix 2024 hackathon and Top 30 / 1,284 teams at Tech Zephyr 2025 ML Hackathon (IIT Bhubaneswar).',
      ],
      tags: ['DSA', 'DBMS', 'OS', 'Computer Networks', 'CGPA 8.0'],
    },
  ] satisfies TimelineEntry[],

  achievements: [
    {
      title: 'Top 30 / 1,284 Teams — Tech Zephyr 2025 ML Hackathon',
      detail: 'IIT Bhubaneswar · Ranked in the top 2.3% nationally.',
    },
    {
      title: 'Winner — Bellatrix 2024 Hackathon',
      detail: 'College-level hackathon for first and second year engineering students.',
    },
    {
      title: '350+ DSA & 50+ MySQL Problems Solved',
      detail: 'Consistent algorithmic problem solving across LeetCode, CodeChef, and GeeksforGeeks.',
    },
  ],

  skillGroups: [
    {
      category: 'Programming Languages',
      description: 'Core languages used for systems engineering, ML modeling, and backend services.',
      skills: ['Python', 'C++', 'JavaScript', 'SQL (MySQL)'],
    },
    {
      category: 'Frontend Development',
      description: 'Responsive interfaces, state-driven web apps, and rapid interactive dashboards.',
      skills: ['React (React 19)', 'Tailwind CSS', 'Vite', 'HTML5 & CSS3', 'Streamlit'],
    },
    {
      category: 'Backend Development',
      description: 'Typed REST APIs, schema validation, authentication, and server-side services.',
      skills: ['FastAPI', 'Pydantic', 'REST APIs', 'Uvicorn', 'Flask', 'JWT & bcrypt Auth'],
    },
    {
      category: 'AI & Machine Learning',
      description: 'End-to-end modeling, agentic orchestration, RAG pipelines, and sequence architectures.',
      skills: [
        'PyTorch (Transformers, LSTM)',
        'Scikit-learn',
        'LangGraph',
        'LangChain',
        'RAG & FAISS',
        'OpenAI API & Whisper STT',
        'NLP & NLI',
        'Tesseract OCR',
        'NumPy & Pandas',
      ],
    },
    {
      category: 'Databases',
      description: 'Relational persistence, document stores, and vector similarity search.',
      skills: ['PostgreSQL (Neon)', 'MySQL', 'MongoDB Atlas', 'SQLite', 'FAISS Vector Store'],
    },
    {
      category: 'Cloud & DevOps',
      description: 'Containerized deployments, model registries, and automated release pipelines.',
      skills: ['Docker & Docker Compose', 'AWS EC2', 'AWS ECR', 'AWS S3', 'GitHub Actions (CI/CD)', 'Nginx', 'Render'],
    },
    {
      category: 'Testing & Automation',
      description: 'Browser E2E regression suites and LLM observability/evaluation benchmarks.',
      skills: ['Playwright', 'Data-Driven E2E Testing', 'LangSmith Tracing', 'Automated LLM Evals'],
    },
    {
      category: 'Developer Tools & CS Core',
      description: 'Version control and foundational computer science principles.',
      skills: ['Git & GitHub', 'OOP', 'Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks'],
    },
  ] satisfies SkillGroup[],

  workingApproach: [
    {
      step: '01',
      title: 'Understand the Problem',
      description: 'Clarify the real-world workflow, user friction, and business constraints before writing code.',
    },
    {
      step: '02',
      title: 'Analyse Requirements',
      description: 'Separate essential functionality from nice-to-haves, defining data models, edge cases, and success criteria.',
    },
    {
      step: '03',
      title: 'Design the Solution',
      description: 'Architect modular APIs, database schemas, UI flows, and AI/ML pipelines with maintainability in mind.',
    },
    {
      step: '04',
      title: 'Develop & Integrate',
      description: 'Build clean frontend, backend, and model components incrementally with clear interfaces.',
    },
    {
      step: '05',
      title: 'Test & Validate',
      description: 'Verify reliability using Playwright E2E checks, golden eval suites, and schema validation.',
    },
    {
      step: '06',
      title: 'Deploy & Maintain',
      description: 'Containerize with Docker, automate delivery via CI/CD, monitor performance, and iterate.',
    },
  ],

  projects: [
    {
      id: 'documind-ai',
      title: 'DocuMind AI',
      subtitle: 'Multilingual Agentic RAG Document Intelligence (EN · HI · Hinglish)',
      featured: true,
      flagship: true,
      primaryCategory: 'AI/ML',
      categories: ['AI/ML', 'Web Development', 'Backend and Automation'],
      highlightBadge: 'Flagship · Live Demo',
      problem:
        'Professionals and multilingual teams waste hours searching dense PDF, DOCX, and TXT files—and existing tools rarely handle natural Hindi or Hinglish queries with verifiable page citations.',
      whyBuilt:
        'Built as a single-origin, production-hardened Retrieval-Augmented Generation platform so users can upload documents once and ask grounded text or voice questions in English, Hindi, or Hinglish.',
      solutionOverview:
        'A full-stack React 18 + TypeScript + FastAPI platform orchestrated with LangGraph and PostgreSQL (pgvector HNSW), supporting SSE streaming, editable OpenAI voice transcription, PyMuPDF + Tesseract OCR, and inline `[filename, p. N]` citations.',
      architecture: [
        'Single-origin React 18 + TypeScript SPA & FastAPI backend served from Render with HttpOnly DB-backed session cookies & CSRF protection',
        'Shared document workspace using PyMuPDF + Tesseract OCR (`eng` + `hin`), token-aware chunking, and private Supabase Storage',
        'Multilingual LangGraph RAG pipeline: Language detection (EN / HI / Hinglish) → idiom-safe query translation → 1536d OpenAI embeddings & pgvector HNSW search',
        'Hard 2,000-token input budget (`tiktoken`) + 600-token output cap with real-time SSE streaming and deterministic refusals when evidence is missing',
        '3 persistent chat threads per user with LangGraph PostgresSaver checkpoints and Map-Reduce summarization',
      ],
      features: [
        'Multilingual Q&A in English, Hindi (Devanagari), and Hinglish via text or editable voice transcripts',
        'Strict inline page citations (`[filename, p. N]`) generated only from chunks present in context',
        'Single-origin security: Argon2id hashing, SHA-256 opaque sessions, zero tokens in localStorage',
        'Live cloud deployment on Render + Supabase PostgreSQL (`pgvector`) with automated CI checks',
      ],
      challenges: [
        'Ensuring Hindi and Hinglish queries preserve technical acronyms and Devanagari script without drifting during translation or vector retrieval.',
        'Enforcing strict 2,000-token prompt budgets, cross-process job locks (`pg_try_advisory_xact_lock`), and Supavisor pooler compatibility on zero-cost infrastructure.',
      ],
      technologies: [
        'React 18',
        'TypeScript',
        'FastAPI',
        'LangGraph',
        'OpenAI API',
        'PostgreSQL (pgvector)',
        'Supabase',
        'Tesseract OCR',
        'Docker',
      ],
      githubUrl: 'https://github.com/aa10sh/Documind-AI',
      liveDemoUrl: 'https://documind-ai-v2.onrender.com/login',
      mockupVariant: 'documind',
    },
    {
      id: 'cognify-ai',
      title: 'Cognify AI',
      subtitle: 'Full-Stack Agentic AI Cognitive Recall & Evaluation Platform',
      featured: true,
      flagship: true,
      primaryCategory: 'AI/ML',
      categories: ['AI/ML', 'Web Development'],
      highlightBadge: 'Flagship · Live Demo',
      problem:
        'Passive reading creates an illusion of mastery—learners often feel familiar with dense material yet struggle to recall core ideas accurately from memory.',
      whyBuilt:
        'Built to turn passive reading into a measurable active-recall workout where AI evaluates not just an opaque score, but exactly which concepts were retained, missed, or contradicted.',
      solutionOverview:
        'A full-stack React 19 + FastAPI platform orchestrated with dual LangGraph workflows: a validated passage-generation loop and a parallel 4-agent evaluation pipeline supporting both timed Writing Recall and Whisper Voice Recall.',
      architecture: [
        'React 19 + Vite + Tailwind CSS UI (Setup, Timed Reading, Writing/Voice Recall, History, 4-Tab Inspector)',
        'FastAPI REST API with JWT HttpOnly/Bearer authentication and Neon PostgreSQL (SQLite local fallback)',
        'LangGraph Content Graph: Generate → Validate word bounds & topic coherence → Regenerate loop',
        'LangGraph Parallel Evaluation Graph: Shared OpenAI embeddings → Semantic Similarity (25%), Concept Coverage (35%), Indexed Batch NLI Faithfulness (25%), Language Coherence (15%) → Deterministic Final Evaluator',
        'LangSmith live tracing + 6-case golden eval suite enforcing latency and accuracy',
      ],
      features: [
        'Dual recall modes: timed writing editor and auto-recording microphone with OpenAI Whisper (`whisper-1`) STT',
        'Deterministic weighted scoring engine (0–100) with Strictly Grounded Strengths & Missed Concepts breakdown',
        'Background embedding pre-warming while reading and LRU embedding cache (512 items)',
        'User accounts, persistent attempt history, and Docker + Render single-link cloud deployment',
      ],
      challenges: [
        'Initial local HuggingFace NLP models took ~60–90s per evaluation; migrating to OpenAI cloud models, indexed batch NLI (returning sentence indices instead of copying text), shared embedding preparation, and Python score math reduced evaluation latency ~10x to ~5s in app flow.',
        'Resolved whole-paragraph embedding dilution and negation blind spots via sentence-aware similarity + GPT semantic concept verification, achieving 100% pass rate on the 6-case golden eval suite.',
      ],
      technologies: [
        'React 19',
        'Tailwind CSS',
        'FastAPI',
        'LangGraph',
        'OpenAI API',
        'Whisper STT',
        'Neon PostgreSQL',
        'LangSmith',
        'Docker',
      ],
      githubUrl: 'https://github.com/aa10sh/Migrated_Cognify_AI',
      liveDemoUrl: 'https://cognify-ai-oa35.onrender.com/',
      mockupVariant: 'cognify',
    },
    {
      id: 'insuresense-ai',
      title: 'InsureSense-AI',
      subtitle: 'End-to-End MLOps Vehicle Insurance Prediction Pipeline',
      featured: true,
      flagship: true,
      primaryCategory: 'Backend and Automation',
      categories: ['AI/ML', 'Backend and Automation'],
      highlightBadge: 'Flagship · AWS MLOps',
      problem:
        'Predicting customer vehicle insurance purchase likelihood requires more than a notebook model—it needs reproducible ingestion, schema checks, imbalance handling, model versioning, and automated cloud deployment.',
      whyBuilt:
        'Designed to demonstrate production-grade MLOps architecture where data ingestion, model comparison against an S3 registry, and CI/CD deployment work seamlessly together.',
      solutionOverview:
        'A modular Python + FastAPI ML system ingesting data from MongoDB Atlas, validating schemas, applying SMOTEENN resampling and RandomForest training, pushing winning models to AWS S3, and auto-deploying via Docker, AWS ECR, and GitHub Actions on EC2.',
      architecture: [
        'MongoDB Atlas ingestion layer → YAML-driven schema validation & drift/type checks',
        'Preprocessing pipeline with StandardScaler, MinMaxScaler, and SMOTEENN class imbalance handling',
        'RandomForestClassifier trainer + Model Evaluator comparing new runs against production model in AWS S3',
        'FastAPI web UI & `/train` + `/` prediction endpoints serving the production model from S3',
        'GitHub Actions CI/CD workflow building Docker images, pushing to AWS ECR, and deploying to EC2',
      ],
      features: [
        'Fully modular pipeline components (`data_ingestion`, `data_validation`, `data_transformation`, `model_trainer`, `model_evaluation`, `model_pusher`)',
        'Automated S3 model registry gate—promotes models only when evaluation metrics improve',
        'Automated CI/CD via GitHub Actions + self-hosted EC2 runner reducing manual deployment effort by ~80%',
      ],
      challenges: [
        'Handling severe class imbalance in insurance conversion datasets using SMOTEENN inside a unified preprocessing + estimator artifact.',
        'Ensuring zero-friction reproducible cloud updates by wiring AWS IAM, ECR image builds, and EC2 self-hosted deployment triggers.',
      ],
      technologies: [
        'Python',
        'Scikit-learn',
        'Imbalanced-learn',
        'FastAPI',
        'MongoDB Atlas',
        'AWS S3 / ECR / EC2',
        'Docker',
        'GitHub Actions',
      ],
      githubUrl: 'https://github.com/aa10sh/InsureSense-AI',
      mockupVariant: 'insuresense',
    },
    {
      id: 'deal-scorer',
      title: 'Deal Scorer',
      subtitle: 'Intelligent B2B Lead Prioritization Engine (ML + GPT)',
      featured: true,
      flagship: true,
      primaryCategory: 'AI/ML',
      categories: ['AI/ML', 'Web Development'],
      highlightBadge: 'Flagship · Live Demo',
      problem:
        'Traditional CRMs score sales leads with rigid rule-based points that miss behavioral intent nuances and leave sales reps guessing why a lead was prioritized.',
      whyBuilt:
        'Created to pair deterministic machine learning lead scoring with human-readable GPT-4o-mini explanations and concrete next actions for B2B sales teams.',
      solutionOverview:
        'Combines a `GradientBoostingRegressor` trained on behavioral & firmographic features with `GPT-4o-mini` reasoning inside a clean two-mode Streamlit app supporting single-lead scoring and bulk CSV pipeline ranking.',
      architecture: [
        'Synthetic 5,000-lead training pipeline (`data_gen.py`) with 80/20 train/test split and MAE validation',
        'Ordinal/categorical encoding + log-transformed traffic features fed to Scikit-learn GradientBoostingRegressor',
        'OpenAI `gpt-4o-mini` prompt layer translating scores + behavioral signals into 2-sentence explanations & actions',
        'Streamlit two-tab interface for instant manual triage and ranked bulk CSV export',
      ],
      features: [
        'Continuous 0–100 lead score mapped to HOT (70–100), WARM (40–69), and COLD (0–39) triage badges',
        'Context-aware next-step recommendations ("Call within 24h", "Send case study", "Add to nurture")',
        'Bulk CSV upload that scores hundreds of leads and exports a ranked pipeline file',
      ],
      challenges: [
        'Preventing outlier traffic values from skewing regression predictions via log transformation (`monthly_traffic_log`).',
        'Keeping LLM explanations grounded strictly in the ML score and input signals rather than inventing CRM history.',
      ],
      technologies: [
        'Python',
        'Scikit-learn',
        'GradientBoosting',
        'OpenAI GPT-4o-mini',
        'Streamlit',
        'Pandas',
        'NumPy',
      ],
      githubUrl: 'https://github.com/aa10sh/Deal_Scorer',
      liveDemoUrl: 'https://tophawksassignment-myjtwwt6tauvbjunkvckxd.streamlit.app/',
      mockupVariant: 'dealscorer',
    },
    {
      id: 'dropout-risk',
      title: 'Student Dropout Risk Prediction',
      subtitle: 'Socio-Economic & Academic Risk Classification Web App',
      featured: false,
      flagship: false,
      primaryCategory: 'AI/ML',
      categories: ['AI/ML', 'Other Projects'],
      highlightBadge: 'Live Demo',
      problem:
        'Educational institutions often identify at-risk students only after attendance collapses or exams are failed, leaving little time for early intervention.',
      whyBuilt:
        'Developed to explore how socio-economic, attendance, distance, and academic indicators can surface dropout risk early in an accessible educator-facing tool.',
      solutionOverview:
        'A Scikit-learn classification pipeline packaged with saved `LabelEncoder` and `StandardScaler` artifacts (`dropout_model_bundle.pkl`) and served via a live Streamlit web app.',
      architecture: [
        'Jupyter modeling & feature preprocessing notebook (`dropout_risk_pridction.ipynb` & `Hack_0Gravity.ipynb`)',
        'Serialized model bundle (`joblib`) preserving encoders, scalers, and classifier weights',
        'Streamlit interactive prediction interface accepting 12 numeric and categorical student attributes',
      ],
      features: [
        'Real-time risk inference across family income, attendance rate, distance to school, marks, and support indicators',
        'Consistent categorical encoding and feature scaling between training and live inference',
      ],
      challenges: [
        'Ensuring zero train-serve skew across mixed categorical and numerical features by bundling encoders and scalers in one versioned artifact.',
      ],
      technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Joblib', 'Streamlit'],
      githubUrl: 'https://github.com/aa10sh/Dropout_risk_Prediction',
      liveDemoUrl: 'https://dropoutriskprediction-ytweugqzsg8njutp2kl7lq.streamlit.app/',
      mockupVariant: 'dropout',
    },
    {
      id: 'health-report-analyzer',
      title: 'RAG-Based Health Report Analyzer',
      subtitle: 'OCR & Local LLM Medical Report Simplifier and Chatbot',
      featured: false,
      flagship: false,
      primaryCategory: 'AI/ML',
      categories: ['AI/ML'],
      problem:
        'Patients frequently receive scanned PDF lab reports packed with medical abbreviations and reference ranges that are hard to interpret.',
      whyBuilt:
        'Created to extract text from both digital and scanned lab PDFs using OCR and allow private, local LLM-powered Q&A.',
      solutionOverview:
        'Combines Tesseract OCR with LangChain and a local Ollama (`Phi-3.5`) model inside a Streamlit interface to highlight abnormal values and answer follow-up questions.',
      architecture: [
        'PDF ingestion & Tesseract OCR pipeline for scanned medical documents',
        'Abnormal biomarker summarization prompt layer',
        'Interactive chatbot backed by LangChain and local Ollama (`Phi-3.5`) inference',
      ],
      features: [
        'Supports scanned PDF health reports via OCR',
        'Automated plain-language summary of flagged/abnormal values',
        'Privacy-conscious local LLM execution via Ollama',
      ],
      challenges: [
        'Handling noisy OCR text from scanned tables so biomarker names and units remain aligned for LLM reasoning.',
      ],
      technologies: ['Python', 'Streamlit', 'Tesseract OCR', 'Ollama (Phi-3.5)', 'LangChain'],
      githubUrl: 'https://github.com/aa10sh/Health_Report_Analyzer-Chatbot',
      mockupVariant: 'health',
    },
    {
      id: 'playwright-automation',
      title: 'Playwright E2E Automation Suite',
      subtitle: 'Data-Driven End-to-End Web Testing & CI Workflow',
      featured: false,
      flagship: false,
      primaryCategory: 'Backend and Automation',
      categories: ['Backend and Automation'],
      problem:
        'Manual regression testing of multi-step web user flows is repetitive, slow, and prone to human oversight before releases.',
      whyBuilt:
        'Built alongside hands-on QA automation work to structure maintainable Playwright E2E suites with CI integration.',
      solutionOverview:
        'A `@playwright/test` JavaScript automation repository organized into `e2e/` and `tests/` suites with `playwright.config.js` and `.github/` CI workflow definitions.',
      architecture: [
        '`playwright.config.js` configuring browser runners, test directories, and execution settings',
        'Modular `e2e/` and `tests/` suites covering functional UI assertions',
        'GitHub Actions workflow integration under `.github/` for automated test runs',
      ],
      features: [
        'Automated headless browser verification using `@playwright/test`',
        'Parameterized and structured test organization for repeatable regression checks',
      ],
      challenges: [
        'Designing resilient selectors and wait strategies that avoid flaky failures across dynamic web UIs.',
      ],
      technologies: ['JavaScript', 'Playwright', 'Node.js', 'GitHub Actions'],
      githubUrl: 'https://github.com/aa10sh/PLAYWRIGHT_AUTOMATION',
      mockupVariant: 'playwright',
    },
    {
      id: 'hcltech-enose',
      title: 'E-Nose Synthetic Time-Series Generation',
      subtitle: 'HCLTech Data Science Internship · Transformer + LSTM Study',
      featured: false,
      flagship: false,
      primaryCategory: 'Other Projects',
      categories: ['Other Projects', 'AI/ML'],
      highlightBadge: 'Internship Research',
      problem:
        'Electronic-nose (E-Nose) sensor datasets for Colombian coffee quality classification often have limited sample sizes, constraining classifier generalization.',
      whyBuilt:
        'Developed during the HCLTech Data Science Internship to evaluate whether Transformer-generated synthetic sensor sequences can augment real training data.',
      solutionOverview:
        'Explores multi-channel time-series sensor distributions (`EDA_E_Nose.ipynb`), trains a PyTorch Transformer generator for synthetic sequences, and benchmarks downstream LSTM classifiers on real, synthetic, and hybrid splits.',
      architecture: [
        'Exploratory time-series sensor analysis and preprocessing in Python',
        'PyTorch Transformer-based synthetic time-series generator',
        'Downstream LSTM classification benchmark comparing Real vs. Synthetic vs. Hybrid datasets',
      ],
      features: [
        'Multi-sensor time-series EDA and distribution analysis',
        'Downstream utility validation proving hybrid dataset accuracy gains',
      ],
      challenges: [
        'Preserving temporal cross-channel correlations in synthetic E-Nose waveforms so downstream LSTM classifiers benefit rather than overfit.',
      ],
      technologies: ['Python', 'PyTorch', 'Transformers', 'LSTM', 'Jupyter Notebook', 'Time-Series'],
      githubUrl: 'https://github.com/aa10sh/HCLTech-Internship',
      mockupVariant: 'enose',
    },
  ] satisfies ProjectItem[],

  services: [
    {
      id: 'personal-brand',
      serviceOption: 'Personal Brand Website',
      title: 'Personal Brand Websites',
      badge: '01 · Personal Digital Identity',
      headline: 'Your Work Deserves a Strong Digital Identity.',
      problemStatement:
        'Many people are doing valuable work, yet their professional presence stays scattered across social platforms. A dedicated website gives visitors one clear place to understand your journey, achievements, contributions, and contact details.',
      targetCustomers: [
        'Social workers & community leaders',
        'Public personalities',
        'Independent professionals & consultants',
        'Speakers & trainers',
        'Artists & creators',
        'Anyone building a credible personal identity',
      ],
      deliverables: [
        'Professional personal portfolio websites',
        'Personal brand websites',
        'Biography & journey pages',
        'Achievement & contribution showcases',
        'Media & publication sections',
        'Event & activity galleries',
        'Contact & enquiry forms',
        'Blog & article sections',
        'Resume & profile download features',
      ],
      ctaLabel: "Let's Build Your Digital Identity",
    },
    {
      id: 'business-marketing',
      serviceOption: 'Business / Marketing Website',
      title: 'Business & Marketing Websites',
      badge: '02 · Visibility & Customer Enquiries',
      headline: 'Make Your Business Visible. Make It Memorable.',
      problemStatement:
        'Many businesses have a strong product or service but lack a reliable online home. Customers struggle to verify offerings, facilities, location, or contact details—costing trust and daily enquiries.',
      targetCustomers: [
        'Private schools & coaching centres',
        'Hotels & restaurants',
        'Media studios',
        'Local retailers & real estate',
        'Manufacturers & distributors',
        'Professional service providers',
      ],
      deliverables: [
        'Business profile, school & coaching centre websites',
        'Hotel, restaurant & media studio websites',
        'Product & service catalogues',
        'Marketing landing pages & gallery showcases',
        'Enquiry & lead-generation forms',
        'Google Maps location & WhatsApp contact integration',
        'Search-friendly structure & easy content updates',
      ],
      ctaLabel: "Let's Grow Your Business Online",
    },
    {
      id: 'business-management',
      serviceOption: 'Business Management Application',
      title: 'Business Management Web Applications & Mobile Apps',
      badge: '03 · Core Operations & Automation',
      headline: 'Less Manual Work. Better Business Management.',
      problemStatement:
        'Growing businesses often run daily operations across paper registers, scattered spreadsheets, and WhatsApp messages—making record keeping, staff coordination, and performance visibility exhausting. Custom software brings every workflow into one dependable system.',
      targetCustomers: [
        'Private schools & institutes',
        'Grocery stores, marts & general stores',
        'Restaurants & hotels',
        'Retail businesses & distributors',
        'Small manufacturers',
        'Growing service teams',
      ],
      deliverables: [
        'School management systems (students, teachers, attendance, fees, exams & results)',
        'Retail & grocery management (inventory, stock tracking, purchases, sales, suppliers, staff)',
        'Restaurant & hotel systems (orders, tables, bookings, menus, rooms, staff & revenue)',
        'Custom CRM, employee, customer & order tracking dashboards with reports',
      ],
      ctaLabel: "Let's Automate Your Business Operations",
      emphasis: true,
    },
  ] satisfies ServiceOffering[],

  managementDomains: [
    {
      id: 'education',
      label: 'Educational Institutions',
      items: [
        'School management systems',
        'Student and teacher records',
        'Attendance management',
        'Fee records and reports',
        'Examination and result management',
        'Administrative dashboards',
      ],
    },
    {
      id: 'retail',
      label: 'Retail & Grocery Marts',
      items: [
        'Inventory management',
        'Product and stock tracking',
        'Purchase and sales records',
        'Supplier management',
        'Employee management',
        'Sales reports',
      ],
    },
    {
      id: 'hospitality',
      label: 'Restaurants & Hotels',
      items: [
        'Order management',
        'Table and booking management',
        'Menu management',
        'Room management',
        'Staff management',
        'Revenue and operational dashboards',
      ],
    },
    {
      id: 'general',
      label: 'Other Growing Businesses',
      items: [
        'Customer & CRM systems',
        'Employee management software',
        'Order and workflow tracking',
        'Custom business dashboards',
        'Reporting and daily insights',
      ],
    },
  ],

  platformOptions: [
    {
      title: 'Responsive Web Application',
      description:
        'Works cleanly across desktop computers, billing counters, tablets, and mobile browsers with nothing to install.',
    },
    {
      title: 'Android Mobile Application',
      description:
        'Best when field staff, store owners, or customers need dedicated on-the-go smartphone access.',
    },
    {
      title: 'Web + Mobile Application',
      description:
        'A central office web dashboard paired with companion mobile access when both counter and field workflows matter.',
    },
  ],

  clientProcess: [
    {
      step: '01',
      title: 'Understand Your Business',
      description:
        'We discuss the way your business works, understand your challenges, and identify what you actually need.',
    },
    {
      step: '02',
      title: 'Requirement Analysis',
      description:
        'We document the requirements, identify necessary features, and recommend the most practical approach.',
    },
    {
      step: '03',
      title: 'Proposal and Estimation',
      description:
        'We provide a proposed solution, expected development cost, estimated timeline, and clear project scope.',
    },
    {
      step: '04',
      title: 'Design and Development',
      description:
        'We design the interface and develop the solution step-by-step according to your approved requirements.',
    },
    {
      step: '05',
      title: 'Testing and Deployment',
      description:
        'We validate every workflow, test the application carefully, and launch it smoothly for real-world use.',
    },
    {
      step: '06',
      title: 'Support and Improvement',
      description:
        'We help with technical issues, maintenance, and future enhancements under an agreed support arrangement.',
    },
  ],

  differentiators: [
    {
      title: 'Business-First Thinking',
      description:
        'We understand your business before suggesting a technology or development approach.',
    },
    {
      title: 'Customized Solutions',
      description:
        'Every business operates differently. We build around your actual workflows rather than forcing everyone into the same template.',
    },
    {
      title: 'Transparent Communication',
      description:
        'We explain the scope, expected cost, timeline, and realistic limitations before starting development.',
    },
    {
      title: 'Human Interaction',
      description:
        'You discuss your requirements directly with the person responsible for understanding and building your solution.',
    },
    {
      title: 'Clear Project Progress',
      description:
        'You receive steady visibility into project stages, milestones, and progress at every step.',
    },
    {
      title: 'Long-Term Partnership',
      description:
        'Our relationship does not end immediately after launch. We aim to support your software as your business evolves.',
    },
  ],

  teaTalk: {
    heading: "Not Here for a Project? Let's Talk Over Tea.",
    paragraphs: [
      'Not every great conversation starts with a business requirement.',
      "Maybe you're a developer exploring an interesting idea. Maybe you're building a startup, working on a new technology, or simply fascinated by how technology can solve real-world problems.",
      "I'd love to connect, exchange ideas, and learn from each other.",
    ],
    centralLine: 'If you find this idea fascinating, let’s talk over a cup of tea.',
    ctaLabel: "Let's Have a Tea Talk ☕",
  },
};
