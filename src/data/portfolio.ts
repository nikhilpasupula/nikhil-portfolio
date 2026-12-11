export type ProjectCategory = 'AI & ML' | 'Cloud & Agents' | 'Full Stack';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  metricBadge: string;
  description: string;
  problem: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  gradient: string;
  featured: boolean;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  accent: 'teal' | 'indigo' | 'emerald' | 'sky';
  items: string[];
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  badge: string;
  description: string;
  highlights: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  detail: string;
  type: 'Certification' | 'Hackathon';
}

export const PROFILE = {
  brand: 'NP.dev',
  name: 'Nikhil Pasupula',
  badge: 'AI/ML Engineer • Full Stack Developer',
  headlinePrefix: "Hi, I'm",
  taglineLead: 'Everything begins as a tough problem to solve…',
  taglineSub: 'Until I engineer it into something intelligent, scalable, and clean.',
  resumePath: '/Nikhil_Pasupula_Resume.pdf',
  email: 'nikhilpasupula8550@gmail.com',
  phone: '+91-8688517021',
  location: 'Hyderabad, India',
  github: 'https://github.com/nikhilpasupula',
  linkedin: 'https://www.linkedin.com/in/nikhil-pasupula-765079328/',
  codechef: 'https://www.codechef.com/users/nikhil_8555',
  heroHighlights: [
    'PyTorch & Transformers',
    'AWS Serverless & Agents',
    'Full Stack TypeScript',
    '8.95 CGPA @ IARE',
  ],
  mindsetLines: [
    { text: 'const mindset = "research → build → ship";', color: 'text-teal-300' },
    { text: 'train(modelsWithPurpose);', color: 'text-slate-300' },
    { text: 'architect(serverlessCloudAPIs);', color: 'text-indigo-300' },
    { text: 'measure(realWorldBenchmarks);', color: 'text-sky-300' },
    { text: 'return betterEveryDay;', color: 'text-emerald-300' },
  ],
  about: {
    heading: 'Curiosity turned into engineering real-world systems.',
    paragraphs: [
      "I'm a Computer Science (AI & ML) undergraduate at the Institute of Aeronautical Engineering, Hyderabad (CGPA: 8.95), driven by building systems that bridge machine learning research and production software.",
      'From training Transformer architectures on physiological signals and flood telemetry to architecting serverless AWS Bedrock workflows and full-stack campus portals serving 900+ students, I focus on measurable accuracy, clean architecture, and reliable execution.',
      'Not just prototypes — engineered to run, tested with rigor, and built to solve real problems.',
    ],
    stats: [
      { value: '8.95', label: 'B.Tech CGPA (AI & ML)' },
      { value: '3', label: 'Industry Internships' },
      { value: '98.9%', label: 'BioVid Transformer Acc.' },
    ],
  },
  education: [
    {
      period: '2024 – Present',
      degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
      institution: 'Institute of Aeronautical Engineering, Hyderabad',
      score: 'CGPA: 8.95',
    },
    {
      period: '2022 – 2024',
      degree: 'Intermediate (MPC)',
      institution: 'Narayana Junior College, Hyderabad',
      score: 'Score: 956 / 1000',
    },
    {
      period: '2022',
      degree: 'CBSE Class X',
      institution: 'Fortune Butterfly Senior Secondary High School, Hyderabad',
      score: '83.4%',
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'AI, Deep Learning & Data Science',
    subtitle: 'Transformers, forecasting, computer vision & statistical ML',
    accent: 'teal',
    items: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Scikit-Learn',
      'Temporal Fusion Transformers',
      'CNN / BiLSTM / ViT',
      'OpenCV',
      'Pandas & NumPy',
      'Matplotlib & Seaborn',
      'Tableau',
    ],
  },
  {
    title: 'Cloud, AI Agents & MLOps',
    subtitle: 'Serverless AWS architectures, guardrails & workflow orchestration',
    accent: 'indigo',
    items: [
      'AWS Lambda',
      'API Gateway',
      'Amazon Bedrock',
      'DynamoDB',
      'EventBridge & SNS',
      'AWS SAM',
      'n8n Automation',
      'Ollama & Local RAG',
      'Pytest',
      'Docker',
    ],
  },
  {
    title: 'Full Stack & UI Engineering',
    subtitle: 'Responsive web apps, REST backends & interactive dashboards',
    accent: 'emerald',
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Flask',
      'Streamlit',
      'REST APIs',
      'Tailwind CSS',
      'HTML5 & CSS3',
      'Figma UI/UX',
    ],
  },
  {
    title: 'Languages, Databases & Core CS',
    subtitle: 'Strong algorithmic foundations and systems thinking',
    accent: 'sky',
    items: [
      'Python',
      'Java',
      'SQL',
      'SQLite',
      'PostgreSQL',
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'floodguard-ai',
    title: 'FloodGuard AI',
    subtitle: 'Hybrid Temporal Forecasting & Early Warning Engine',
    category: 'AI & ML',
    metricBadge: '30/45/60m Horizon',
    description:
      'A hybrid flash-flood prediction and early warning system combining a Temporal Fusion Transformer (TFT) and Multi-Head Attention GRU with a physics-inspired risk engine, GIS geofencing, and live citizen alerting.',
    problem:
      'Conventional flood alerts react too late or rely on coarse thresholds without spatial impact zones or time-to-impact estimates.',
    architecture:
      'Data Preprocessing → Feature Engineering → Physics-Inspired Risk Engine + Temporal Fusion Transformer → Hybrid Probability & Time-to-Impact → Folium GIS Impact Zone & Citizen Alerts.',
    highlights: [
      'Forecasts flood probability across 30, 45, and 60-minute horizons with replay validation.',
      'Combines PyTorch Temporal Fusion Transformer + Multi-Head Attention GRU with physics risk scoring.',
      'Interactive Streamlit, Folium, and Plotly command dashboard with geofenced impact mapping.',
    ],
    stack: ['PyTorch', 'Temporal Fusion Transformer', 'Scikit-Learn', 'Pandas', 'Streamlit', 'Folium', 'Plotly'],
    githubUrl: 'https://github.com/nikhilpasupula/FlashFloodEarlyWarning',
    gradient: 'from-teal-500/25 via-cyan-500/10 to-indigo-500/25',
    featured: true,
  },
  {
    id: 'strands-sre-guardrail',
    title: 'Strands-SRE Guardrail',
    subtitle: 'Blast-Radius Gatekeeper for Autonomous Cloud Ops',
    category: 'Cloud & Agents',
    metricBadge: '15.2x Faster · 95.5ms',
    description:
      'An autonomous cloud SRE agent built for the AWS Agent Experience Hackathon, pairing Amazon Bedrock with Strands Decider 2B to triage CloudWatch alerts and block hallucinated destructive AWS operations.',
    problem:
      'Autonomous AI agents managing cloud infrastructure risk executing ungrounded or catastrophic actions like unintended database drops or instance terminations.',
    architecture:
      'CloudWatch Alert → Strands Decider 2B Triage (~50ms) → Amazon Bedrock Root-Cause Reasoning → Strands Decider 2B Blast-Radius Gate (95.5ms, confidence >= 0.85) → Automated boto3 Execution or Human-in-the-Loop Slack/SNS approval.',
    highlights: [
      'Benchmarked at 95.50 ms decision latency vs. 1,450.40 ms for Bedrock reflection (15.2x faster).',
      'Deterministic calibrated float gatekeeper costing $0.00 per 1,000 guardrail decisions.',
      'Enforces strict prompt grounding and blast-radius risk classification before any boto3 execution.',
    ],
    stack: ['Python', 'Amazon Bedrock', 'Strands Decider 2B', 'AWS boto3', 'CloudWatch', 'SNS'],
    githubUrl: 'https://github.com/nikhilpasupula/strands-sre-guardrail',
    gradient: 'from-indigo-500/25 via-violet-500/10 to-teal-500/20',
    featured: true,
  },
  {
    id: 'pain-recognition',
    title: 'Clinical Pain Recognition',
    subtitle: 'BioVid Physiological Signal Classification (CNN + Transformer)',
    category: 'AI & ML',
    metricBadge: '98.9% Test Accuracy',
    description:
      'A 5-class clinical pain intensity classification pipeline trained on 8,004 physiological signal records (ECG, EMG, GSR — 136 features) using a custom CNN + Transformer Encoder with multi-head self-attention.',
    problem:
      'Objective clinical pain assessment is challenging when patients cannot self-report accurately, requiring reliable multi-modal physiological signal modeling.',
    architecture:
      'Min-Max Feature Scaling → Stratified Split → 1D CNN Feature Extractor + Positional Embeddings + Transformer Encoder (Multi-Head Self-Attention) → 5-Class Pain Severity Stratification.',
    highlights: [
      'Achieved 98.9% test accuracy and 98.8% macro F1 on 8,004 BioVid dataset records.',
      'Benchmarked against Random Forest (69.4%), CNN-BiLSTM, and CNN-BiLSTM-BiGRU architectures.',
      'Evaluated rigorously with macro Precision, Recall, F1 diagnostics, and cross-validation.',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'PyTorch', 'Scikit-Learn', 'Multi-Head Attention'],
    githubUrl: 'https://github.com/nikhilpasupula/Pain-Recognition-With-Physiological-Signals.',
    gradient: 'from-emerald-500/25 via-teal-500/10 to-sky-500/25',
    featured: true,
  },
  {
    id: 'airwindow',
    title: 'AirWindow',
    subtitle: 'Serverless AWS Respiratory Health & AQI Action Planner',
    category: 'Cloud & Agents',
    metricBadge: '24 Pytest Tests · 11 Languages',
    description:
      'A multilingual serverless AWS application converting hourly AQI forecasts into personalized ventilation-scaled window, walking, and running guidance for asthma, elderly, child, and pregnant cohorts.',
    problem:
      'Generic AQI numbers force people to guess when it is safe to ventilate homes or exercise outdoors, ignoring breathing-rate differences and forecast drift.',
    architecture:
      'Browser → API Gateway → AWS Lambda + DynamoDB Cache + Amazon Bedrock (11 Indian languages) | EventBridge (3h schedule) → TinyFish Station Calibration → DynamoDB + SNS Filtered Alerts.',
    highlights: [
      'Ventilation-scaled thresholds (2.5x walking / 5x running breathing rates) and 10-min air-change slots.',
      'Scheduled EventBridge 6-hour ground-truth drift calibration paired with Amazon Bedrock briefings.',
      'Full Infrastructure-as-Code with AWS SAM and validated via 24 automated pytest unit and API tests.',
    ],
    stack: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'EventBridge', 'SNS', 'Amazon Bedrock', 'AWS SAM', 'Pytest'],
    githubUrl: 'https://github.com/nikhilpasupula/Airwindow',
    gradient: 'from-sky-500/25 via-teal-500/10 to-indigo-500/25',
    featured: true,
  },
  {
    id: 'iare-attendance-portal',
    title: 'IARE Faculty Attendance Portal',
    subtitle: 'Production Campus Portal & Vector PDF Reporting System',
    category: 'Full Stack',
    metricBadge: '929 Students · 8 Batches',
    description:
      'A full-stack faculty attendance management and official vector PDF reporting portal built for IARE AI Experience Centre, supporting 929 students across 8 batches with scrypt auth and dual SQLite/PostgreSQL persistence.',
    problem:
      'Managing daily FN/AN attendance and generating standardized institutional PDF/Excel reports across 8 large B.Tech cohorts manually is slow and error-prone.',
    architecture:
      'React + TypeScript SPA → Node.js REST Backend (scrypt + HMAC HTTP-only sessions) → Dual SQLite / PostgreSQL Storage → Client-side Vector PDF & Excel (.xlsx) Report Engine.',
    highlights: [
      'Pre-loaded 929 students across Groups A & B (A1–A4, B1–B4) with instant batch and branch filtering.',
      'Generates official IARE Presentees, Absentees, and Consolidated vector PDFs plus .xlsx exports.',
      'Cloud-ready with Dockerfile, Render blueprint, and zero-config local SQLite fallback.',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'SQLite', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    githubUrl: 'https://github.com/nikhilpasupula/iare-attendance-portal',
    gradient: 'from-teal-500/25 via-emerald-500/10 to-cyan-500/25',
    featured: true,
  },
  {
    id: 'omnigap-ai',
    title: 'OmniGap AI',
    subtitle: 'Resume Gap Analysis & Career Trajectory Intelligence Engine',
    category: 'AI & ML',
    metricBadge: 'NLP Skill Mapping',
    description:
      'An AI-powered resume gap analysis and career trajectory engine that compares candidate profiles against target role requirements, surfaces missing competencies, and maps structured upskilling roadmaps.',
    problem:
      'Students and job seekers struggle to see exact technical gaps between their current resume and specific industry role benchmarks.',
    architecture:
      'Resume & Role Ingestion → NLP Skill Extraction & Normalization → Gap Scoring Engine → Career Trajectory Readiness & Upskilling Blueprint.',
    highlights: [
      'Extracts structured skills, projects, and experience signals from candidate resumes.',
      'Computes role-readiness alignment and pinpoints prioritized skill gaps.',
      'Documented with complete system architecture, methodology flowcharts, and academic report.',
    ],
    stack: ['Python', 'NLP', 'Machine Learning', 'Data Analytics', 'SVG Architecture'],
    githubUrl: 'https://github.com/nikhilpasupula/OmniGap-AI',
    gradient: 'from-violet-500/25 via-indigo-500/10 to-teal-500/25',
    featured: true,
  },
  {
    id: 'transunet-segmentation',
    title: 'TransUNet Medical Segmentation',
    subtitle: 'CNN + Vision Transformer Biomedical Boundary Delineation',
    category: 'AI & ML',
    metricBadge: 'Dice & IoU Evaluated',
    description:
      'Implemented the hybrid TransUNet architecture in PyTorch combining convolutional feature extraction with Vision Transformer (ViT) global self-attention for 224×224 medical image segmentation.',
    problem:
      'Pure CNN U-Nets struggle to capture long-range global context across complex biomedical structures.',
    architecture:
      'Paired Medical Images & Masks (224×224) → Augmentation Pipeline → Hybrid CNN Encoder + ViT Attention Bottleneck → Skip-Connected U-Net Decoder → Dice & IoU Evaluation.',
    highlights: [
      'Combines local spatial precision of CNNs with global context modeling from Vision Transformers.',
      'Evaluated pixel-level boundary delineation via Dice Coefficient, IoU, and visual mask overlays.',
    ],
    stack: ['PyTorch', 'Vision Transformer', 'U-Net', 'OpenCV', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/nikhilpasupula/TransUnet-Project',
    gradient: 'from-cyan-500/25 via-sky-500/10 to-indigo-500/25',
    featured: false,
  },
  {
    id: 'autonomous-inbox-executive',
    title: 'Autonomous Inbox Executive (AIE)',
    subtitle: 'Local Multi-Agent RAG Email Triage & Gmail Draft Engine',
    category: 'Cloud & Agents',
    metricBadge: 'Local Llama 3.1 + RAG',
    description:
      'A privacy-first local multi-agent RAG system built with n8n, Ollama Llama 3.1, Nomic text embeddings, and Gmail Drafts to classify incoming emails, check calendar availability, and prepare human-reviewed replies.',
    problem:
      'Automated email responders risk hallucinating or sending inappropriate replies externally without human oversight.',
    architecture:
      'Gmail Trigger → n8n Orchestrator → Triage Agent (Ollama Llama 3.1) + Nomic Vector Memory + Calendar Layer → Response Agent → Human-in-the-Loop Gmail Drafts.',
    highlights: [
      'Runs completely locally with Ollama Llama 3.1 and Nomic Text Embeddings for data privacy.',
      'Uses Gmail Drafts as a deterministic human-in-the-loop safety layer before sending.',
    ],
    stack: ['n8n', 'Ollama (Llama 3.1)', 'Nomic Embeddings', 'RAG', 'Gmail API'],
    githubUrl: 'https://github.com/nikhilpasupula/n8n-ai-agents',
    gradient: 'from-amber-500/20 via-teal-500/10 to-indigo-500/25',
    featured: false,
  },
  {
    id: 'fake-image-detector',
    title: 'Fake Image Detection API & Web App',
    subtitle: 'PyTorch ResNet-18 Deepfake & Manipulation Classifier',
    category: 'Full Stack',
    metricBadge: 'ResNet-18 + Flask API',
    description:
      'An end-to-end deep learning web application using a fine-tuned PyTorch ResNet-18 CNN served via a CORS-enabled Flask REST endpoint to classify authentic vs. manipulated or AI-generated images.',
    problem:
      'AI-generated and manipulated images spread rapidly online, requiring fast and accessible verification endpoints.',
    architecture:
      'Web Upload UI → Flask REST API (/predict) → OpenCV/PIL 224×224 Preprocessing → PyTorch ResNet-18 Binary Classifier → Real/Fake Prediction JSON.',
    highlights: [
      'Trained and evaluated with Accuracy, Precision, Recall, and ROC-AUC diagnostics.',
      'Lightweight CPU inference via Flask REST API with instant JSON classification output.',
    ],
    stack: ['Python', 'PyTorch', 'ResNet-18', 'Flask', 'OpenCV', 'HTML5/CSS3'],
    githubUrl: 'https://github.com/nikhilpasupula/fake-image-detection',
    gradient: 'from-rose-500/20 via-indigo-500/10 to-teal-500/25',
    featured: false,
  },
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    period: 'Sep 2026',
    role: 'Virtual Data Science with Python Apprentice Intern',
    organization: 'YuvaIntern (Henry Harvin Education / NSDC)',
    badge: 'Data Science',
    description:
      'Applied end-to-end Data Science workflows in Python covering data cleaning, hypothesis testing, EDA, statistical visualization, and predictive modeling.',
    highlights: [
      'Executed formal statistical inference across 117-year monsoon datasets (1901–2017) and multi-week analytical deliverables.',
      'Credential ID: YI/2026/196926/433330.',
    ],
  },
  {
    period: '2026',
    role: 'Machine Learning & Data Analytics Intern',
    organization: 'ShadowFox',
    badge: 'ML Engineering',
    description:
      'Engineered end-to-end predictive regression pipelines and exploratory retail analytics in Python using Pandas, StandardScaler, and Scikit-Learn.',
    highlights: [
      'Built Gradient Boosting (R² = 0.92) and Random Forest (R² = 0.88) pipelines with feature-importance analysis.',
      'Analyzed 9,000+ retail transaction records to uncover category profitability and discount impact.',
    ],
  },
  {
    period: '2026',
    role: 'Web Development Intern',
    organization: 'SkillCraft Technology',
    badge: 'Frontend',
    description:
      'Developed responsive web applications, modular UI components, and interactive DOM experiences using HTML5, CSS3, and JavaScript.',
    highlights: [
      'Built cross-browser responsive layouts optimized for both desktop and mobile viewports.',
    ],
  },
  {
    period: '2024 – Present',
    role: 'B.Tech in CSE (AI & ML) — 8.95 CGPA',
    organization: 'Institute of Aeronautical Engineering, Hyderabad',
    badge: 'Academics & Hackathons',
    description:
      'Building core foundations in Data Structures, Algorithms, OOP, DBMS, Operating Systems, and Deep Learning while competing in national hackathons.',
    highlights: [
      "Competed in HackIIITD (ESYA'26, IIIT Delhi — Team Madhav_X) and Winter Coding Contest 6.0 (ACM VNRVJIET).",
      'Built and shipped the IARE Faculty Attendance Portal used across 8 B.Tech batches (929 students).',
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: 'Introduction to Machine Learning',
    issuer: 'NPTEL (IIT / SWAYAM)',
    detail: 'Score: 73% · Elite Certification (8-Week Course, 3 Academic Credits)',
    type: 'Certification',
  },
  {
    title: 'Technology Job Simulation (Coding)',
    issuer: 'Deloitte (Forage)',
    detail: 'Completed practical software engineering & unified telemetry transformation tasks',
    type: 'Certification',
  },
  {
    title: 'AI Agents & n8n No-Code Agent Builder',
    issuer: 'Simplilearn',
    detail: 'Completed AI Agents for Beginners & workflow agent orchestration tracks',
    type: 'Certification',
  },
  {
    title: 'Tableau Certification',
    issuer: 'SunGlare Technologies',
    detail: 'Data visualization, KPI dashboards, and commercial analytics reporting',
    type: 'Certification',
  },
  {
    title: "HackIIITD (ESYA'26)",
    issuer: 'IIIT Delhi',
    detail: 'National Hackathon Participant (Team Madhav_X)',
    type: 'Hackathon',
  },
  {
    title: 'Winter Coding Contest 6.0',
    issuer: 'ACM Chapter, VNRVJIET',
    detail: 'Competitive Programming Contest Participant',
    type: 'Hackathon',
  },
];

export const CODING_PROFILES = [
  { name: 'GitHub', detail: '28+ Repositories', url: 'https://github.com/nikhilpasupula' },
  { name: 'CodeChef', detail: 'nikhil_8555 · 500+ Rating', url: 'https://www.codechef.com/users/nikhil_8555' },
  { name: 'LinkedIn', detail: 'Connect & Profile', url: 'https://www.linkedin.com/in/nikhil-pasupula-765079328/' },
  { name: 'LeetCode · HackerRank · GFG', detail: 'DSA & Problem Solving', url: 'https://github.com/nikhilpasupula' },
];
