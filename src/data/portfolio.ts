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
    featured: true,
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
    featured: true,
  },
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    period: '2024',
    role: 'Programming Foundations & B.Tech (AI & ML)',
    organization: 'Institute of Aeronautical Engineering, Hyderabad',
    badge: 'Step 01 · Foundations',
    description:
      'Started my B.Tech in Computer Science & Engineering (AI & ML) (CGPA: 8.95) after Intermediate MPC (956/1000), building strong fundamentals in Java, Python, SQL, Data Structures, and Object-Oriented Programming.',
    highlights: [
      'Mastered core CS fundamentals: Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Computer Networks.',
    ],
  },
  {
    period: '2025',
    role: 'Deep Learning, Competitive Coding & Full-Stack Builder',
    organization: 'Projects, NPTEL & Problem Solving',
    badge: 'Step 02 · Building',
    description:
      'Transitioned from core programming into building deep learning models and full-stack web applications, earning NPTEL Elite ML certification (73%) while sharpening problem solving on CodeChef (500+ difficulty rating) and LeetCode.',
    highlights: [
      'Implemented biomedical deep learning pipelines including TransUNet (PyTorch ViT + U-Net) and BioVid Physiological Pain Recognition (98.9% accuracy).',
      'Earned NPTEL Introduction to Machine Learning (IIT / SWAYAM, Elite) and foundational AI & web engineering certifications.',
    ],
  },
  {
    period: '2026',
    role: 'Industry Internships — ML, Data Science & Web',
    organization: 'ShadowFox · YuvaIntern (Henry Harvin / NSDC) · SkillCraft Technology',
    badge: 'Step 03 · Internships',
    description:
      'Applied machine learning, statistical inference, and responsive UI engineering across three internships—delivering predictive regression models, exploratory analytics, and production web interfaces.',
    highlights: [
      'ShadowFox (ML & Data Analytics Intern): Engineered Gradient Boosting (R² = 0.92) and Random Forest (R² = 0.88) pipelines and analyzed 9,000+ retail records.',
      'YuvaIntern / NSDC (Sep 2026): Executed statistical hypothesis testing and Python Data Science workflows (Cert: YI/2026/196926/433330).',
      'SkillCraft Technology: Built responsive HTML/CSS/JavaScript web interfaces with dynamic DOM manipulation.',
    ],
  },
  {
    period: '2026 – Present',
    role: 'AI/ML Systems, Cloud Architectures & Hackathons',
    organization: 'FloodGuard AI · AirWindow · IARE Portal · HackIIITD',
    badge: 'Step 04 · Shipping',
    description:
      'Architecting end-to-end AI forecasting engines, AWS serverless platforms, local multi-agent RAG workflows, and campus-wide software serving hundreds of users.',
    highlights: [
      'Built FloodGuard AI (Temporal Fusion Transformer), AirWindow (AWS Lambda + Bedrock + 24 pytest tests), and IARE Attendance Portal (929 students).',
      "Competed in HackIIITD (ESYA'26, IIIT Delhi — Team Madhav_X) and Winter Coding Contest 6.0 (ACM VNRVJIET).",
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
