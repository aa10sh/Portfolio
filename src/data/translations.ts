import type { Language } from '../context/LanguageContext';

export interface LocalizedContent {
  nav: {
    subtitle: string;
    home: string;
    about: string;
    services: string;
    letsTalk: string;
  };
  footer: {
    navigationTitle: string;
    connectTitle: string;
    home: string;
    about: string;
    services: string;
    builtWith: string;
    philosophy: string;
    tagline: string;
    headlineTitle: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    headlineTitle: string;
    heroHeadline: string;
    heroSubheading: string;
    exploreWorkCta: string;
    buildSomethingCta: string;
    brandTagline: string;
    selectedWorkEyebrow: string;
    featuredHeading: string;
    featuredSubheading: string;
    viewAllGithub: string;
    liveDemo: string;
    caseStudy: string;
    problemLabel: string;
    whyBuiltLabel: string;
    architectureLabel: string;
    featuresLabel: string;
    challengesLabel: string;
    viewGithubRepo: string;
    openLiveDemo: string;
    close: string;
    capabilitiesEyebrow: string;
    whatIDoHeading: string;
    whatIDoSubheading: string;
    capabilities: { id: string; title: string; description: string }[];
    ventureLabel: string;
    ventureTitle: string;
    ventureDesc: string;
    ventureDisclaimer: string;
    ventureCta: string;
    ventureGoalsHeading: string;
    ventureGoals: string[];
    finalPhilosophy: string;
    finalHeading: string;
    finalPrimaryCta: string;
    finalSecondaryCta: string;
    projectsById: Record<
      string,
      {
        subtitle: string;
        solutionOverview: string;
        problem: string;
        whyBuilt: string;
        architecture: string[];
        features: string[];
        challenges: string[];
      }
    >;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heading: string;
    shortIntro: string;
    shortRole: string;
    highlights: { label: string; value: string }[];
    timelineEyebrow: string;
    timelineHeading: string;
    timelineSubheading: string;
    badgeInternship: string;
    badgeEducation: string;
    badgeLeadership: string;
    timelineById: Record<
      string,
      {
        title: string;
        organization: string;
        period: string;
        summary: string;
        bullets: string[];
      }
    >;
    achievementsHeading: string;
    achievements: { title: string; detail: string }[];
    skillsEyebrow: string;
    skillsHeading: string;
    skillsSubheading: string;
    skillGroupsByCategory: Record<string, { title: string; description: string }>;
    resumeEyebrow: string;
    resumeHeading: string;
    resumeDesc: string;
    viewResumeBtn: string;
    downloadPdfBtn: string;
  };
  servicesPage: {
    metaTitle: string;
    metaDescription: string;
    heroBadge: string;
    heroHeading: string;
    heroSubheading: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    pillarsEyebrow: string;
    pillars: { title: string; sub: string; href: string }[];
    servicesEyebrow: string;
    servicesHeading: string;
    servicesSubheading: string;
    builtForLabel: string;
    idealForLabel: string;
    showPersonalBuilds: string;
    hidePersonalBuilds: string;
    showBusinessFeatures: string;
    hideBusinessFeatures: string;
    primaryFocusBadge: string;
    byIndustryEyebrow: string;
    platformOptionsLabel: string;
    platformOptionsNote: string;
    managementExtraNote: string;
    services: {
      id: string;
      badge: string;
      headline: string;
      problemStatement: string;
      targetCustomers: string[];
      deliverables: string[];
      ctaLabel: string;
    }[];
    managementDomains: { id: string; label: string; items: string[] }[];
    platformOptions: { title: string; description: string }[];
    whyEyebrow: string;
    whyHeading: string;
    whyNote: string;
    differentiators: { title: string; description: string }[];
    enquiryEyebrow: string;
    enquiryHeading: string;
    enquirySubheading: string;
    whatNextHeading: string;
    whatNextSteps: string[];
    directEmailLabel: string;
    formTitle: string;
    requiredNote: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      organization: string;
      optionalTag: string;
      organizationPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      digitsSuffix: string;
      businessCategory: string;
      serviceRequired: string;
      budget: string;
      timeline: string;
      problemDesc: string;
      problemPlaceholder: string;
      consentText: string;
      privacyPrefix: string;
      privacyNotice: string;
    };
    businessCategoryLabels: Record<string, string>;
    serviceRequiredLabels: Record<string, string>;
    budgetLabels: Record<string, string>;
    timelineLabels: Record<string, string>;
    submitEnquiryBtn: string;
    prepareEnquiryBtn: string;
    submittingBtn: string;
    noServerHint: string;
    submittedSuccessMsg: string;
    fallbackTitle: string;
    fallbackDesc: string;
    openEmailBtn: string;
    copyBriefBtn: string;
    copiedBriefBtn: string;
    teaTalk: {
      badge: string;
      heading: string;
      paragraphs: string[];
      centralLine: string;
      ctaLabel: string;
      linkedinAlt: string;
      formTitle: string;
      formSub: string;
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      profileLabel: string;
      profilePlaceholder: string;
      topicLabel: string;
      topicPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      sendBtn: string;
      prepareBtn: string;
      sendingBtn: string;
      collapseBtn: string;
      successMsg: string;
      fallbackTitle: string;
      fallbackDesc: string;
      openEmailBtn: string;
      copyBtn: string;
      copiedBtn: string;
      defaultTopic: string;
    };
    validation: {
      fullNameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      emailDomainInvalid: string;
      emailTypoPrefix: string;
      emailTypoSuffix: string;
      phoneAllowedChars: string;
      phonePlusPosition: string;
      phoneIntlLength: (count: number) => string;
      phoneTenDigits: (count: number) => string;
      problemMinLen: string;
      consentRequired: string;
      teaNameRequired: string;
      teaContactRequired: string;
      teaMessageMinLen: string;
      errorPrefix: string;
      errorSuffix: string;
      teaErrorSuffix: string;
    };
  };
}

export const translations: Record<Language, LocalizedContent> = {
  en: {
    nav: {
      subtitle: 'Systems · AI/ML · Product Engineering',
      home: 'Home',
      about: 'About',
      services: 'Services & Contact',
      letsTalk: "Let's Talk",
    },
    footer: {
      navigationTitle: 'Navigation',
      connectTitle: 'Connect',
      home: 'Home',
      about: 'About Me',
      services: 'Services & Contact',
      builtWith: 'Built with React, TypeScript & Tailwind CSS.',
      philosophy:
        'I believe technology should solve real problems, not just demonstrate technical capabilities.',
      tagline: 'From Business Problems to Digital Solutions.',
      headlineTitle: 'Software Developer | AI/ML Enthusiast | Technology Entrepreneur',
    },
    home: {
      metaTitle: 'Adarsh Singh — Software Developer | AI/ML Enthusiast | Technology Entrepreneur',
      metaDescription:
        'Portfolio of Adarsh Singh — Software Developer, AI/ML Systems Builder, and emerging Technology Entrepreneur building practical software products and AI-powered business solutions.',
      headlineTitle: 'Software Developer | AI/ML Enthusiast | Technology Entrepreneur',
      heroHeadline: 'I Build Technology That Turns Ideas Into Impact.',
      heroSubheading:
        'I am a software developer focused on AI, intelligent systems, and practical digital solutions. I enjoy understanding complex business and operational problems and turning them into reliable software products.',
      exploreWorkCta: 'Explore My Personal Work',
      buildSomethingCta: "Let's Build Something",
      brandTagline: 'From Business Problems to Digital Solutions.',
      selectedWorkEyebrow: 'Selected Engineering Work',
      featuredHeading: 'Featured Projects',
      featuredSubheading:
        'End-to-end systems built across agentic AI, MLOps cloud pipelines, RAG microservices, and intelligent business applications.',
      viewAllGithub: 'View all on GitHub',
      liveDemo: 'Live Demo',
      caseStudy: 'Case Study',
      problemLabel: 'Problem Statement',
      whyBuiltLabel: 'Why It Was Developed',
      architectureLabel: 'System Architecture & Workflow',
      featuresLabel: 'Main Features',
      challengesLabel: 'Challenges Encountered',
      viewGithubRepo: 'View GitHub Repository',
      openLiveDemo: 'Open Live Demo',
      close: 'Close',
      capabilitiesEyebrow: 'Capabilities',
      whatIDoHeading: 'What I Do',
      whatIDoSubheading:
        'Combining full-stack software development, AI/ML engineering, and quality automation to deliver dependable products.',
      capabilities: [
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
      ventureLabel: 'Early-Stage Initiative · My Technology Venture',
      ventureTitle: 'Technology Should Be Accessible to Every Business.',
      ventureDesc:
        'Alongside my engineering work, I am laying the groundwork for an early-stage technology-services venture focused on helping small and growing businesses adopt practical software without enterprise complexity.',
      ventureDisclaimer:
        'Currently an early-stage founder initiative — focused on transparent scoping, direct communication, and measurable delivery.',
      ventureCta: "Explore What I'm Building",
      ventureGoalsHeading: 'How It Helps Business Owners',
      ventureGoals: [
        'Understand everyday operational bottlenecks before recommending any software.',
        'Identify the simplest, highest-leverage technological solution for the business.',
        'Build tailored websites, dashboards, and business applications that teams actually use.',
        'Help businesses adopt digital tools smoothly without overwhelming workflows.',
        'Provide reliable, ongoing technical support and iteration as needs evolve.',
      ],
      finalPhilosophy:
        'I believe technology should solve real problems, not just demonstrate technical capabilities.',
      finalHeading:
        "Have an idea or a business challenge? Let's discuss how technology can help.",
      finalPrimaryCta: 'Start a Conversation',
      finalSecondaryCta: 'Read My Journey',
      projectsById: {
        'cognify-ai': {
          subtitle: 'Full-Stack Agentic AI Cognitive Recall & Evaluation Platform',
          solutionOverview:
            'A full-stack React 19 + FastAPI platform orchestrated with dual LangGraph workflows: a validated passage-generation loop and a parallel 4-agent evaluation pipeline supporting both timed Writing Recall and Whisper Voice Recall.',
          problem:
            'Passive reading creates an illusion of mastery—learners often feel familiar with dense material yet struggle to recall core ideas accurately from memory.',
          whyBuilt:
            'Built to turn passive reading into a measurable active-recall workout where AI evaluates not just an opaque score, but exactly which concepts were retained, missed, or contradicted.',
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
        },
        'insuresense-ai': {
          subtitle: 'End-to-End MLOps Vehicle Insurance Prediction Pipeline',
          solutionOverview:
            'A modular Python + FastAPI ML system ingesting data from MongoDB Atlas, validating schemas, applying SMOTEENN resampling and RandomForest training, pushing winning models to AWS S3, and auto-deploying via Docker, AWS ECR, and GitHub Actions on EC2.',
          problem:
            'Predicting customer vehicle insurance purchase likelihood requires more than a notebook model—it needs reproducible ingestion, schema checks, imbalance handling, model versioning, and automated cloud deployment.',
          whyBuilt:
            'Designed to demonstrate production-grade MLOps architecture where data ingestion, model comparison against an S3 registry, and CI/CD deployment work seamlessly together.',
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
        },
        'deal-scorer': {
          subtitle: 'Intelligent B2B Lead Prioritization Engine (ML + GPT)',
          solutionOverview:
            'Combines a `GradientBoostingRegressor` trained on behavioral & firmographic features with `GPT-4o-mini` reasoning inside a clean two-mode Streamlit app supporting single-lead scoring and bulk CSV pipeline ranking.',
          problem:
            'Traditional CRMs score sales leads with rigid rule-based points that miss behavioral intent nuances and leave sales reps guessing why a lead was prioritized.',
          whyBuilt:
            'Created to pair deterministic machine learning lead scoring with human-readable GPT-4o-mini explanations and concrete next actions for B2B sales teams.',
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
        },
        'documind-ai': {
          subtitle: 'Multilingual Agentic RAG Document Intelligence (EN · HI · Hinglish)',
          solutionOverview:
            'A full-stack React 18 + TypeScript + FastAPI platform orchestrated with LangGraph and PostgreSQL (pgvector HNSW), supporting SSE streaming, editable OpenAI voice transcription, PyMuPDF + Tesseract OCR, and inline `[filename, p. N]` citations.',
          problem:
            'Professionals and multilingual teams waste hours searching dense PDF, DOCX, and TXT files—and existing tools rarely handle natural Hindi or Hinglish queries with verifiable page citations.',
          whyBuilt:
            'Built as a single-origin, production-hardened Retrieval-Augmented Generation platform so users can upload documents once and ask grounded text or voice questions in English, Hindi, or Hinglish.',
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
        },
      },
    },
    about: {
      metaTitle: 'About Adarsh Singh — Experience, Skills & Education',
      metaDescription:
        "Learn about Adarsh Singh's education at KNIT Sultanpur, internships at Alt Digital Technologies and HCLTech, and verified technical skills.",
      eyebrow: 'About Me',
      heading: 'Engineering Practical Software & Intelligent Systems',
      shortIntro:
        'Computer Science undergraduate at KNIT Sultanpur (2023–2027) with hands-on internship experience across QA automation and data science, building full-stack AI applications and moving toward a practical technology-services venture.',
      shortRole: 'Software Developer & AI Systems Builder',
      highlights: [
        { label: 'Education', value: 'B.Tech CSE · KNIT Sultanpur (8.0 CGPA)' },
        { label: 'Hackathon', value: 'Top 30 / 1,284 Teams · IIT Bhubaneswar' },
        { label: 'Problem Solving', value: '350+ DSA & 50+ MySQL Problems' },
        { label: 'Campus Impact', value: 'Placement Coordinator · 500+ Students' },
      ],
      timelineEyebrow: 'Timeline',
      timelineHeading: 'My Professional Journey',
      timelineSubheading:
        'Verified internship experience, campus leadership, and computer science education.',
      badgeInternship: 'Internship',
      badgeEducation: 'Education',
      badgeLeadership: 'Leadership',
      timelineById: {
        'alt-digital': {
          title: 'QA Automation Intern',
          organization: 'Alt Digital Technologies',
          period: 'Jun 2026 – Present',
          summary:
            'Engineering automated end-to-end testing infrastructure for a production web platform.',
          bullets: [
            'Engineered end-to-end automated test coverage for a production web platform using Playwright and JavaScript.',
            'Architected a data-driven testing framework to execute parameterized tests across multiple datasets, reducing manual regression effort and expanding coverage.',
          ],
        },
        hcltech: {
          title: 'Data Science Intern',
          organization: 'HCLTech',
          period: 'Jul 2026 – Aug 2026',
          summary:
            'Applied deep learning sequence generation and validation on electronic-nose sensor time-series data.',
          bullets: [
            'Built a Transformer-based model in PyTorch to generate synthetic electronic-nose (E-Nose) time-series sensor data for Colombian coffee quality classification.',
            'Validated downstream utility by training LSTM classifiers across real, synthetic, and hybrid datasets, improving classification accuracy.',
          ],
        },
        'placement-coord': {
          title: 'Placement Coordinator',
          organization: 'KNIT Sultanpur · Career Development Team',
          period: 'Campus Leadership',
          summary:
            'Leading student readiness and corporate recruitment coordination across the institute.',
          bullets: [
            'Mentoring 500+ students on technical preparation and placement readiness.',
            'Leading the Career Development team to coordinate placement drives with corporate partners.',
          ],
        },
        'gdg-knit': {
          title: 'AI/ML Core Member',
          organization: 'Google Developer Group (GDG), KNIT Sultanpur',
          period: 'Community & Peer Learning',
          summary:
            'Contributing to hands-on AI/ML workshops, technical sessions, and peer engineering initiatives.',
          bullets: [
            'Organized and supported AI/ML workshops and knowledge-sharing sessions for campus developers.',
          ],
        },
        funtoosh: {
          title: 'Coordinator, Funtoosh Club',
          organization: 'Literary Council, KNIT Sultanpur',
          period: 'Campus Community',
          summary:
            'Led stand-up comedy and humor sessions to strengthen community engagement and team morale.',
          bullets: [
            'Planned and hosted campus literary and comedy sessions that fostered collaboration and communication.',
          ],
        },
        'knit-btech': {
          title: 'B.Tech — Computer Science & Engineering',
          organization: 'Kamla Nehru Institute of Technology (KNIT), Sultanpur',
          period: '2023 – 2027',
          summary:
            'Undergraduate degree focused on core computer science, software systems, and AI/ML.',
          bullets: [
            'CGPA: 8.0 / 10.0 across core CS coursework (OOP, DSA, DBMS, Operating Systems, Computer Networks).',
            'Winner at Bellatrix 2024 hackathon and Top 30 / 1,284 teams at Tech Zephyr 2025 ML Hackathon (IIT Bhubaneswar).',
          ],
        },
      },
      achievementsHeading: 'Verified Milestones & Competitive Recognition',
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
      skillsEyebrow: 'Verified Stack',
      skillsHeading: 'Technical Skills',
      skillsSubheading:
        'Tools, frameworks, and computer science fundamentals applied across internships and shipped repositories.',
      skillGroupsByCategory: {
        'Programming Languages': {
          title: 'Programming Languages',
          description:
            'Core languages used for systems engineering, ML modeling, and backend services.',
        },
        'Frontend Development': {
          title: 'Frontend Development',
          description:
            'Responsive interfaces, state-driven web apps, and rapid interactive dashboards.',
        },
        'Backend Development': {
          title: 'Backend Development',
          description: 'Typed REST APIs, schema validation, authentication, and server-side services.',
        },
        'AI & Machine Learning': {
          title: 'AI & Machine Learning',
          description:
            'End-to-end modeling, agentic orchestration, RAG pipelines, and sequence architectures.',
        },
        Databases: {
          title: 'Databases',
          description: 'Relational persistence, document stores, and vector similarity search.',
        },
        'Cloud & DevOps': {
          title: 'Cloud & DevOps',
          description: 'Containerized deployments, model registries, and automated release pipelines.',
        },
        'Testing & Automation': {
          title: 'Testing & Automation',
          description: 'Browser E2E regression suites and LLM observability/evaluation benchmarks.',
        },
        'Developer Tools & CS Core': {
          title: 'Developer Tools & CS Core',
          description: 'Version control and foundational computer science principles.',
        },
      },
      resumeEyebrow: 'Curriculum Vitae',
      resumeHeading: 'View My Resume',
      resumeDesc:
        'Includes full academic credentials, internship details, project highlights, and technical skills in a single-page PDF.',
      viewResumeBtn: 'View Resume',
      downloadPdfBtn: 'Download PDF',
    },
    servicesPage: {
      metaTitle: 'Services & Contact — Custom Websites & Business Applications | Adarsh Singh',
      metaDescription:
        'We understand your business and build technology around your needs. Custom personal brand websites, business marketing sites, and tailored business management applications.',
      heroBadge: 'Founder-Led Technology Services · Early-Stage Venture',
      heroHeading:
        "We don't just build websites or applications. We build technology around your actual business needs.",
      heroSubheading: 'Customized. Affordable. Reliable.',
      heroPrimaryCta: 'Tell Me About Your Project',
      heroSecondaryCta: 'Explore Three Service Pillars',
      pillarsEyebrow: 'Three Ways We Help',
      pillars: [
        {
          title: '1. Personal Brand Websites',
          sub: 'Digital identity, portfolio & public credibility',
          href: '#service-personal',
        },
        {
          title: '2. Business & Marketing Sites',
          sub: 'Visibility, catalogues & customer enquiries',
          href: '#service-business',
        },
        {
          title: '3. Business Management Apps',
          sub: 'Web & mobile software for daily operations',
          href: '#service-management',
        },
      ],
      servicesEyebrow: 'How We Help You Establish, Improve & Manage Your Digital Presence',
      servicesHeading: 'Three Practical Ways We Work With You',
      servicesSubheading:
        'Choose the category closest to your current goal—every project is scoped around how you actually operate.',
      builtForLabel: 'Built For',
      idealForLabel: 'Ideal For',
      showPersonalBuilds: 'See what we can build',
      hidePersonalBuilds: 'Hide what we can build',
      showBusinessFeatures: 'See website features we build',
      hideBusinessFeatures: 'Hide website features included',
      primaryFocusBadge: 'Primary Long-Term Focus',
      byIndustryEyebrow: 'What We Can Build By Industry',
      platformOptionsLabel: 'Flexible Platform Options',
      platformOptionsNote:
        'We never push mobile apps automatically—the right option depends on your workflow, users, and budget.',
      managementExtraNote: 'Also available for Android or combined Web + Mobile systems.',
      services: [
        {
          id: 'personal-brand',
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
          deliverables: [],
          ctaLabel: "Let's Automate Your Business Operations",
        },
      ],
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
      whyEyebrow: 'Why Work With Us',
      whyHeading: 'Technology Should Fit Your Business. Not the Other Way Around.',
      whyNote:
        'As a founder-led early-stage venture, every project gets direct attention—with a long-term roadmap to add an AI-powered business guidance tool that helps owners explore digital options with clarity.',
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
      enquiryEyebrow: 'Start Your Project',
      enquiryHeading: 'Tell Me About Your Project.',
      enquirySubheading:
        "Share a little about your business and what you want to build. Let's understand the requirement and explore the right solution.",
      whatNextHeading: 'What happens next?',
      whatNextSteps: [
        '1. We review your business category, challenge, and goals.',
        '2. We reply via email to schedule a clear discovery conversation.',
        '3. You receive an honest scope & estimation before any commitment.',
      ],
      directEmailLabel: 'Direct Email',
      formTitle: 'Project Enquiry Form',
      requiredNote: 'Fields marked with * are required.',
      fields: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Your full name',
        organization: 'Business / Organisation Name',
        optionalTag: '(optional)',
        organizationPlaceholder: 'School, store, hotel, studio, or company',
        email: 'Email Address',
        emailPlaceholder: 'you@gmail.com or you@business.com',
        phone: 'Phone Number',
        phonePlaceholder: '10-digit mobile (e.g. 9876543210 or +91 ...)',
        digitsSuffix: 'digits',
        businessCategory: 'Business Category',
        serviceRequired: 'Service Required',
        budget: 'Approximate Budget',
        timeline: 'Expected Timeline',
        problemDesc: 'Brief Description of the Problem or Requirement',
        problemPlaceholder:
          'Tell us how your work or business operates today and what problem you want software to solve...',
        consentText:
          'I consent to sharing these details so Adarsh Singh can review my project requirement and respond via email.',
        privacyPrefix: 'Privacy Notice:',
        privacyNotice:
          'Your enquiry details are used solely to review your project request and reply by email. No data is sold, shared with third parties, or stored for marketing lists.',
      },
      businessCategoryLabels: {
        Education: 'Education',
        'Retail / Grocery': 'Retail / Grocery',
        'Restaurant / Hotel': 'Restaurant / Hotel',
        'Media / Creative': 'Media / Creative',
        'Professional services': 'Professional services',
        'Personal brand': 'Personal brand',
        Other: 'Other',
      },
      serviceRequiredLabels: {
        'Personal Brand Website': 'Personal Brand Website',
        'Business / Marketing Website': 'Business / Marketing Website',
        'Business Management Application': 'Business Management Application',
        'Android Application': 'Android Application',
        'Website + Mobile Application': 'Website + Mobile Application',
        'Custom Software / Other': 'Custom Software / Other',
      },
      budgetLabels: {
        'Below ₹25,000': 'Below ₹25,000',
        '₹25,000–₹50,000': '₹25,000–₹50,000',
        '₹50,000–₹1 lakh': '₹50,000–₹1 lakh',
        '₹1–₹3 lakh': '₹1–₹3 lakh',
        'Above ₹3 lakh': 'Above ₹3 lakh',
        'Need consultation': 'Need consultation',
      },
      timelineLabels: {
        'As soon as possible': 'As soon as possible',
        'Within one month': 'Within one month',
        'Within three months': 'Within three months',
        Flexible: 'Flexible',
      },
      submitEnquiryBtn: 'Submit Project Enquiry',
      prepareEnquiryBtn: 'Prepare Project Enquiry',
      submittingBtn: 'Submitting Enquiry...',
      noServerHint: 'Prepares a verified email / brief (set VITE_CONTACT_ENDPOINT for direct API)',
      submittedSuccessMsg:
        'Your project enquiry has been sent. Thank you for sharing your requirements—we will review them and reach out via email.',
      fallbackTitle: 'Your project enquiry is formatted and ready to send',
      fallbackDesc:
        'Direct server submission is not configured in this environment, so your enquiry was not silently dropped. Open your email client with all fields pre-filled or copy the brief below:',
      openEmailBtn: 'Open Pre-filled Email',
      copyBriefBtn: 'Copy Brief',
      copiedBriefBtn: 'Copied Brief',
      teaTalk: {
        badge: 'For Developers, Founders & Builders',
        heading: "Not Here for a Project? Let's Talk Over Tea.",
        paragraphs: [
          'Not every great conversation starts with a business requirement.',
          "Maybe you're a developer exploring an interesting idea. Maybe you're building a startup, working on a new technology, or simply fascinated by how technology can solve real-world problems.",
          "I'd love to connect, exchange ideas, and learn from each other.",
        ],
        centralLine: 'If you find this idea fascinating, let’s talk over a cup of tea.',
        ctaLabel: "Let's Have a Tea Talk ☕",
        linkedinAlt: 'Or message on LinkedIn',
        formTitle: 'Say Hello & Grab a Virtual Tea',
        formSub: "No project scope needed—just drop a note about what you're exploring or building.",
        nameLabel: 'Name',
        namePlaceholder: 'Your name',
        contactLabel: 'Email or Contact',
        contactPlaceholder: 'Email or 10-digit mobile',
        profileLabel: 'LinkedIn / GitHub',
        profilePlaceholder: 'https://github.com/... or linkedin.com/in/...',
        topicLabel: 'What would you like to talk about?',
        topicPlaceholder: 'AI systems, startup ideas, engineering, collaboration...',
        messageLabel: 'Your Message',
        messagePlaceholder: 'What are you working on or curious about right now?',
        sendBtn: 'Send Tea Talk Note',
        prepareBtn: 'Prepare Tea Talk Email',
        sendingBtn: 'Sending Note...',
        collapseBtn: 'Collapse',
        successMsg: 'Your Tea Talk note has been sent! Looking forward to connecting.',
        fallbackTitle: 'Your Tea Talk note is ready to send',
        fallbackDesc: 'Open your email app with the note pre-filled or copy it below:',
        openEmailBtn: 'Open Pre-filled Email',
        copyBtn: 'Copy Note',
        copiedBtn: 'Copied Note',
        defaultTopic: 'Building products & startup ideas',
      },
      validation: {
        fullNameRequired: 'Please enter your full name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address (e.g. name@gmail.com).',
        emailDomainInvalid: 'Please enter a valid email domain (e.g. .com, .in, .org).',
        emailTypoPrefix: 'Did you mean @',
        emailTypoSuffix: '? Please check the spelling.',
        phoneAllowedChars:
          'Phone number can only contain digits, spaces, hyphens, and an optional +91 prefix.',
        phonePlusPosition: 'The + country prefix can only appear at the beginning.',
        phoneIntlLength: (c) =>
          `International phone number must have 10 to 15 digits (currently ${c}).`,
        phoneTenDigits: (c) => `Mobile number must be exactly 10 digits (currently ${c}/10).`,
        problemMinLen:
          'Please share at least 20 characters describing your business problem or requirement.',
        consentRequired: 'Please confirm consent before sending your enquiry.',
        teaNameRequired: 'Please share your name.',
        teaContactRequired: 'Please enter an email or 10-digit mobile number so I can reply.',
        teaMessageMinLen: 'Please write a short note about what you would like to discuss.',
        errorPrefix: 'Submission could not be completed (',
        errorSuffix:
          '). Nothing was lost—send the prepared enquiry directly through your email app or copy it below.',
        teaErrorSuffix:
          '). Use the pre-filled email button or copy your message below.',
      },
    },
  },

  hinglish: {
    nav: {
      subtitle: 'Systems · AI/ML · Product Engineering',
      home: 'Home',
      about: 'Mere Baare Mein',
      services: 'Services & Contact',
      letsTalk: 'Baat Karein',
    },
    footer: {
      navigationTitle: 'Navigation',
      connectTitle: 'Connect',
      home: 'Home',
      about: 'Mere Baare Mein',
      services: 'Services & Contact',
      builtWith: 'React, TypeScript aur Tailwind CSS se bana hai.',
      philosophy:
        'Mera maanna hai ki technology ka kaam sirf technical skills dikhana nahi, balki real problems solve karna hona chahiye.',
      tagline: 'Business Problems se Digital Solutions tak.',
      headlineTitle: 'Software Developer | AI/ML Enthusiast | Technology Entrepreneur',
    },
    home: {
      metaTitle: 'Adarsh Singh — Software Developer | AI/ML Enthusiast | Technology Entrepreneur',
      metaDescription:
        'Adarsh Singh ka portfolio — Software Developer, AI/ML Systems Builder aur Technology Entrepreneur jo practical software products aur business solutions banate hain.',
      headlineTitle: 'Software Developer | AI/ML Enthusiast | Technology Entrepreneur',
      heroHeadline: 'Main Aisi Technology Banata Hoon Jo Ideas Ko Real Impact Mein Badalti Hai.',
      heroSubheading:
        'Main ek software developer hoon jo AI, intelligent systems aur practical digital solutions par kaam karta hai. Mujhe complex business aur operational problems ko samajhkar unhe reliable software products mein badalna pasand hai.',
      exploreWorkCta: 'Mera Personal Work Dekhein',
      buildSomethingCta: 'Chaliye Kuch Banate Hain',
      brandTagline: 'Business Problems se Digital Solutions tak.',
      selectedWorkEyebrow: 'Selected Engineering Work',
      featuredHeading: 'Featured Projects',
      featuredSubheading:
        'Agentic AI, MLOps cloud pipelines, RAG microservices aur intelligent business applications mein end-to-end systems.',
      viewAllGithub: 'GitHub par sabhi dekhein',
      liveDemo: 'Live Demo',
      caseStudy: 'Case Study',
      problemLabel: 'Problem Statement',
      whyBuiltLabel: 'Yeh Kyun Banaya Gaya',
      architectureLabel: 'System Architecture aur Workflow',
      featuresLabel: 'Main Features',
      challengesLabel: 'Aayi Hui Challenges',
      viewGithubRepo: 'GitHub Repository Dekhein',
      openLiveDemo: 'Live Demo Kholein',
      close: 'Band Karein',
      capabilitiesEyebrow: 'Capabilities',
      whatIDoHeading: 'Main Kya Karta Hoon',
      whatIDoSubheading:
        'Reliable products deliver karne ke liye full-stack software development, AI/ML engineering aur quality automation ka combination.',
      capabilities: [
        {
          id: 'web-dev',
          title: 'Custom Web Development',
          description:
            'Responsive business websites, product interfaces aur modern React + Tailwind web apps jo speed, clarity aur usability ke liye banaye jaate hain.',
        },
        {
          id: 'business-apps',
          title: 'Business Applications & Software',
          description:
            'Full-stack internal tools, dashboards, authentication workflows aur database-backed FastAPI systems jo actual business processes ke hisaab se bante hain.',
        },
        {
          id: 'ai-ml',
          title: 'AI/ML & Intelligent Applications',
          description:
            'Practical RAG document assistants, multi-agent LangGraph workflows, predictive ML pipelines aur LLM integrations jo real value dete hain.',
        },
        {
          id: 'automation',
          title: 'Automation & Digital Transformation',
          description:
            'Playwright test automation, CI/CD release pipelines, Docker containerization aur cloud deployment jo manual effort kam karte hain.',
        },
      ],
      ventureLabel: 'Early-Stage Initiative · Mera Technology Venture',
      ventureTitle: 'Technology Har Business Ke Liye Accessible Honi Chahiye.',
      ventureDesc:
        'Apni engineering ke saath, main ek early-stage technology-services venture ki neev rakh raha hoon jo small aur growing businesses ko bina complex jargon ke practical software adopt karne mein madad kare.',
      ventureDisclaimer:
        'Abhi ek early-stage founder initiative hai — transparent scoping, seedhi baat-cheet aur measurable delivery par focused.',
      ventureCta: 'Main Kya Build Kar Raha Hoon, Dekhein',
      ventureGoalsHeading: 'Business Owners Ko Kaise Help Milti Hai',
      ventureGoals: [
        'Koi bhi software suggest karne se pehle rozmarra ke operational bottlenecks ko samajhna.',
        'Business ke liye sabse simple aur high-impact technical solution identify karna.',
        'Aisi tailored websites, dashboards aur business apps banana jinhe aapki team aasani se use kar sake.',
        'Bina kaam ko uljhaye digital tools smoothly adopt karne mein help karna.',
        'Zaroorat badhne ke saath reliable technical support aur updates dete rehna.',
      ],
      finalPhilosophy:
        'Mera maanna hai ki technology ka kaam sirf skills dikhana nahi, real problems solve karna hai.',
      finalHeading:
        'Koi idea ya business challenge hai? Aaiye discuss karein ki technology kaise help kar sakti hai.',
      finalPrimaryCta: 'Baat Shuru Karein',
      finalSecondaryCta: 'Meri Journey Padhein',
      projectsById: {
        'cognify-ai': {
          subtitle: 'Full-Stack Agentic AI Cognitive Recall & Evaluation Platform',
          solutionOverview:
            'Ek full-stack React 19 + FastAPI platform jo dual LangGraph workflows par chalta hai: validated passage-generation loop aur parallel 4-agent evaluation pipeline, jisme Writing Recall aur Whisper Voice Recall dono milte hain.',
          problem:
            'Sirf padh lene se lagta hai ki sab yaad hai, lekin bina dekhe core concepts ko sahi se recall karna mushkil hota hai.',
          whyBuilt:
            'Passive reading ko ek measurable active-recall workout mein badalne ke liye, jahan AI sirf ek score na de balki yeh bhi bataye ki kaunse concepts yaad rahe, kya chhoota aur kya galat hua.',
          architecture: [
            'React 19 + Vite + Tailwind CSS UI (Setup, Timed Reading, Writing/Voice Recall, History, 4-Tab Inspector)',
            'FastAPI REST API with JWT HttpOnly/Bearer authentication aur Neon PostgreSQL (SQLite local fallback)',
            'LangGraph Content Graph: Generate → Validate word bounds & topic coherence → Regenerate loop',
            'LangGraph Parallel Evaluation Graph: Shared OpenAI embeddings → Semantic Similarity (25%), Concept Coverage (35%), Indexed Batch NLI Faithfulness (25%), Language Coherence (15%) → Deterministic Final Evaluator',
            'LangSmith live tracing + 6-case golden eval suite jo latency aur accuracy verify karta hai',
          ],
          features: [
            'Dual recall modes: timed writing editor aur auto-recording mic with OpenAI Whisper (`whisper-1`) STT',
            'Deterministic weighted scoring (0–100) with Strengths aur Missed Concepts breakdown',
            'Reading ke dauran background embedding pre-warming aur LRU cache (512 items)',
            'User accounts, persistent history aur Docker + Render deployment',
          ],
          challenges: [
            'Shuruati local HuggingFace NLP models ~60–90s lete the; OpenAI cloud models, indexed batch NLI aur shared embedding prep se latency ~10x kam hokar ~5s ho gayi.',
            'Whole-paragraph embedding dilution aur negation errors ko sentence-aware similarity + GPT semantic check se fix karke golden eval suite mein 100% pass rate achieve kiya.',
          ],
        },
        'insuresense-ai': {
          subtitle: 'End-to-End MLOps Vehicle Insurance Prediction Pipeline',
          solutionOverview:
            'Ek modular Python + FastAPI ML system jo MongoDB Atlas se data ingest karta hai, schema validate karta hai, SMOTEENN aur RandomForest train karta hai, winning models AWS S3 mein push karta hai aur Docker + ECR + GitHub Actions se EC2 par deploy hota hai.',
          problem:
            'Customer vehicle insurance lega ya nahi, iski prediction sirf notebook model se nahi hoti—reproducible ingestion, schema checks, imbalance handling aur automated cloud deployment zaroori hota hai.',
          whyBuilt:
            'Production-grade MLOps architecture dikhane ke liye jahan data ingestion, S3 model comparison aur CI/CD deployment ek saath seamlessly kaam karein.',
          architecture: [
            'MongoDB Atlas ingestion layer → YAML-driven schema validation & drift/type checks',
            'StandardScaler, MinMaxScaler aur SMOTEENN class imbalance handling ke saath preprocessing pipeline',
            'RandomForestClassifier trainer + Model Evaluator jo AWS S3 ke production model se compare karta hai',
            'FastAPI web UI aur `/train` + `/` prediction endpoints jo S3 se production model load karte hain',
            'GitHub Actions CI/CD workflow jo Docker image banakar AWS ECR mein push karta hai aur EC2 par deploy karta hai',
          ],
          features: [
            'Poori tarah modular pipeline components (`data_ingestion`, `data_validation`, `data_transformation`, `model_trainer`, `model_evaluation`, `model_pusher`)',
            'Automated S3 model registry gate—model tabhi promote hota hai jab metrics improve hon',
            'GitHub Actions + self-hosted EC2 runner se CI/CD automate kiya, jisse manual deployment effort ~80% kam hua',
          ],
          challenges: [
            'Insurance conversion dataset mein severe class imbalance ko unified preprocessing + estimator artifact ke andar SMOTEENN se handle karna.',
            'AWS IAM, ECR builds aur EC2 self-hosted triggers ko wire karke zero-friction reproducible cloud updates ensure karna.',
          ],
        },
        'deal-scorer': {
          subtitle: 'Intelligent B2B Lead Prioritization Engine (ML + GPT)',
          solutionOverview:
            'Behavioral aur firmographic features par trained `GradientBoostingRegressor` ko `GPT-4o-mini` reasoning ke saath jodta hai—single-lead scoring aur bulk CSV pipeline ranking ke liye clean Streamlit app ke andar.',
          problem:
            'Traditional CRMs rigid rule-based points par leads score karte hain jo behavioral intent miss kar dete hain aur sales reps ko yeh nahi batate ki lead ko priority kyun mile.',
          whyBuilt:
            'B2B sales teams ko deterministic ML lead scoring ke saath clear GPT-4o-mini explanation aur next action dene ke liye.',
          architecture: [
            '5,000-lead synthetic training pipeline (`data_gen.py`) with 80/20 split aur MAE validation',
            'Ordinal/categorical encoding + log-transformed traffic features fed to Scikit-learn GradientBoostingRegressor',
            'OpenAI `gpt-4o-mini` prompt layer jo score + signals ko 2-sentence reason aur action mein badalta hai',
            'Instant manual triage aur ranked bulk CSV export ke liye two-tab Streamlit interface',
          ],
          features: [
            '0–100 continuous lead score with HOT (70–100), WARM (40–69) aur COLD (0–39) triage badges',
            'Context-aware recommendations ("Call within 24h", "Send case study", "Add to nurture")',
            'Bulk CSV upload jo hundreds of leads ko score karke ranked file export karta hai',
          ],
          challenges: [
            'Outlier traffic values ko regression score skew karne se rokne ke liye log transformation (`monthly_traffic_log`) use karna.',
            'LLM explanations ko strictly ML score aur input signals par grounded rakhna.',
          ],
        },
        'documind-ai': {
          subtitle: 'Multilingual Agentic RAG Document Intelligence (EN · HI · Hinglish)',
          solutionOverview:
            'React 18 + TypeScript + FastAPI par bana full-stack platform jo LangGraph aur PostgreSQL (pgvector HNSW) par chalta hai—jisme SSE streaming, editable OpenAI voice transcription, PyMuPDF + Tesseract OCR aur inline `[filename, p. N]` page citations milte hain.',
          problem:
            'Professionals aur multilingual teams ko dense PDF, DOCX aur TXT files mein answers dhundhne mein kaafi time lagta hai—aur zyada tools Hindi ya Hinglish queries par verified page citations nahi dete.',
          whyBuilt:
            'Ek single-origin, production-hardened RAG platform banane ke liye jahan users ek baar documents upload karke English, Hindi ya Hinglish mein text ya voice se grounded sawaal pooch sakein.',
          architecture: [
            'Render par single-origin React 18 + TypeScript SPA aur FastAPI backend with HttpOnly DB-backed session cookies aur CSRF protection',
            'PyMuPDF + Tesseract OCR (`eng` + `hin`), token-aware chunking aur private Supabase Storage ke saath shared document workspace',
            'Multilingual LangGraph RAG pipeline: Language detection (EN / HI / Hinglish) → idiom-safe query translation → 1536d OpenAI embeddings & pgvector HNSW search',
            'Hard 2,000-token input budget (`tiktoken`) + 600-token output cap with live SSE streaming aur deterministic refusal jab evidence na mile',
            'Har user ke liye 3 persistent chat threads with LangGraph PostgresSaver checkpoints aur Map-Reduce summarization',
          ],
          features: [
            'English, Hindi (Devanagari) aur Hinglish mein text ya editable voice transcripts ke zariye Q&A',
            'Context mein maujood chunks se strictly generated inline page citations (`[filename, p. N]`)',
            'Single-origin security: Argon2id hashing, SHA-256 opaque sessions, localStorage mein zero tokens',
            'Render + Supabase PostgreSQL (`pgvector`) par live cloud deployment aur automated CI checks',
          ],
          challenges: [
            'Hindi aur Hinglish queries mein technical acronyms aur Devanagari script ko bina drift hue vector retrieval ke liye preserve rakhna.',
            'Zero-cost infrastructure par strict 2,000-token budgets, cross-process job locks aur Supavisor pooler compatibility handle karna.',
          ],
        },
      },
    },
    about: {
      metaTitle: 'Adarsh Singh ke Baare Mein — Experience, Skills & Education',
      metaDescription:
        'KNIT Sultanpur education, Alt Digital Technologies aur HCLTech internships, aur Adarsh Singh ke verified technical skills.',
      eyebrow: 'Mere Baare Mein',
      heading: 'Practical Software aur Intelligent Systems ki Engineering',
      shortIntro:
        'KNIT Sultanpur se Computer Science undergraduate (2023–2027), QA Automation aur Data Science internships ke hands-on experience ke saath. Main full-stack AI applications build kar raha hoon aur ek practical technology-services venture ki taraf kaam kar raha hoon.',
      shortRole: 'Software Developer & AI Systems Builder',
      highlights: [
        { label: 'Education', value: 'B.Tech CSE · KNIT Sultanpur (8.0 CGPA)' },
        { label: 'Hackathon', value: 'Top 30 / 1,284 Teams · IIT Bhubaneswar' },
        { label: 'Problem Solving', value: '350+ DSA & 50+ MySQL Problems' },
        { label: 'Campus Impact', value: 'Placement Coordinator · 500+ Students' },
      ],
      timelineEyebrow: 'Timeline',
      timelineHeading: 'Meri Professional Journey',
      timelineSubheading:
        'Verified internship experience, campus leadership aur computer science education.',
      badgeInternship: 'Internship',
      badgeEducation: 'Education',
      badgeLeadership: 'Leadership',
      timelineById: {
        'alt-digital': {
          title: 'QA Automation Intern',
          organization: 'Alt Digital Technologies',
          period: 'Jun 2026 – Present',
          summary:
            'Production web platform ke liye automated end-to-end testing infrastructure build karna.',
          bullets: [
            'Playwright aur JavaScript use karke production web platform ke liye end-to-end automated test coverage engineer kiya.',
            'Multiple datasets par parameterized tests chalane ke liye data-driven testing framework design kiya, jisse manual regression effort kam hua.',
          ],
        },
        hcltech: {
          title: 'Data Science Intern',
          organization: 'HCLTech',
          period: 'Jul 2026 – Aug 2026',
          summary:
            'Electronic-nose sensor time-series data par deep learning sequence generation aur validation.',
          bullets: [
            'Colombian coffee quality classification ke liye PyTorch mein Transformer-based model banaya jo synthetic E-Nose time-series sensor data generate karta hai.',
            'Real, synthetic aur hybrid datasets par LSTM classifiers train karke downstream classification accuracy improve ki.',
          ],
        },
        'placement-coord': {
          title: 'Placement Coordinator',
          organization: 'KNIT Sultanpur · Career Development Team',
          period: 'Campus Leadership',
          summary:
            'Institute mein student placement readiness aur corporate recruitment drives ko coordinate karna.',
          bullets: [
            '500+ students ko technical preparation aur placement readiness par mentor karna.',
            'Corporate partners ke saath placement drives coordinate karne ke liye Career Development team ko lead karna.',
          ],
        },
        'gdg-knit': {
          title: 'AI/ML Core Member',
          organization: 'Google Developer Group (GDG), KNIT Sultanpur',
          period: 'Community & Peer Learning',
          summary:
            'Campus developers ke liye hands-on AI/ML workshops aur peer learning sessions mein yogdaan.',
          bullets: [
            'Campus developers ke liye AI/ML workshops aur knowledge-sharing sessions organize aur support kiye.',
          ],
        },
        funtoosh: {
          title: 'Coordinator, Funtoosh Club',
          organization: 'Literary Council, KNIT Sultanpur',
          period: 'Campus Community',
          summary:
            'Community engagement aur team morale badhane ke liye stand-up comedy aur humor sessions lead kiye.',
          bullets: [
            'Campus literary aur comedy sessions plan aur host kiye jisse collaboration aur communication strong hua.',
          ],
        },
        'knit-btech': {
          title: 'B.Tech — Computer Science & Engineering',
          organization: 'Kamla Nehru Institute of Technology (KNIT), Sultanpur',
          period: '2023 – 2027',
          summary: 'Core computer science, software systems aur AI/ML par focused undergraduate degree.',
          bullets: [
            'Core CS coursework (OOP, DSA, DBMS, OS, Computer Networks) mein CGPA: 8.0 / 10.0.',
            'Bellatrix 2024 hackathon winner aur Tech Zephyr 2025 ML Hackathon (IIT Bhubaneswar) mein Top 30 / 1,284 teams.',
          ],
        },
      },
      achievementsHeading: 'Verified Milestones & Competitive Recognition',
      achievements: [
        {
          title: 'Top 30 / 1,284 Teams — Tech Zephyr 2025 ML Hackathon',
          detail: 'IIT Bhubaneswar · Nationally top 2.3% mein ranked.',
        },
        {
          title: 'Winner — Bellatrix 2024 Hackathon',
          detail: '1st aur 2nd year engineering students ke liye college-level hackathon.',
        },
        {
          title: '350+ DSA & 50+ MySQL Problems Solved',
          detail: 'LeetCode, CodeChef aur GeeksforGeeks par regular problem solving.',
        },
      ],
      skillsEyebrow: 'Verified Stack',
      skillsHeading: 'Technical Skills',
      skillsSubheading:
        'Tools, frameworks aur CS fundamentals jo internships aur shipped repositories mein use hue hain.',
      skillGroupsByCategory: {
        'Programming Languages': {
          title: 'Programming Languages',
          description: 'Systems engineering, ML modeling aur backend services ke liye core languages.',
        },
        'Frontend Development': {
          title: 'Frontend Development',
          description: 'Responsive interfaces, state-driven web apps aur interactive dashboards.',
        },
        'Backend Development': {
          title: 'Backend Development',
          description: 'Typed REST APIs, schema validation, authentication aur server-side services.',
        },
        'AI & Machine Learning': {
          title: 'AI & Machine Learning',
          description: 'End-to-end modeling, agentic orchestration, RAG pipelines aur deep learning.',
        },
        Databases: {
          title: 'Databases',
          description: 'Relational persistence, document stores aur vector similarity search.',
        },
        'Cloud & DevOps': {
          title: 'Cloud & DevOps',
          description: 'Containerized deployments, model registries aur automated CI/CD pipelines.',
        },
        'Testing & Automation': {
          title: 'Testing & Automation',
          description: 'Browser E2E regression suites aur LLM observability/evaluation benchmarks.',
        },
        'Developer Tools & CS Core': {
          title: 'Developer Tools & CS Core',
          description: 'Version control aur foundational computer science principles.',
        },
      },
      resumeEyebrow: 'Curriculum Vitae',
      resumeHeading: 'Mera Resume Dekhein',
      resumeDesc:
        'Ek single-page PDF mein meri poori education, internships, project highlights aur technical skills.',
      viewResumeBtn: 'View Resume',
      downloadPdfBtn: 'Download PDF',
    },
    servicesPage: {
      metaTitle: 'Services & Contact — Custom Websites & Business Applications | Adarsh Singh',
      metaDescription:
        'Hum aapke business ki actual needs ke hisaab se websites aur custom management apps banate hain.',
      heroBadge: 'Founder-Led Technology Services · Early-Stage Venture',
      heroHeading:
        'Hum sirf websites ya apps nahi banate. Hum aapke business ki actual needs ke hisaab se technology build karte hain.',
      heroSubheading: 'Customized. Affordable. Reliable.',
      heroPrimaryCta: 'Apne Project Ke Baare Mein Batayein',
      heroSecondaryCta: 'Teeno Services Dekhein',
      pillarsEyebrow: 'Three Ways We Help',
      pillars: [
        {
          title: '1. Personal Brand Websites',
          sub: 'Digital identity, portfolio aur public credibility',
          href: '#service-personal',
        },
        {
          title: '2. Business & Marketing Sites',
          sub: 'Online visibility, catalogues aur customer enquiries',
          href: '#service-business',
        },
        {
          title: '3. Business Management Apps',
          sub: 'Roz ke kaam aur operations ke liye web & mobile software',
          href: '#service-management',
        },
      ],
      servicesEyebrow: 'Aapki Digital Presence Banane, Sudharne aur Manage Karne ke 3 Tarike',
      servicesHeading: 'Teeno Practical Services',
      servicesSubheading:
        'Apni zaroorat ke hisaab se category chunein—har project aapke actual kaam ke tarike par design hota hai.',
      builtForLabel: 'Kinke Liye Best Hai',
      idealForLabel: 'Kinke Liye Ideal Hai',
      showPersonalBuilds: 'Dekhein hum kya bana sakte hain',
      hidePersonalBuilds: 'Features chhupayein',
      showBusinessFeatures: 'Website features dekhein',
      hideBusinessFeatures: 'Features chhupayein',
      primaryFocusBadge: 'Hamara Main Long-Term Focus',
      byIndustryEyebrow: 'Industry Ke Hisaab Se Hum Kya Bana Sakte Hain',
      platformOptionsLabel: 'Flexible Platform Options',
      platformOptionsNote:
        'Hum bina zaroorat ke mobile app suggest nahi karte—sahi option aapke kaam, users aur budget par depend karta hai.',
      managementExtraNote: 'Android ya combined Web + Mobile systems ke liye bhi available.',
      services: [
        {
          id: 'personal-brand',
          badge: '01 · Personal Digital Identity',
          headline: 'Aapke Kaam Ko Ek Strong Digital Identity Milni Chahiye.',
          problemStatement:
            'Bahut log achha aur valuable kaam kar rahe hain, lekin unki presence alag-alag social media platforms par bikhri rehti hai. Ek dedicated website logon ko aapki journey, achievements, kaam aur contact details ek hi jagah dekhne ka mauka deti hai.',
          targetCustomers: [
            'Social workers & community leaders',
            'Public personalities',
            'Independent professionals & consultants',
            'Speakers & trainers',
            'Artists & creators',
            'Jo log apni credible personal identity banana chahte hain',
          ],
          deliverables: [
            'Professional personal portfolio websites',
            'Personal brand websites',
            'Biography aur journey pages',
            'Achievement aur contribution showcases',
            'Media aur publication sections',
            'Event aur activity galleries',
            'Contact aur enquiry forms',
            'Blog aur article sections',
            'Resume aur profile download features',
          ],
          ctaLabel: 'Apni Digital Identity Banayein',
        },
        {
          id: 'business-marketing',
          badge: '02 · Visibility & Customer Enquiries',
          headline: 'Apne Business Ko Online Dikhayein. Use Memorable Banayein.',
          problemStatement:
            'Kai businesses ke paas achha product ya service hoti hai, lekin online presence na hone se customers ko services, facilities, location ya contact details nahi mil paati—jisse trust aur roz ki enquiries dono kam ho jaati hain.',
          targetCustomers: [
            'Private schools & coaching centres',
            'Hotels & restaurants',
            'Media studios',
            'Local retailers & real estate',
            'Manufacturers & distributors',
            'Professional service providers',
          ],
          deliverables: [
            'Business profile, school aur coaching centre websites',
            'Hotel, restaurant aur media studio websites',
            'Product aur service catalogues',
            'Marketing landing pages aur photo galleries',
            'Enquiry aur lead-generation forms',
            'Google Maps location aur WhatsApp contact integration',
            'Search-friendly structure aur easy content updates',
          ],
          ctaLabel: 'Apna Business Online Grow Karein',
        },
        {
          id: 'business-management',
          badge: '03 · Core Operations & Automation',
          headline: 'Kam Manual Kaam. Behtar Business Management.',
          problemStatement:
            'Growing businesses aksar daily kaam paper registers, spreadsheets aur WhatsApp messages par chalate hain—jisse records rakhna, staff coordinate karna aur business performance samajhna mushkil ho jaata hai. Custom software aapke poore workflow ko ek reliable system mein laata hai.',
          targetCustomers: [
            'Private schools & institutes',
            'Grocery stores, marts & general stores',
            'Restaurants & hotels',
            'Retail businesses & distributors',
            'Small manufacturers',
            'Growing service teams',
          ],
          deliverables: [],
          ctaLabel: 'Apne Business Operations Automate Karein',
        },
      ],
      managementDomains: [
        {
          id: 'education',
          label: 'Schools & Institutes',
          items: [
            'School management systems',
            'Student aur teacher records',
            'Attendance management',
            'Fee records aur reports',
            'Examination aur result management',
            'Administrative dashboards',
          ],
        },
        {
          id: 'retail',
          label: 'Retail & Grocery Marts',
          items: [
            'Inventory management',
            'Product aur stock tracking',
            'Purchase aur sales records',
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
            'Table aur booking management',
            'Menu management',
            'Room management',
            'Staff management',
            'Revenue aur operational dashboards',
          ],
        },
        {
          id: 'general',
          label: 'Other Growing Businesses',
          items: [
            'Customer & CRM systems',
            'Employee management software',
            'Order aur workflow tracking',
            'Custom business dashboards',
            'Reporting aur daily insights',
          ],
        },
      ],
      platformOptions: [
        {
          title: 'Responsive Web Application',
          description:
            'Desktop, billing counter, tablet aur mobile browser par bina kisi install ke smoothly chalta hai.',
        },
        {
          title: 'Android Mobile Application',
          description:
            'Tab best hai jab field staff, store owners ya customers ko dedicated smartphone access chahiye.',
        },
        {
          title: 'Web + Mobile Application',
          description:
            'Office ke liye central web dashboard aur counter/field staff ke liye companion mobile access.',
        },
      ],
      whyEyebrow: 'Hamare Saath Kyun Kaam Karein',
      whyHeading: 'Technology Aapke Business Ke Hisaab Se Honi Chahiye, Ulta Nahi.',
      whyNote:
        'Ek founder-led early-stage initiative hone ke naate, har project ko personal attention milti hai—aage chalkar isme ek AI business guidance tool bhi joda jayega jo owners ko sahi digital options samajhne mein help kare.',
      differentiators: [
        {
          title: 'Business-First Thinking',
          description:
            'Technology ya development approach suggest karne se pehle hum aapka business samajhte hain.',
        },
        {
          title: 'Customized Solutions',
          description:
            'Har business alag tarah se chalta hai. Hum sab par ek hi template thopne ke bajaye aapke actual workflow par kaam karte hain.',
        },
        {
          title: 'Transparent Communication',
          description:
            'Development shuru karne se pehle scope, expected cost, timeline aur limitations saaf bataye jaate hain.',
        },
        {
          title: 'Seedhi Human Interaction',
          description:
            'Aap apni requirements seedha usi insaan se discuss karte hain jo solution samajhkar build kar raha hai.',
        },
        {
          title: 'Clear Project Progress',
          description:
            'Har stage aur milestone par aapko project ki clear visibility milti rehti hai.',
        },
        {
          title: 'Long-Term Partnership',
          description:
            'Launch ke baad rishta khatam nahi hota—business badhne ke saath hum software ko support aur improve karne mein madad karte hain.',
        },
      ],
      enquiryEyebrow: 'Apna Project Shuru Karein',
      enquiryHeading: 'Apne Project Ke Baare Mein Batayein.',
      enquirySubheading:
        'Apne business aur jo aap banana chahte hain uske baare mein thoda batayein. Aaiye requirement samajhkar sahi solution explore karte hain.',
      whatNextHeading: 'Aage kya hoga?',
      whatNextSteps: [
        '1. Hum aapke business category, problem aur goal ko review karenge.',
        '2. Clear discovery conversation schedule karne ke liye aapko email par reply milega.',
        '3. Kisi bhi commitment se pehle aapko honest scope aur estimate diya jayega.',
      ],
      directEmailLabel: 'Direct Email',
      formTitle: 'Project Enquiry Form',
      requiredNote: '* wale fields bharna zaroori hai.',
      fields: {
        fullName: 'Poora Naam',
        fullNamePlaceholder: 'Aapka poora naam',
        organization: 'Business / Organisation ka Naam',
        optionalTag: '(optional)',
        organizationPlaceholder: 'School, store, hotel, studio, ya company',
        email: 'Email Address',
        emailPlaceholder: 'you@gmail.com ya you@business.com',
        phone: 'Phone Number',
        phonePlaceholder: '10-digit mobile (jaise 9876543210 ya +91 ...)',
        digitsSuffix: 'digits',
        businessCategory: 'Business Category',
        serviceRequired: 'Kaunsi Service Chahiye',
        budget: 'Approximate Budget',
        timeline: 'Expected Timeline',
        problemDesc: 'Apni Problem ya Requirement Batayein',
        problemPlaceholder:
          'Batayein ki abhi aapka kaam kaise chalta hai aur aap software se kya solve karna chahte hain...',
        consentText:
          'Main yeh details share karne ki permission deta/deti hoon taaki Adarsh Singh meri requirement dekhkar email par reply kar sakein.',
        privacyPrefix: 'Privacy Notice:',
        privacyNotice:
          'Aapki details sirf aapke project enquiry ko review karne aur email par jawab dene ke liye use hongi. Koi data kisi third party ko nahi becha ya share nahi kiya jaata.',
      },
      businessCategoryLabels: {
        Education: 'Education (School / Coaching)',
        'Retail / Grocery': 'Retail / Grocery Store',
        'Restaurant / Hotel': 'Restaurant / Hotel',
        'Media / Creative': 'Media / Creative Studio',
        'Professional services': 'Professional Services',
        'Personal brand': 'Personal Brand',
        Other: 'Other',
      },
      serviceRequiredLabels: {
        'Personal Brand Website': 'Personal Brand Website',
        'Business / Marketing Website': 'Business / Marketing Website',
        'Business Management Application': 'Business Management Application',
        'Android Application': 'Android Application',
        'Website + Mobile Application': 'Website + Mobile Application',
        'Custom Software / Other': 'Custom Software / Other',
      },
      budgetLabels: {
        'Below ₹25,000': '₹25,000 se kam',
        '₹25,000–₹50,000': '₹25,000–₹50,000',
        '₹50,000–₹1 lakh': '₹50,000–₹1 lakh',
        '₹1–₹3 lakh': '₹1–₹3 lakh',
        'Above ₹3 lakh': '₹3 lakh se zyada',
        'Need consultation': 'Consultation chahiye',
      },
      timelineLabels: {
        'As soon as possible': 'Jitna jaldi ho sake',
        'Within one month': '1 mahine ke andar',
        'Within three months': '3 mahine ke andar',
        Flexible: 'Flexible',
      },
      submitEnquiryBtn: 'Project Enquiry Bhejein',
      prepareEnquiryBtn: 'Project Enquiry Taiyaar Karein',
      submittingBtn: 'Enquiry Bhej Rahe Hain...',
      noServerHint: 'Email / brief taiyaar karta hai (direct API ke liye VITE_CONTACT_ENDPOINT set karein)',
      submittedSuccessMsg:
        'Aapki project enquiry mil gayi hai! Requirement share karne ke liye shukriya—hum ise dekhkar jald email par reply karenge.',
      fallbackTitle: 'Aapki project enquiry bhejne ke liye taiyaar hai',
      fallbackDesc:
        'Yahan direct server endpoint set nahi hai, isliye aapka data waste nahi hua. Neeche diye button se pre-filled email kholein ya brief copy karein:',
      openEmailBtn: 'Pre-filled Email Kholein',
      copyBriefBtn: 'Brief Copy Karein',
      copiedBriefBtn: 'Brief Copy Ho Gaya',
      teaTalk: {
        badge: 'Developers, Founders aur Builders ke Liye',
        heading: 'Project Ke Liye Nahi Aaye? Aaiye Chai Par Baat Karte Hain.',
        paragraphs: [
          'Har achhi baat-cheet kisi business requirement se shuru nahi hoti.',
          'Ho sakta hai aap ek developer hon jo koi naya idea explore kar rahe hain, koi startup bana rahe hain, ya bas yeh jaanna chahte hain ki technology real-world problems kaise solve kar sakti hai.',
          'Mujhe connect karna, ideas exchange karna aur ek-doosre se seekhna achha lagega.',
        ],
        centralLine:
          'Agar aapko yeh idea interesting lagta hai, toh aaiye ek cup chai par baat karte hain.',
        ctaLabel: 'Chai Par Baat Karein ☕',
        linkedinAlt: 'Ya LinkedIn par message karein',
        formTitle: 'Hello Bolein aur Virtual Chai Par Baat Karein',
        formSub: 'Koi project scope zaroori nahi—bas batayein aap kya explore ya build kar rahe hain.',
        nameLabel: 'Naam',
        namePlaceholder: 'Aapka naam',
        contactLabel: 'Email ya Contact',
        contactPlaceholder: 'Email ya 10-digit mobile',
        profileLabel: 'LinkedIn / GitHub',
        profilePlaceholder: 'https://github.com/... ya linkedin.com/in/...',
        topicLabel: 'Kis baare mein baat karna chahenge?',
        topicPlaceholder: 'AI systems, startup ideas, engineering, collaboration...',
        messageLabel: 'Aapka Message',
        messagePlaceholder: 'Aap abhi kis cheez par kaam kar rahe hain ya curious hain?',
        sendBtn: 'Tea Talk Note Bhejein',
        prepareBtn: 'Tea Talk Email Taiyaar Karein',
        sendingBtn: 'Note Bhej Rahe Hain...',
        collapseBtn: 'Band Karein',
        successMsg: 'Aapka Tea Talk note pahunch gaya hai! Baat karne ke liye excited hoon.',
        fallbackTitle: 'Aapka Tea Talk note bhejne ke liye taiyaar hai',
        fallbackDesc: 'Neeche se pre-filled email app kholein ya message copy karein:',
        openEmailBtn: 'Pre-filled Email Kholein',
        copyBtn: 'Note Copy Karein',
        copiedBtn: 'Note Copy Ho Gaya',
        defaultTopic: 'Product building aur startup ideas',
      },
      validation: {
        fullNameRequired: 'Kripya apna poora naam likhein.',
        emailRequired: 'Kripya apna email address likhein.',
        emailInvalid: 'Kripya sahi email address likhein (jaise name@gmail.com).',
        emailDomainInvalid: 'Kripya sahi email domain likhein (jaise .com, .in, .org).',
        emailTypoPrefix: 'Kya aapka matlab @',
        emailTypoSuffix: ' tha? Kripya spelling check karein.',
        phoneAllowedChars:
          'Phone number mein sirf digits, space, hyphen aur shuru mein +91 hi ho sakta hai.',
        phonePlusPosition: '+ sign sirf number ke bilkul shuru mein aa sakta hai.',
        phoneIntlLength: (c) =>
          `International phone number 10 se 15 digits ka hona chahiye (abhi ${c} hain).`,
        phoneTenDigits: (c) => `Mobile number theek 10 digits ka hona chahiye (abhi ${c}/10 hain).`,
        problemMinLen:
          'Kripya apni problem ya zaroorat ke baare mein kam se kam 20 characters likhein.',
        consentRequired: 'Enquiry bhejne se pehle kripya consent checkbox tick karein.',
        teaNameRequired: 'Kripya apna naam likhein.',
        teaContactRequired: 'Kripya apna email ya 10-digit mobile likhein taaki main reply kar sakoon.',
        teaMessageMinLen: 'Kripya ek chhota note likhein ki aap kis baare mein baat karna chahte hain.',
        errorPrefix: 'Submission poora nahi ho saka (',
        errorSuffix:
          ')। Aapka data loss nahi hua—neeche diye button se email app se bhejein ya brief copy karein.',
        teaErrorSuffix: ')। Neeche se email app se bhejein ya message copy karein.',
      },
    },
  },

  hi: {
    nav: {
      subtitle: 'सिस्टम्स · AI/ML · प्रोडक्ट इंजीनियरिंग',
      home: 'होम',
      about: 'मेरे बारे में',
      services: 'सेवाएँ और संपर्क',
      letsTalk: 'बात करें',
    },
    footer: {
      navigationTitle: 'नेविगेशन',
      connectTitle: 'संपर्क सूत्र',
      home: 'होम',
      about: 'मेरे बारे में',
      services: 'सेवाएँ और संपर्क',
      builtWith: 'React, TypeScript और Tailwind CSS के साथ निर्मित।',
      philosophy:
        'मेरा मानना है कि तकनीक को केवल तकनीकी क्षमता दिखाने के लिए नहीं, बल्कि वास्तविक समस्याओं को हल करने के लिए होना चाहिए।',
      tagline: 'व्यावसायिक समस्याओं से डिजिटल समाधान तक।',
      headlineTitle: 'सॉफ़्टवेयर डेवलपर | AI/ML उत्साही | टेक्नोलॉजी उद्यमी',
    },
    home: {
      metaTitle: 'आदर्श सिंह — सॉफ़्टवेयर डेवलपर | AI/ML उत्साही | टेक्नोलॉजी उद्यमी',
      metaDescription:
        'आदर्श सिंह का पोर्टफोलियो — सॉफ़्टवेयर डेवलपर, AI/ML सिस्टम्स बिल्डर और उभरते टेक्नोलॉजी उद्यमी जो व्यावहारिक सॉफ़्टवेयर और AI-आधारित बिज़नेस समाधान बनाते हैं।',
      headlineTitle: 'सॉफ़्टवेयर डेवलपर | AI/ML उत्साही | टेक्नोलॉजी उद्यमी',
      heroHeadline: 'मैं ऐसी तकनीक बनाता हूँ जो विचारों को वास्तविक प्रभाव में बदलती है।',
      heroSubheading:
        'मैं एक सॉफ़्टवेयर डेवलपर हूँ जो AI, इंटेलिजेंट सिस्टम्स और व्यावहारिक डिजिटल समाधानों पर काम करता है। मुझे जटिल व्यावसायिक समस्याओं को समझकर उन्हें भरोसेमंद सॉफ़्टवेयर उत्पादों में बदलना पसंद है।',
      exploreWorkCta: 'मेरा व्यक्तिगत काम देखें',
      buildSomethingCta: 'आइए कुछ बनाते हैं',
      brandTagline: 'व्यावसायिक समस्याओं से डिजिटल समाधान तक।',
      selectedWorkEyebrow: 'चयनित इंजीनियरिंग कार्य',
      featuredHeading: 'प्रमुख प्रोजेक्ट्स',
      featuredSubheading:
        'एजेंटिक AI, MLOps क्लाउड पाइपलाइन, RAG माइक्रोसर्विसेज़ और इंटेलिजेंट बिज़नेस एप्लिकेशन में बने संपूर्ण सिस्टम्स।',
      viewAllGithub: 'GitHub पर सभी देखें',
      liveDemo: 'लाइव डेमो',
      caseStudy: 'केस स्टडी',
      problemLabel: 'समस्या विवरण',
      whyBuiltLabel: 'यह क्यों बनाया गया',
      architectureLabel: 'सिस्टम आर्किटेक्चर और कार्यप्रणाली',
      featuresLabel: 'मुख्य विशेषताएँ',
      challengesLabel: 'सामने आई चुनौतियाँ',
      viewGithubRepo: 'GitHub रिपॉज़िटरी देखें',
      openLiveDemo: 'लाइव डेमो खोलें',
      close: 'बंद करें',
      capabilitiesEyebrow: 'क्षमताएँ',
      whatIDoHeading: 'मैं क्या करता हूँ',
      whatIDoSubheading:
        'भरोसेमंद उत्पाद तैयार करने के लिए फुल-स्टैक सॉफ़्टवेयर डेवलपमेंट, AI/ML इंजीनियरिंग और क्वालिटी ऑटोमेशन का संयोजन।',
      capabilities: [
        {
          id: 'web-dev',
          title: 'कस्टम वेब डेवलपमेंट',
          description:
            'स्पष्टता, तेज़ गति और आसान उपयोग के लिए बनाई गई रिस्पॉन्सिव कंपनी वेबसाइट्स, प्रोडक्ट इंटरफ़ेस और आधुनिक React + Tailwind वेब ऐप्स।',
        },
        {
          id: 'business-apps',
          title: 'बिज़नेस एप्लिकेशन और सॉफ़्टवेयर',
          description:
            'वास्तविक कार्यप्रणाली के अनुसार तैयार किए गए फुल-स्टैक इंटरनल टूल्स, डैशबोर्ड, ऑथेंटिकेशन और डेटाबेस-आधारित FastAPI सिस्टम्स।',
        },
        {
          id: 'ai-ml',
          title: 'AI/ML और इंटेलिजेंट एप्लिकेशन',
          description:
            'व्यावहारिक RAG डॉक्यूमेंट असिस्टेंट, मल्टी-एजेंट LangGraph वर्कफ़्लो, प्रेडिक्टिव ML पाइपलाइन और उपयोगी LLM इंटीग्रेशन।',
        },
        {
          id: 'automation',
          title: 'ऑटोमेशन और डिजिटल बदलाव',
          description:
            'Playwright एंड-टू-एंड टेस्ट ऑटोमेशन, CI/CD पाइपलाइन, Docker कंटेनराइज़ेशन और क्लाउड डिप्लॉयमेंट जो मैनुअल मेहनत घटाते हैं।',
        },
      ],
      ventureLabel: 'प्रारंभिक पहल · मेरा टेक्नोलॉजी वेंचर',
      ventureTitle: 'तकनीक हर व्यवसाय के लिए सुलभ होनी चाहिए।',
      ventureDesc:
        'अपने इंजीनियरिंग कार्य के साथ, मैं एक प्रारंभिक टेक्नोलॉजी-सर्विसेज़ पहल की नींव रख रहा हूँ ताकि छोटे और बढ़ते व्यवसाय बिना किसी तकनीकी उलझन के व्यावहारिक सॉफ़्टवेयर अपना सकें।',
      ventureDisclaimer:
        'वर्तमान में यह एक प्रारंभिक संस्थापक पहल है — जो पारदर्शी योजना, सीधी बातचीत और ठोस परिणामों पर केंद्रित है।',
      ventureCta: 'मैं क्या बना रहा हूँ, देखें',
      ventureGoalsHeading: 'व्यवसाय मालिकों को कैसे मदद मिलती है',
      ventureGoals: [
        'कोई भी सॉफ़्टवेयर सुझाने से पहले रोज़मर्रा की संचालन चुनौतियों को समझना।',
        'व्यवसाय के लिए सबसे सरल और उपयोगी तकनीकी समाधान तय करना।',
        'ऐसी कस्टम वेबसाइट्स, डैशबोर्ड और बिज़नेस ऐप्स बनाना जिन्हें टीम आसानी से उपयोग कर सके।',
        'बिना कार्यप्रणाली को जटिल बनाए डिजिटल टूल्स को सहजता से अपनाने में सहायता करना।',
        'व्यवसाय बढ़ने के साथ निरंतर तकनीकी सहयोग और सुधार प्रदान करना।',
      ],
      finalPhilosophy:
        'मेरा मानना है कि तकनीक को केवल क्षमता दिखाने के लिए नहीं, वास्तविक समस्याओं को हल करने के लिए होना चाहिए।',
      finalHeading:
        'कोई विचार या व्यावसायिक चुनौती है? आइए चर्चा करें कि तकनीक कैसे मदद कर सकती है।',
      finalPrimaryCta: 'बातचीत शुरू करें',
      finalSecondaryCta: 'मेरी यात्रा पढ़ें',
      projectsById: {
        'cognify-ai': {
          subtitle: 'फुल-स्टैक एजेंटिक AI कॉग्निटिव रिकॉल और मूल्यांकन प्लेटफ़ॉर्म',
          solutionOverview:
            'React 19 + FastAPI पर आधारित एक फुल-स्टैक प्लेटफ़ॉर्म, जिसमें दो LangGraph वर्कफ़्लो हैं: एक सत्यापित कंटेंट जेनरेशन लूप और एक पैरेलल 4-एजेंट मूल्यांकन पाइपलाइन (Writing और Whisper Voice Recall सहित)।',
          problem:
            'केवल पढ़ने से लगता है कि विषय समझ आ गया, लेकिन बिना देखे मुख्य अवधारणाओं को सटीक रूप से याद करके लिखना या बोलना कठिन होता है।',
          whyBuilt:
            'निष्क्रिय पढ़ाई को एक मापने योग्य एक्टिव-रिकॉल अभ्यास में बदलने के लिए, जहाँ AI केवल एक अंक नहीं बल्कि याद रहे और छूटे हुए बिंदुओं का स्पष्ट विश्लेषण दे।',
          architecture: [
            'React 19 + Vite + Tailwind CSS UI (सेटअप, टाइम्ड रीडिंग, राइटिंग/वॉयस रिकॉल, हिस्ट्री, 4-टैब इंस्पेक्टर)',
            'JWT ऑथेंटिकेशन और Neon PostgreSQL (लोकल SQLite फ़ॉलबैक) के साथ FastAPI REST API',
            'LangGraph कंटेंट ग्राफ़: जनरेट → शब्द-सीमा और विषय सत्यापन → रीजनरेट लूप',
            'LangGraph पैरेलल मूल्यांकन ग्राफ़: साझा OpenAI एम्बेडिंग्स → सिमैंटिक समानता (25%), कॉन्सेप्ट कवरेज (35%), बैच NLI सटीकता (25%), भाषा स्पष्टता (15%)',
            'LangSmith लाइव ट्रेसिंग और 6-केस गोल्डन इवेल सूट',
          ],
          features: [
            'दोहरे रिकॉल मोड: टाइम्ड राइटिंग एडिटर और OpenAI Whisper (`whisper-1`) वॉयस रिकॉर्डिंग',
            'सटीक वेटेड स्कोरिंग इंजन (0–100) और याद रहे व छूटे हुए विषयों का विवरण',
            'पढ़ते समय बैकग्राउंड एम्बेडिंग प्री-वार्मिंग और LRU कैश (512 आइटम्स)',
            'यूज़र अकाउंट्स, सेव की गई हिस्ट्री और Docker + Render क्लाउड डिप्लॉयमेंट',
          ],
          challenges: [
            'शुरुआती लोकल HuggingFace मॉडल्स ~60–90 सेकंड लेते थे; OpenAI क्लाउड, इंडेक्स्ड बैच NLI और साझा एम्बेडिंग से समय ~10 गुना घटकर ~5 सेकंड हो गया।',
            'वाक्य-आधारित समानता और GPT कॉन्सेप्ट जाँच के ज़रिए गोल्डन इवेल सूट में 100% सटीकता हासिल की।',
          ],
        },
        'insuresense-ai': {
          subtitle: 'एंड-टू-एंड MLOps वाहन बीमा अनुमान पाइपलाइन',
          solutionOverview:
            'एक मॉड्यूलर Python + FastAPI ML सिस्टम जो MongoDB Atlas से डेटा लेकर स्कीमा जाँचता है, SMOTEENN और RandomForest से ट्रेनिंग करता है, बेहतर मॉडल AWS S3 में सहेजता है और Docker + ECR + GitHub Actions से EC2 पर डिप्लॉय होता है।',
          problem:
            'ग्राहक वाहन बीमा खरीदेगा या नहीं, इसका अनुमान केवल नोटबुक मॉडल से नहीं चलता—इसके लिए विश्वसनीय डेटा पाइपलाइन, स्कीमा जाँच और स्वचालित क्लाउड डिप्लॉयमेंट ज़रूरी है।',
          whyBuilt:
            'एक उत्पादन-स्तरीय MLOps आर्किटेक्चर बनाने के लिए जहाँ डेटा इंजेशन, S3 मॉडल तुलना और CI/CD डिप्लॉयमेंट एक साथ काम करें।',
          architecture: [
            'MongoDB Atlas डेटा इंजेशन → YAML-आधारित स्कीमा सत्यापन',
            'StandardScaler, MinMaxScaler और SMOTEENN क्लास-इम्बैलेंस प्रोसेसिंग',
            'RandomForestClassifier ट्रेनिंग + AWS S3 प्रोडक्शन मॉडल के साथ तुलना',
            'S3 से प्रोडक्शन मॉडल लोड करने वाला FastAPI वेब UI और प्रेडिक्शन एंडपॉइंट्स',
            'GitHub Actions CI/CD द्वारा Docker इमेज निर्माण, AWS ECR पुश और EC2 डिप्लॉयमेंट',
          ],
          features: [
            'पूर्णतः मॉड्यूलर पाइपलाइन संरचना (`data_ingestion` से `model_pusher` तक)',
            'स्वचालित S3 मॉडल गेट—केवल बेहतर प्रदर्शन पर ही नया मॉडल लाइव होता है',
            'GitHub Actions + EC2 सेफ-होस्टेड रनर द्वारा ~80% कम मैनुअल डिप्लॉयमेंट प्रयास',
          ],
          challenges: [
            'बीमा डेटा में भारी क्लास असंतुलन को प्रीप्रोसेसिंग बंडल के भीतर SMOTEENN से संभालना।',
            'AWS IAM, ECR और EC2 रनर को जोड़कर सुचारु क्लाउड अपडेट सुनिश्चित करना।',
          ],
        },
        'deal-scorer': {
          subtitle: 'इंटेलिजेंट B2B लीड प्राथमिकता इंजन (ML + GPT)',
          solutionOverview:
            'व्यावहारिक और कंपनी संकेतों पर प्रशिक्षित `GradientBoostingRegressor` को `GPT-4o-mini` विश्लेषण के साथ जोड़ता है—सिंगल लीड और बल्क CSV रैंकिंग के लिए एक साफ़ Streamlit ऐप में।',
          problem:
            'पारंपरिक CRM नियम-आधारित अंक देते हैं जो ग्राहक के वास्तविक इरादे को नहीं समझ पाते और यह स्पष्ट नहीं करते कि किस लीड को प्राथमिकता दी जाए।',
          whyBuilt:
            'B2B सेल्स टीमों को सटीक ML स्कोर के साथ स्पष्ट कारण और अगला व्यावहारिक कदम दिखाने के लिए।',
          architecture: [
            '5,000 सिंथेटिक लीड्स पर ट्रेनिंग पाइपलाइन (`data_gen.py`) और MAE सत्यापन',
            'Scikit-learn GradientBoostingRegressor के साथ ऑर्डिनल/लॉग-ट्रांसफ़ॉर्म्ड फ़ीचर्स',
            'OpenAI `gpt-4o-mini` द्वारा 2-वाक्य व्याख्या और एक्शन सुझाव',
            'मैनुअल स्कोरिंग और बल्क CSV एक्सपोर्ट के लिए टू-टैब Streamlit इंटरफ़ेस',
          ],
          features: [
            'HOT (70–100), WARM (40–69) और COLD (0–39) बैज के साथ 0–100 लीड स्कोर',
            'संदर्भ-आधारित अगले कदम ("Call within 24h", "Send case study")',
            'सैकड़ों लीड्स को एक साथ रैंक करने के लिए बल्क CSV अपलोड व डाउनलोड',
          ],
          challenges: [
            'अत्यधिक ट्रैफ़िक मानों के असर को रोकने के लिए लॉग ट्रांसफ़ॉर्मेशन का उपयोग।',
            'LLM की व्याख्या को केवल वास्तविक ML स्कोर और इनपुट संकेतों तक सीमित रखना।',
          ],
        },
        'documind-ai': {
          subtitle: 'बहुभाषी एजेंटिक RAG दस्तावेज़ प्रणाली (English · हिन्दी · Hinglish)',
          solutionOverview:
            'React 18 + TypeScript + FastAPI पर आधारित फुल-स्टैक प्लेटफ़ॉर्म, जो LangGraph और PostgreSQL (pgvector HNSW) से संचालित है—इसमें SSE स्ट्रीमिंग, संपादनीय OpenAI वॉयस ट्रांसक्रिप्शन, PyMuPDF + Tesseract OCR और इनलाइन `[filename, p. N]` पेज साइटेशन शामिल हैं।',
          problem:
            'लंबे PDF, DOCX और TXT दस्तावेज़ों में सटीक उत्तर ढूँढने में काफी समय लगता है—और अधिकतर टूल्स हिन्दी या Hinglish प्रश्नों पर सत्यापित पेज संदर्भ नहीं देते।',
          whyBuilt:
            'एक सिंगल-ओरिजिन, सुरक्षित RAG प्लेटफ़ॉर्म बनाने के लिए जहाँ उपयोगकर्ता एक बार दस्तावेज़ अपलोड करके English, हिन्दी या Hinglish में टेक्स्ट या आवाज़ से सटीक प्रश्न पूछ सकें।',
          architecture: [
            'Render पर सिंगल-ओरिजिन React 18 + TypeScript SPA और FastAPI बैकएंड (HttpOnly DB सत्र कुकीज़ और CSRF सुरक्षा सहित)',
            'PyMuPDF + Tesseract OCR (`eng` + `hin`), टोकन-आधारित चंकिंग और प्राइवेट Supabase Storage के साथ साझा डॉक्यूमेंट वर्कस्पेस',
            'बहुभाषी LangGraph RAG पाइपलाइन: भाषा पहचान → तकनीकी-शब्द सुरक्षित अनुवाद → 1536d OpenAI एम्बेडिंग्स और pgvector HNSW खोज',
            '2,000-टोकन इनपुट बजट (`tiktoken`) + 600-टोकन आउटपुट सीमा, लाइव SSE स्ट्रीमिंग और साक्ष्य न मिलने पर स्पष्ट अस्वीकृति',
            'LangGraph PostgresSaver चेकपॉइंट्स और Map-Reduce सारांश के साथ प्रति यूज़र 3 स्थायी चैट थ्रेड्स',
          ],
          features: [
            'टेक्स्ट या संपादनीय वॉयस ट्रांसक्रिप्ट द्वारा English, हिन्दी और Hinglish में सटीक प्रश्नोत्तर',
            'प्रॉम्प्ट में शामिल चंक्स से सीधे जनरेट किए गए इनलाइन पेज संदर्भ (`[filename, p. N]`)',
            'सिंगल-ओरिजिन सुरक्षा: Argon2id हैशिंग, SHA-256 अपारदर्शी सत्र और localStorage में शून्य टोकन',
            'Render + Supabase PostgreSQL (`pgvector`) पर लाइव क्लाउड डिप्लॉयमेंट',
          ],
          challenges: [
            'हिन्दी और Hinglish प्रश्नों में तकनीकी शब्दों व देवनागरी लिपि को अनुवाद और वेक्टर खोज के दौरान सटीक बनाए रखना।',
            'फ्री टियर इंफ्रास्ट्रक्चर पर सख्त 2,000-टोकन बजट, क्रॉस-प्रोसेस लॉक और Supavisor पूलर संगतता सुनिश्चित करना।',
          ],
        },
      },
    },
    about: {
      metaTitle: 'आदर्श सिंह के बारे में — अनुभव, कौशल और शिक्षा',
      metaDescription:
        'KNIT सुल्तानपुर में शिक्षा, Alt Digital Technologies और HCLTech इंटर्नशिप तथा आदर्श सिंह के तकनीकी कौशल की जानकारी।',
      eyebrow: 'मेरे बारे में',
      heading: 'व्यावहारिक सॉफ़्टवेयर और इंटेलिजेंट सिस्टम्स का निर्माण',
      shortIntro:
        'KNIT सुल्तानपुर से कंप्यूटर साइंस (B.Tech CSE, 2023–2027) का छात्र, जिसे QA ऑटोमेशन और डेटा साइंस इंटर्नशिप का व्यावहारिक अनुभव है। मैं फुल-स्टैक AI एप्लिकेशन बना रहा हूँ और एक व्यावहारिक टेक्नोलॉजी-सर्विसेज़ पहल की ओर काम कर रहा हूँ।',
      shortRole: 'सॉफ़्टवेयर डेवलपर और AI सिस्टम्स बिल्डर',
      highlights: [
        { label: 'शिक्षा', value: 'B.Tech CSE · KNIT सुल्तानपुर (8.0 CGPA)' },
        { label: 'हैकथॉन', value: 'Top 30 / 1,284 टीमें · IIT भुवनेश्वर' },
        { label: 'समस्या समाधान', value: '350+ DSA और 50+ MySQL प्रश्न' },
        { label: 'कैंपस नेतृत्व', value: 'प्लेसमेंट कोऑर्डिनेटर · 500+ छात्र' },
      ],
      timelineEyebrow: 'समयरेखा',
      timelineHeading: 'मेरी व्यावसायिक यात्रा',
      timelineSubheading:
        'सत्यापित इंटर्नशिप अनुभव, कैंपस नेतृत्व और कंप्यूटर साइंस शिक्षा।',
      badgeInternship: 'इंटर्नशिप',
      badgeEducation: 'शिक्षा',
      badgeLeadership: 'नेतृत्व',
      timelineById: {
        'alt-digital': {
          title: 'QA ऑटोमेशन इंटर्न',
          organization: 'Alt Digital Technologies',
          period: 'जून 2026 – वर्तमान',
          summary:
            'प्रोडक्शन वेब प्लेटफ़ॉर्म के लिए स्वचालित एंड-टू-एंड टेस्टिंग इंफ्रास्ट्रक्चर का निर्माण।',
          bullets: [
            'Playwright और JavaScript का उपयोग करके प्रोडक्शन वेब प्लेटफ़ॉर्म के लिए एंड-टू-एंड स्वचालित टेस्ट कवरेज तैयार किया।',
            'कई डेटासेट्स पर पैरामीटराइज़्ड टेस्ट चलाने के लिए डेटा-ड्रिवन टेस्टिंग फ़्रेमवर्क बनाया, जिससे मैनुअल रिग्रेशन प्रयास कम हुआ।',
          ],
        },
        hcltech: {
          title: 'डेटा साइंस इंटर्न',
          organization: 'HCLTech',
          period: 'जुलाई 2026 – अगस्त 2026',
          summary:
            'इलेक्ट्रॉनिक-नोज़ सेंसर टाइम-सीरीज़ डेटा पर डीप लर्निंग सीक्वेंस जेनरेशन और सत्यापन।',
          bullets: [
            'कोलंबियन कॉफ़ी गुणवत्ता वर्गीकरण के लिए PyTorch में सिंथेटिक E-Nose टाइम-सीरीज़ डेटा बनाने वाला Transformer मॉडल तैयार किया।',
            'रियल, सिंथेटिक और हाइब्रिड डेटासेट्स पर LSTM क्लासिफ़ायर्स ट्रेन करके वर्गीकरण सटीकता में सुधार सिद्ध किया।',
          ],
        },
        'placement-coord': {
          title: 'प्लेसमेंट कोऑर्डिनेटर',
          organization: 'KNIT सुल्तानपुर · करियर डेवलपमेंट टीम',
          period: 'कैंपस नेतृत्व',
          summary:
            'संस्थान में छात्रों की प्लेसमेंट तैयारी और कॉर्पोरेट भर्ती प्रक्रियाओं का समन्वय।',
          bullets: [
            '500+ छात्रों को तकनीकी तैयारी और प्लेसमेंट के लिए मार्गदर्शन।',
            'कॉर्पोरेट भागीदारों के साथ प्लेसमेंट ड्राइव आयोजित करने हेतु करियर डेवलपमेंट टीम का नेतृत्व।',
          ],
        },
        'gdg-knit': {
          title: 'AI/ML कोर मेंबर',
          organization: 'Google Developer Group (GDG), KNIT सुल्तानपुर',
          period: 'समुदाय और सह-शिक्षण',
          summary:
            'कैंपस डेवलपर्स के लिए AI/ML वर्कशॉप और तकनीकी सत्रों में सक्रिय योगदान।',
          bullets: [
            'छात्रों के लिए व्यावहारिक AI/ML कार्यशालाओं और ज्ञान-साझाकरण सत्रों का आयोजन व सहयोग।',
          ],
        },
        funtoosh: {
          title: 'कोऑर्डिनेटर, फ़नतूश क्लब',
          organization: 'लिटरेरी काउंसिल, KNIT सुल्तानपुर',
          period: 'कैंपस समुदाय',
          summary:
            'सामुदायिक जुड़ाव और टीम उत्साह बढ़ाने के लिए स्टैंड-अप कॉमेडी व हास्य सत्रों का संचालन।',
          bullets: [
            'सहयोग और संवाद कौशल बढ़ाने वाले कैंपस साहित्यिक व हास्य कार्यक्रमों की योजना और संचालन।',
          ],
        },
        'knit-btech': {
          title: 'B.Tech — कंप्यूटर साइंस एवं इंजीनियरिंग',
          organization: 'कमला नेहरू इंस्टीट्यूट ऑफ टेक्नोलॉजी (KNIT), सुल्तानपुर',
          period: '2023 – 2027',
          summary: 'कंप्यूटर साइंस, सॉफ़्टवेयर सिस्टम्स और AI/ML पर केंद्रित स्नातक डिग्री।',
          bullets: [
            'मुख्य CS विषयों (OOP, DSA, DBMS, ऑपरेटिंग सिस्टम, कंप्यूटर नेटवर्क) में CGPA: 8.0 / 10.0।',
            'Bellatrix 2024 हैकथॉन विजेता और Tech Zephyr 2025 ML हैकथॉन (IIT भुवनेश्वर) में Top 30 / 1,284 टीमें।',
          ],
        },
      },
      achievementsHeading: 'प्रमुख उपलब्धियाँ और प्रतियोगिताएँ',
      achievements: [
        {
          title: 'Top 30 / 1,284 टीमें — Tech Zephyr 2025 ML हैकथॉन',
          detail: 'IIT भुवनेश्वर · राष्ट्रीय स्तर पर शीर्ष 2.3% में स्थान।',
        },
        {
          title: 'विजेता — Bellatrix 2024 हैकथॉन',
          detail: 'प्रथम और द्वितीय वर्ष के छात्रों के लिए कॉलेज-स्तरीय हैकथॉन।',
        },
        {
          title: '350+ DSA और 50+ MySQL प्रश्न हल',
          detail: 'LeetCode, CodeChef और GeeksforGeeks पर निरंतर अभ्यास।',
        },
      ],
      skillsEyebrow: 'सत्यापित तकनीकी कौशल',
      skillsHeading: 'तकनीकी कौशल',
      skillsSubheading:
        'इंटर्नशिप और प्रोजेक्ट्स में उपयोग किए गए टूल्स, फ़्रेमवर्क और कंप्यूटर साइंस सिद्धांत।',
      skillGroupsByCategory: {
        'Programming Languages': {
          title: 'प्रोग्रामिंग भाषाएँ',
          description: 'सिस्टम्स इंजीनियरिंग, ML मॉडलिंग और बैकएंड सेवाओं के लिए मुख्य भाषाएँ।',
        },
        'Frontend Development': {
          title: 'फ्रंटएंड डेवलपमेंट',
          description: 'रिस्पॉन्सिव इंटरफ़ेस, वेब ऐप्स और इंटरैक्टिव डैशबोर्ड।',
        },
        'Backend Development': {
          title: 'बैकएंड डेवलपमेंट',
          description: 'REST APIs, स्कीमा सत्यापन, ऑथेंटिकेशन और सर्वर सेवाएँ।',
        },
        'AI & Machine Learning': {
          title: 'AI और मशीन लर्निंग',
          description: 'एंड-टू-एंड मॉडलिंग, एजेंटिक ऑर्केस्ट्रेशन, RAG पाइपलाइन और डीप लर्निंग।',
        },
        Databases: {
          title: 'डेटाबेस',
          description: 'रिलेशनल डेटाबेस, डॉक्यूमेंट स्टोर और वेक्टर सर्च।',
        },
        'Cloud & DevOps': {
          title: 'क्लाउड और DevOps',
          description: 'कंटेनराइज़्ड डिप्लॉयमेंट, मॉडल रजिस्ट्री और स्वचालित CI/CD पाइपलाइन।',
        },
        'Testing & Automation': {
          title: 'टेस्टिंग और ऑटोमेशन',
          description: 'ब्राउज़र E2E रिग्रेशन सूट और LLM मूल्यांकन बेंचमार्क।',
        },
        'Developer Tools & CS Core': {
          title: 'डेवलपर टूल्स और CS सिद्धांत',
          description: 'वर्ज़न कंट्रोल और कंप्यूटर साइंस की बुनियादी अवधारणाएँ।',
        },
      },
      resumeEyebrow: 'रिज़्यूमे',
      resumeHeading: 'मेरा रिज़्यूमे देखें',
      resumeDesc:
        'एक ही PDF में मेरी शैक्षणिक योग्यता, इंटर्नशिप, प्रोजेक्ट्स और तकनीकी कौशल का पूरा विवरण।',
      viewResumeBtn: 'रिज़्यूमे देखें',
      downloadPdfBtn: 'PDF डाउनलोड करें',
    },
    servicesPage: {
      metaTitle: 'सेवाएँ और संपर्क — कस्टम वेबसाइट्स और बिज़नेस ऐप्स | आदर्श सिंह',
      metaDescription:
        'हम आपके व्यवसाय की वास्तविक ज़रूरतों के अनुसार वेबसाइट्स, कस्टम डिजिटल समाधान और बिज़नेस मैनेजमेंट एप्लिकेशन बनाते हैं।',
      heroBadge: 'संस्थापक-नेतृत्व वाली तकनीकी सेवाएँ · प्रारंभिक पहल',
      heroHeading:
        'हम सिर्फ़ वेबसाइट या ऐप नहीं बनाते। हम आपके व्यवसाय की वास्तविक ज़रूरतों के अनुसार तकनीक बनाते हैं।',
      heroSubheading: 'कस्टमाइज़्ड. किफ़ायती. भरोसेमंद.',
      heroPrimaryCta: 'अपने प्रोजेक्ट के बारे में बताएँ',
      heroSecondaryCta: 'तीनों सेवाएँ देखें',
      pillarsEyebrow: 'हमारी तीन प्रमुख सेवाएँ',
      pillars: [
        {
          title: '1. पर्सनल ब्रांड वेबसाइट्स',
          sub: 'डिजिटल पहचान, पोर्टफोलियो और विश्वसनीयता',
          href: '#service-personal',
        },
        {
          title: '2. बिज़नेस और मार्केटिंग वेबसाइट्स',
          sub: 'ऑनलाइन पहचान, कैटलॉग और ग्राहक पूछताछ',
          href: '#service-business',
        },
        {
          title: '3. बिज़नेस मैनेजमेंट ऐप्स',
          sub: 'दैनिक कार्य और संचालन के लिए वेब व मोबाइल सॉफ़्टवेयर',
          href: '#service-management',
        },
      ],
      servicesEyebrow: 'आपकी डिजिटल उपस्थिति बनाने, सुधारने और प्रबंधित करने के तीन तरीके',
      servicesHeading: 'आपके साथ काम करने के तीन व्यावहारिक तरीके',
      servicesSubheading:
        'अपने वर्तमान लक्ष्य के अनुसार श्रेणी चुनें—हर समाधान आपके काम करने के वास्तविक तरीके पर आधारित होता है।',
      builtForLabel: 'किसके लिए उपयोगी',
      idealForLabel: 'किसके लिए उपयुक्त',
      showPersonalBuilds: 'देखें हम क्या बना सकते हैं',
      hidePersonalBuilds: 'सूची छिपाएँ',
      showBusinessFeatures: 'वेबसाइट सुविधाएँ देखें',
      hideBusinessFeatures: 'सुविधाएँ छिपाएँ',
      primaryFocusBadge: 'मुख्य दीर्घकालिक प्राथमिकता',
      byIndustryEyebrow: 'उद्योग के अनुसार हम क्या बना सकते हैं',
      platformOptionsLabel: 'लचीले प्लेटफ़ॉर्म विकल्प',
      platformOptionsNote:
        'हम बिना आवश्यकता के मोबाइल ऐप का सुझाव नहीं देते—सही विकल्प आपके कार्य, उपयोगकर्ताओं और बजट पर निर्भर करता है।',
      managementExtraNote: 'एंड्रॉइड या संयुक्त वेब + मोबाइल सिस्टम के लिए भी उपलब्ध।',
      services: [
        {
          id: 'personal-brand',
          badge: '01 · व्यक्तिगत डिजिटल पहचान',
          headline: 'आपके काम को एक मज़बूत डिजिटल पहचान मिलनी चाहिए।',
          problemStatement:
            'बहुत से लोग सराहनीय कार्य कर रहे हैं, लेकिन उनकी जानकारी अलग-अलग सोशल मीडिया प्लेटफ़ॉर्म पर बिखरी रहती है। एक समर्पित वेबसाइट लोगों को एक ही स्थान पर आपकी यात्रा, उपलब्धियाँ, योगदान और संपर्क विवरण देखने की सुविधा देती है।',
          targetCustomers: [
            'सामाजिक कार्यकर्ता व सामुदायिक नेतृत्व',
            'सार्वजनिक व्यक्तित्व',
            'स्वतंत्र पेशेवर व सलाहकार',
            'वक्ता और प्रशिक्षक',
            'कलाकार और क्रिएटर्स',
            'अपनी विश्वसनीय पहचान बनाने वाले व्यक्ति',
          ],
          deliverables: [
            'प्रोफेशनल पर्सनल पोर्टफोलियो वेबसाइट',
            'पर्सनल ब्रांड वेबसाइट',
            'जीवनी और यात्रा पृष्ठ',
            'उपलब्धियों और योगदान का प्रदर्शन',
            'मीडिया और प्रकाशन अनुभाग',
            'कार्यक्रम और गतिविधि गैलरी',
            'संपर्क और पूछताछ फ़ॉर्म',
            'ब्लॉग और लेख अनुभाग',
            'रिज़्यूमे व प्रोफ़ाइल डाउनलोड सुविधा',
          ],
          ctaLabel: 'आइए आपकी डिजिटल पहचान बनाएँ',
        },
        {
          id: 'business-marketing',
          badge: '02 · ऑनलाइन पहचान और ग्राहक पूछताछ',
          headline: 'अपने व्यवसाय को ऑनलाइन दिखाएँ। इसे यादगार बनाएँ।',
          problemStatement:
            'कई व्यवसायों के पास बेहतरीन उत्पाद या सेवा होती है, लेकिन एक भरोसेमंद वेबसाइट न होने से ग्राहक उनकी सेवाओं, सुविधाओं, स्थान या संपर्क विवरण को आसानी से नहीं ढूँढ पाते—जिससे भरोसा और पूछताछ दोनों प्रभावित होते हैं।',
          targetCustomers: [
            'निजी स्कूल और कोचिंग सेंटर',
            'होटल और रेस्टोरेंट',
            'मीडिया स्टूडियो',
            'स्थानीय दुकानदार व रियल एस्टेट',
            'निर्माता और वितरक',
            'पेशेवर सेवा प्रदाता',
          ],
          deliverables: [
            'बिज़नेस प्रोफ़ाइल, स्कूल और कोचिंग वेबसाइट',
            'होटल, रेस्टोरेंट और मीडिया स्टूडियो वेबसाइट',
            'उत्पाद और सेवा कैटलॉग',
            'मार्केटिंग लैंडिंग पेज और फ़ोटो गैलरी',
            'ग्राहक पूछताछ और लीड फ़ॉर्म',
            'गूगल मैप्स लोकेशन और WhatsApp संपर्क सुविधा',
            'सर्च-अनुकूल संरचना और आसान कंटेंट अपडेट',
          ],
          ctaLabel: 'आइए आपका व्यवसाय ऑनलाइन बढ़ाएँ',
        },
        {
          id: 'business-management',
          badge: '03 · मुख्य संचालन और ऑटोमेशन',
          headline: 'कम मैनुअल काम। बेहतर बिज़नेस मैनेजमेंट।',
          problemStatement:
            'बढ़ते व्यवसाय अक्सर रोज़ का काम रजिस्टर, अलग-अलग स्प्रेडशीट और WhatsApp संदेशों पर चलाते हैं—जिससे रिकॉर्ड सँभालना, कर्मचारियों से समन्वय करना और व्यवसाय का प्रदर्शन समझना कठिन हो जाता है। कस्टम सॉफ़्टवेयर आपके पूरे कार्य को एक व्यवस्थित सिस्टम में लाता है।',
          targetCustomers: [
            'निजी स्कूल और शिक्षण संस्थान',
            'किराना स्टोर, मार्ट और जनरल स्टोर',
            'रेस्टोरेंट और होटल',
            'रिटेल व्यवसाय और वितरक',
            'छोटे निर्माता',
            'बढ़ती सेवा टीमें',
          ],
          deliverables: [],
          ctaLabel: 'आइए अपने बिज़नेस ऑपरेशन्स को आसान बनाएँ',
        },
      ],
      managementDomains: [
        {
          id: 'education',
          label: 'शिक्षण संस्थान',
          items: [
            'स्कूल मैनेजमेंट सिस्टम',
            'छात्र और शिक्षक रिकॉर्ड',
            'उपस्थिति (Attendance) प्रबंधन',
            'फीस रिकॉर्ड और रिपोर्ट्स',
            'परीक्षा और परिणाम प्रबंधन',
            'प्रशासनिक डैशबोर्ड',
          ],
        },
        {
          id: 'retail',
          label: 'रिटेल और किराना स्टोर',
          items: [
            'इन्वेंट्री प्रबंधन',
            'उत्पाद और स्टॉक ट्रैकिंग',
            'खरीद और बिक्री रिकॉर्ड',
            'सप्लायर प्रबंधन',
            'कर्मचारी प्रबंधन',
            'बिक्री रिपोर्ट्स',
          ],
        },
        {
          id: 'hospitality',
          label: 'रेस्टोरेंट और होटल',
          items: [
            'ऑर्डर प्रबंधन',
            'टेबल और बुकिंग प्रबंधन',
            'मेनू प्रबंधन',
            'रूम प्रबंधन',
            'स्टाफ प्रबंधन',
            'राजस्व और संचालन डैशबोर्ड',
          ],
        },
        {
          id: 'general',
          label: 'अन्य बढ़ते व्यवसाय',
          items: [
            'ग्राहक और CRM सिस्टम',
            'कर्मचारी प्रबंधन सॉफ़्टवेयर',
            'ऑर्डर और कार्य ट्रैकिंग',
            'कस्टम बिज़नेस डैशबोर्ड',
            'दैनिक रिपोर्टिंग और जानकारी',
          ],
        },
      ],
      platformOptions: [
        {
          title: 'रिस्पॉन्सिव वेब एप्लिकेशन',
          description:
            'डेस्कटॉप कंप्यूटर, बिलिंग काउंटर, टैबलेट और मोबाइल ब्राउज़र पर बिना कुछ इंस्टॉल किए आसानी से चलता है।',
        },
        {
          title: 'एंड्रॉइड मोबाइल एप्लिकेशन',
          description:
            'जब फील्ड स्टाफ, दुकान मालिक या ग्राहकों को समर्पित स्मार्टफोन ऐप की आवश्यकता हो।',
        },
        {
          title: 'वेब + मोबाइल एप्लिकेशन',
          description:
            'ऑफिस के लिए केंद्रीय वेब डैशबोर्ड और काउंटर या फील्ड उपयोग के लिए मोबाइल एक्सेस।',
        },
      ],
      whyEyebrow: 'हमारे साथ क्यों जुड़ें',
      whyHeading: 'तकनीक आपके व्यवसाय के अनुसार होनी चाहिए, न कि व्यवसाय तकनीक के अनुसार।',
      whyNote:
        'एक प्रारंभिक संस्थापक पहल के रूप में हर प्रोजेक्ट को सीधा व्यक्तिगत ध्यान मिलता है—और आगे व्यवसाय मालिकों को तकनीकी विकल्प समझाने हेतु एक AI मार्गदर्शन टूल जोड़ने की योजना है।',
      differentiators: [
        {
          title: 'व्यवसाय-प्रथम सोच',
          description:
            'कोई भी तकनीक सुझाने से पहले हम आपके व्यवसाय और उसकी चुनौतियों को समझते हैं।',
        },
        {
          title: 'कस्टमाइज़्ड समाधान',
          description:
            'हर व्यवसाय अलग तरह से काम करता है। हम एक ही टेम्पलेट थोपने के बजाय आपकी वास्तविक कार्यप्रणाली के अनुसार समाधान बनाते हैं।',
        },
        {
          title: 'पारदर्शी संवाद',
          description:
            'विकास शुरू करने से पहले कार्यक्षेत्र, अनुमानित लागत, समयसीमा और सीमाएँ स्पष्ट रूप से बताई जाती हैं।',
        },
        {
          title: 'सीधा मानवीय संवाद',
          description:
            'आप अपनी आवश्यकताएँ सीधे उसी व्यक्ति से साझा करते हैं जो समाधान को समझकर विकसित कर रहा है।',
        },
        {
          title: 'स्पष्ट प्रोजेक्ट प्रगति',
          description: 'प्रोजेक्ट के हर चरण और पड़ाव की जानकारी आपको नियमित रूप से मिलती है।',
        },
        {
          title: 'दीर्घकालिक साझेदारी',
          description:
            'डिप्लॉयमेंट के बाद हमारा साथ समाप्त नहीं होता; व्यवसाय बढ़ने के साथ हम सिस्टम को सँभालने में सहयोग करते हैं।',
        },
      ],
      enquiryEyebrow: 'अपना प्रोजेक्ट शुरू करें',
      enquiryHeading: 'मुझे अपने प्रोजेक्ट के बारे में बताएँ।',
      enquirySubheading:
        'अपने व्यवसाय और आप क्या बनवाना चाहते हैं, इसके बारे में थोड़ी जानकारी साझा करें। आइए आवश्यकता समझकर सही समाधान तय करते हैं।',
      whatNextHeading: 'आगे क्या होगा?',
      whatNextSteps: [
        '1. हम आपकी व्यावसायिक श्रेणी, चुनौती और लक्ष्य की समीक्षा करेंगे।',
        '2. स्पष्ट चर्चा के लिए आपको ईमेल के माध्यम से उत्तर भेजा जाएगा।',
        '3. किसी भी निर्णय से पहले आपको ईमानदार कार्यक्षेत्र और अनुमान मिलेगा।',
      ],
      directEmailLabel: 'सीधा ईमेल',
      formTitle: 'प्रोजेक्ट पूछताछ फ़ॉर्म',
      requiredNote: '* चिह्नित फ़ील्ड भरना आवश्यक है।',
      fields: {
        fullName: 'पूरा नाम',
        fullNamePlaceholder: 'आपका पूरा नाम',
        organization: 'व्यवसाय / संस्था का नाम',
        optionalTag: '(वैकल्पिक)',
        organizationPlaceholder: 'स्कूल, स्टोर, होटल, स्टूडियो या कंपनी',
        email: 'ईमेल पता',
        emailPlaceholder: 'you@gmail.com या you@business.com',
        phone: 'फ़ोन नंबर',
        phonePlaceholder: '10 अंकों का मोबाइल नंबर (जैसे 9876543210)',
        digitsSuffix: 'अंक',
        businessCategory: 'व्यवसाय की श्रेणी',
        serviceRequired: 'आवश्यक सेवा',
        budget: 'अनुमानित बजट',
        timeline: 'अपेक्षित समयसीमा',
        problemDesc: 'समस्या या आवश्यकता का संक्षिप्त विवरण',
        problemPlaceholder:
          'बताएँ कि अभी आपका काम कैसे चलता है और आप सॉफ़्टवेयर से क्या हल करना चाहते हैं...',
        consentText:
          'मैं यह जानकारी साझा करने की सहमति देता/देती हूँ ताकि आदर्श सिंह मेरी आवश्यकता देखकर ईमेल द्वारा उत्तर दे सकें।',
        privacyPrefix: 'गोपनीयता सूचना:',
        privacyNotice:
          'आपकी जानकारी का उपयोग केवल आपके प्रोजेक्ट अनुरोध की समीक्षा करने और ईमेल से उत्तर देने के लिए किया जाता है। कोई भी डेटा किसी तीसरे पक्ष के साथ साझा या बेचा नहीं जाता।',
      },
      businessCategoryLabels: {
        Education: 'शिक्षा (स्कूल / कोचिंग)',
        'Retail / Grocery': 'रिटेल / किराना स्टोर',
        'Restaurant / Hotel': 'रेस्टोरेंट / होटल',
        'Media / Creative': 'मीडिया / क्रिएटिव स्टूडियो',
        'Professional services': 'पेशेवर सेवाएँ',
        'Personal brand': 'पर्सनल ब्रांड',
        Other: 'अन्य',
      },
      serviceRequiredLabels: {
        'Personal Brand Website': 'पर्सनल ब्रांड वेबसाइट',
        'Business / Marketing Website': 'बिज़नेस / मार्केटिंग वेबसाइट',
        'Business Management Application': 'बिज़नेस मैनेजमेंट एप्लिकेशन',
        'Android Application': 'एंड्रॉइड एप्लिकेशन',
        'Website + Mobile Application': 'वेबसाइट + मोबाइल एप्लिकेशन',
        'Custom Software / Other': 'कस्टम सॉफ़्टवेयर / अन्य',
      },
      budgetLabels: {
        'Below ₹25,000': '₹25,000 से कम',
        '₹25,000–₹50,000': '₹25,000–₹50,000',
        '₹50,000–₹1 lakh': '₹50,000–₹1 लाख',
        '₹1–₹3 lakh': '₹1–₹3 लाख',
        'Above ₹3 lakh': '₹3 लाख से अधिक',
        'Need consultation': 'परामर्श आवश्यक है',
      },
      timelineLabels: {
        'As soon as possible': 'जितना जल्दी हो सके',
        'Within one month': 'एक महीने के भीतर',
        'Within three months': 'तीन महीने के भीतर',
        Flexible: 'लचीला (Flexible)',
      },
      submitEnquiryBtn: 'प्रोजेक्ट पूछताछ भेजें',
      prepareEnquiryBtn: 'प्रोजेक्ट पूछताछ तैयार करें',
      submittingBtn: 'पूछताछ भेजी जा रही है...',
      noServerHint: 'ईमेल / विवरण तैयार करता है (डायरेक्ट API हेतु VITE_CONTACT_ENDPOINT सेट करें)',
      submittedSuccessMsg:
        'आपकी प्रोजेक्ट पूछताछ प्राप्त हो गई है! जानकारी साझा करने के लिए धन्यवाद—हम इसे देखकर शीघ्र ईमेल से संपर्क करेंगे।',
      fallbackTitle: 'आपकी प्रोजेक्ट पूछताछ भेजने के लिए तैयार है',
      fallbackDesc:
        'इस वातावरण में डायरेक्ट सर्वर एंडपॉइंट सेट नहीं है, इसलिए आपका विवरण सुरक्षित रखा गया है। नीचे दिए बटन से ईमेल ऐप खोलें या विवरण कॉपी करें:',
      openEmailBtn: 'तैयार ईमेल खोलें',
      copyBriefBtn: 'विवरण कॉपी करें',
      copiedBriefBtn: 'विवरण कॉपी हो गया',
      teaTalk: {
        badge: 'डेवलपर्स, संस्थापकों और बिल्डर्स के लिए',
        heading: 'प्रोजेक्ट के लिए नहीं आए? आइए चाय पर बात करते हैं।',
        paragraphs: [
          'हर अच्छी बातचीत किसी व्यावसायिक आवश्यकता से शुरू नहीं होती।',
          'हो सकता है आप एक डेवलपर हों जो किसी नए विचार पर काम कर रहे हैं, कोई स्टार्टअप बना रहे हैं, या बस यह जानने में रुचि रखते हैं कि तकनीक वास्तविक समस्याओं को कैसे हल कर सकती है।',
          'मुझे जुड़ने, विचारों का आदान-प्रदान करने और एक-दूसरे से सीखने में खुशी होगी।',
        ],
        centralLine:
          'अगर आपको यह विचार दिलचस्प लगता है, तो आइए एक कप चाय पर बात करते हैं।',
        ctaLabel: 'आइए चाय पर चर्चा करें ☕',
        linkedinAlt: 'या LinkedIn पर संदेश भेजें',
        formTitle: 'नमस्ते कहें और वर्चुअल चाय पर बात करें',
        formSub: 'किसी प्रोजेक्ट स्कोप की ज़रूरत नहीं—बस बताएँ कि आप क्या खोज रहे हैं या बना रहे हैं।',
        nameLabel: 'नाम',
        namePlaceholder: 'आपका नाम',
        contactLabel: 'ईमेल या संपर्क',
        contactPlaceholder: 'ईमेल या 10 अंकों का मोबाइल नंबर',
        profileLabel: 'LinkedIn / GitHub',
        profilePlaceholder: 'https://github.com/... या linkedin.com/in/...',
        topicLabel: 'आप किस विषय पर बात करना चाहेंगे?',
        topicPlaceholder: 'AI सिस्टम्स, स्टार्टअप विचार, इंजीनियरिंग, सहयोग...',
        messageLabel: 'आपका संदेश',
        messagePlaceholder: 'आप अभी किस विषय पर काम कर रहे हैं या उत्सुक हैं?',
        sendBtn: 'चाय-चर्चा संदेश भेजें',
        prepareBtn: 'चाय-चर्चा ईमेल तैयार करें',
        sendingBtn: 'संदेश भेजा जा रहा है...',
        collapseBtn: 'बंद करें',
        successMsg: 'आपका संदेश प्राप्त हो गया है! आपसे जुड़ने की प्रतीक्षा रहेगी।',
        fallbackTitle: 'आपका संदेश भेजने के लिए तैयार है',
        fallbackDesc: 'नीचे से तैयार ईमेल खोलें या संदेश कॉपी करें:',
        openEmailBtn: 'तैयार ईमेल खोलें',
        copyBtn: 'संदेश कॉपी करें',
        copiedBtn: 'संदेश कॉपी हो गया',
        defaultTopic: 'उत्पाद निर्माण और स्टार्टअप विचार',
      },
      validation: {
        fullNameRequired: 'कृपया अपना पूरा नाम दर्ज करें।',
        emailRequired: 'कृपया अपना ईमेल पता दर्ज करें।',
        emailInvalid: 'कृपया सही ईमेल पता दर्ज करें (जैसे name@gmail.com)।',
        emailDomainInvalid: 'कृपया सही ईमेल डोमेन दर्ज करें (जैसे .com, .in, .org)।',
        emailTypoPrefix: 'क्या आपका मतलब @',
        emailTypoSuffix: ' था? कृपया स्पेलिंग जाँचें।',
        phoneAllowedChars:
          'फ़ोन नंबर में केवल अंक, स्पेस, हाइफ़न और प्रारंभ में +91 हो सकता है।',
        phonePlusPosition: '+ चिह्न केवल नंबर के प्रारंभ में ही आ सकता है।',
        phoneIntlLength: (c) =>
          `अंतर्राष्ट्रीय फ़ोन नंबर 10 से 15 अंकों का होना चाहिए (अभी ${c} अंक हैं)।`,
        phoneTenDigits: (c) =>
          `मोबाइल नंबर ठीक 10 अंकों का होना चाहिए (अभी ${c}/10 अंक हैं)।`,
        problemMinLen:
          'कृपया अपनी समस्या या आवश्यकता के बारे में कम से कम 20 अक्षर लिखें।',
        consentRequired: 'पूछताछ भेजने से पहले कृपया सहमति चेकबॉक्स चुनें।',
        teaNameRequired: 'कृपया अपना नाम दर्ज करें।',
        teaContactRequired:
          'कृपया अपना ईमेल या 10 अंकों का मोबाइल नंबर दर्ज करें ताकि मैं उत्तर दे सकूँ।',
        teaMessageMinLen:
          'कृपया संक्षेप में लिखें कि आप किस विषय पर बात करना चाहते हैं।',
        errorPrefix: 'सबमिशन पूरा नहीं हो सका (',
        errorSuffix:
          ')। आपकी जानकारी सुरक्षित है—नीचे दिए बटन से ईमेल ऐप द्वारा भेजें या विवरण कॉपी करें।',
        teaErrorSuffix: ')। नीचे से ईमेल ऐप द्वारा भेजें या संदेश कॉपी करें।',
      },
    },
  },
};
