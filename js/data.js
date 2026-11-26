// All site content lives here. Edit this file to update the portfolio;
// app.js only handles layout and navigation.

export const profile = {
  name: 'Taha Yassine Habbou',
  brand: 'TAHA.AI',
  role: 'AI & Data Engineer',
  availability: 'Available for a final-year internship from April 2027',
  headline: ['Reliable data.', 'Measurable AI.'],
  // Segments with `strong: true` render brighter, like the template's highlighted phrases.
  intro: [
    { text: 'Computer engineer and MSc student in Big Data & AI at ESTIA. I build the whole chain, from raw data to the model in production, with a focus on ' },
    { text: 'LLM systems', strong: true },
    { text: ' and ' },
    { text: 'data pipelines', strong: true },
    { text: ' — and I settle technical choices by measurement.' },
  ],
  location: 'Based in Bidart, France. Open to internships anywhere in France.',
  github: 'https://github.com/owlxx6',
  linkedin: 'https://www.linkedin.com/in/taha-habbou-013401254',
  // Split to keep the address out of plain-text scrapers; joined at runtime.
  emailParts: ['tahayassine213', 'gmail.com'],
};

export const stats = [
  { value: 3, label: 'Internships' },
  { value: 236, label: 'Data-quality rules in production' },
  { value: 13, label: 'Lakehouse tables industrialized' },
  { value: 14, label: 'Projects built' },
];

// Featured projects: the first one gets the large bento tile.
export const projects = [
  {
    id: 'rag',
    title: 'Regulatory RAG assistant',
    short: 'Answers questions on banking regulation, cites every source, and abstains when the corpus has no answer.',
    tags: ['RAG', 'pgvector', 'FastAPI'],
    tint: '#6366f1',
    visual: 'rag',
    intro: 'A question-answering assistant over Basel Committee, ACPR and EBA texts. Every claim points to a document, an article and a page. Abstaining is expected behaviour, and it is measured.',
    problem: 'In regulation, an approximate answer is a wrong answer: a ratio off by half a point, or a requirement attributed to the wrong article, makes the reply dangerous. A generic LLM fills the gaps instead of saying it does not know.',
    solution: 'PDFs are chunked along their structure (articles, numbered paragraphs, annexes) with metadata for precise citations. Lexical and vector search run on PostgreSQL with pgvector, a cross-encoder reranks the results, and FastAPI serves them. The prompt only sees retrieved passages, and code checks every citation and flags invented sources. It runs on any OpenAI-compatible API, the Anthropic API, or fully locally with Ollama.',
    findingsTitle: 'What the measurements showed',
    findings: [
      'Hybrid search scored below vector-only search: 0.366 against 0.512 recall@5. The lexical side was mostly noise.',
      'Root cause: a French full-text index on a corpus that is 76% English, which opened a 37-point gap between languages.',
      'A reranker five times smaller matched the prescribed one on quality and ran 6.4 times faster, so it was kept.',
    ],
    metricsTitle: 'Evaluation',
    metrics: [
      ['Eval set', '56 hand-annotated questions'],
      ['Corpus', '1,616 chunks'],
      ['Reranking gain', '+9.8 pts recall@5'],
      ['Hybrid latency p50', '222 ms on CPU'],
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Hugging Face', 'Ollama', 'Docker'],
    repo: 'https://github.com/owlxx6/regulatory-rag-assistant',
  },
  {
    id: 'lakehouse',
    title: 'Banking lakehouse platform',
    short: 'Medallion pipelines on Apache Iceberg that replace an SAP decision-support chain for credit and guarantees.',
    tags: ['PySpark', 'Iceberg', 'Airflow'],
    tint: '#d4a14a',
    visual: 'lakehouse',
    intro: 'Built during my data engineering internship at Eurafric Information: the data platform for the credit and guarantee line of a bank, replacing an SAP decision-support chain.',
    problem: 'The replacement had to meet Basel III expectations. Every figure in regulatory reporting must be traceable to its source and recomputable as of its reporting date, across heterogeneous source systems.',
    solution: 'A pipeline framework in a Medallion architecture (Bronze, Silver, Gold) with PySpark on an Apache Iceberg lakehouse over HDFS and Hive Metastore. Generic engines are driven entirely by YAML validated with Pydantic, so a new table or rule needs no new code. SCD2 history and point-in-time joins make reports reproducible. Airflow orchestrates, audit tables trace every run, and GitLab CI, Jenkins and SonarQube handle deployment.',
    findingsTitle: 'Highlights',
    findings: [
      'A 236-rule data quality engine with three severity levels and a full audit trail, in line with Basel III.',
      'A star-schema warehouse feeding five Power BI dashboards and 16 KPIs on credit risk and production.',
      'Governance and lineage with Apache Atlas and Apache Ranger; KPIs defined with the business teams.',
    ],
    metricsTitle: 'In numbers',
    metrics: [
      ['Tables', '13'],
      ['Volume', 'up to 1.6M rows'],
      ['Quality rules', '236'],
      ['Airflow DAG', '16 tasks'],
      ['Dashboards', '5, with 16 KPIs'],
    ],
    stack: ['PySpark', 'Apache Iceberg', 'Hive', 'Hadoop HDFS', 'Airflow', 'Pydantic', 'GitLab CI', 'Jenkins', 'SonarQube', 'Power BI'],
    repo: null,
    repoNote: 'Company code, not public',
  },
  {
    id: 'mlops',
    title: 'Turbofan engine life prediction',
    short: 'Predicts how many flights an aircraft engine has left, then runs the model like a product.',
    tags: ['LightGBM', 'DVC', 'MLflow'],
    tint: '#10b981',
    visual: 'mlops',
    intro: 'Predictive maintenance on the NASA C-MAPSS dataset, built end to end: versioned data, tracked experiments, a tested API in Docker, continuous integration and drift monitoring.',
    problem: 'Each engine sends 21 sensor readings per flight and wears at its own pace from an unknown starting point. A late prediction is the dangerous one: the engine fails before the planned maintenance.',
    solution: 'A DVC pipeline downloads and checksums the data, then trains a mean baseline, a ridge model, a 1D CNN in PyTorch and LightGBM on window features, evaluated with cross-validation grouped by engine. MLflow tracks every run. The served model sits behind FastAPI with Pydantic validation in a non-root Docker image. GitHub Actions reproduces the model and smoke-tests the image, and PSI and Kolmogorov-Smirnov tests watch for drift.',
    findingsTitle: 'What the measurements showed',
    findings: [
      'Leakage, measured: splitting by row instead of by engine makes the model look twice as good (6.99 against 13.92 RMSE).',
      'In mid-life the model is late on 83% of engines, by 11.9 cycles on average. That bias is the next thing to fix.',
      'On engines flying six regimes, error rises from 15.1 to 56.7 cycles and the drift monitor raises an alert.',
    ],
    metricsTitle: 'Results on 100 test engines',
    metrics: [
      ['Test RMSE', '15.11 cycles'],
      ['NASA score', '354 (CNN: 889)'],
      ['Cross-validation RMSE', '13.92 ± 0.61'],
    ],
    stack: ['Python', 'LightGBM', 'PyTorch', 'scikit-learn', 'DVC', 'MLflow', 'FastAPI', 'Docker', 'GitHub Actions'],
    repo: 'https://github.com/owlxx6/mlops',
  },
  {
    id: 'osint',
    title: 'Multi-agent OSINT risk platform',
    short: 'Autonomous agents that collect, fuse and qualify natural-hazard risk signals in real time.',
    tags: ['LangGraph', 'MCP', 'Gemini'],
    tint: '#0ea5e9',
    visual: 'osint',
    intro: 'A multi-agent platform that analyses natural-hazard risk in Morocco and North Africa from open sources.',
    problem: 'Open-source signals about natural hazards are scattered across sites and formats, text and images alike, which makes manual monitoring slow.',
    solution: 'An autonomous LangGraph workflow scrapes sources, fuses text and images, and qualifies risk in real time with Gemini. A custom MCP server gives the agents secure access to external APIs and vector databases. Reports are indexed semantically and spatially in Elasticsearch and monitored in Kibana dashboards. The whole stack is containerized and deployed on Kubernetes with Helm charts and Ansible provisioning.',
    metricsTitle: 'Architecture',
    metrics: [
      ['Orchestration', 'LangGraph agents'],
      ['Tool access', 'Custom MCP server'],
      ['Model', 'Gemini, multimodal'],
      ['Search', 'Elasticsearch, Kibana'],
      ['Deployment', 'Kubernetes, Helm, Ansible'],
    ],
    stack: ['Python', 'LangGraph', 'MCP', 'Gemini', 'Elasticsearch', 'Kibana', 'Docker', 'Kubernetes', 'Helm', 'Ansible'],
    repo: null,
    repoNote: 'Private repository',
  },
  {
    id: 'skill-kits',
    title: 'Skill Kits',
    short: 'Curated kits of agent skills, one per kind of agent, picked from GitHub by a weekly LLM-reviewed pipeline.',
    tags: ['TypeScript', 'LLM review', 'Astro'],
    tint: '#a78bfa',
    visual: 'kits',
    intro: 'A catalogue of agent-skill kits, one kit per agent project (a résumé and career agent, for example), curated from public GitHub repositories.',
    problem: 'Agent skills are spread across many public repositories, with uneven quality, licences and upkeep. Assembling a coherent, safe set for one agent means reading a lot of SKILL.md files.',
    solution: 'A TypeScript pipeline runs every week on GitHub Actions: discover, filter (licence, at least 50 stars, a commit in the last 180 days), extract, review each skill with an LLM, rank and summarize. It opens a pull request, and the maintainer approves or rejects each candidate in a YAML file. Skills drop out on a low review score or a severe security alert. A static Astro site reads the resulting catalog.',
    findingsTitle: 'Design choices',
    findings: [
      'Curation by pull request: the pipeline proposes, a human decides, and every decision is versioned.',
      'Reviews are cached and only re-run when a skill changes, which keeps a typical week at about one to two dollars.',
    ],
    metricsTitle: 'Pipeline',
    metrics: [
      ['Cadence', 'Weekly, on GitHub Actions'],
      ['Stages', 'discover → review → rank'],
      ['Inclusion bar', 'Review score of 6 or more'],
    ],
    stack: ['TypeScript', 'Node.js', 'Astro', 'Anthropic API', 'GitHub Actions'],
    repo: 'https://github.com/owlxx6/skill-kits',
  },
  {
    id: 'clipper',
    title: 'Stream highlight clipper',
    short: 'Finds the best moments in a long stream from five signals and renders vertical clips for each platform.',
    tags: ['Signals', 'Whisper', 'FFmpeg'],
    tint: '#f43f5e',
    visual: 'clipper',
    intro: 'A local tool that scans a long stream recording, ranks the highlight moments and renders 1080×1920 clips for TikTok, Reels and Shorts. It learns from the moments you keep or reject.',
    problem: 'Finding the few moments worth clipping in hours of stream is slow manual work, and each platform expects its own cut.',
    solution: 'Five signals are computed every half second: loudness against the surrounding minute, speech rate and keywords from a faster-whisper transcript, chat velocity, and where viewers made their own clips. Moments are ranked and reviewed in a Streamlit app, and your labels tune the signal weights. FFmpeg renders a facecam-over-gameplay layout with word-by-word captions.',
    findingsTitle: 'Built-in rules',
    findings: [
      'Rights first: ingestion refuses a video without a rights note, and the note is copied into every export.',
      'Paid clips are labelled automatically, and a duplicate guard never exports the same moment twice for one platform.',
      'A demo generates a stream with known highlights and reports precision and recall.',
    ],
    metricsTitle: 'Specs',
    metrics: [
      ['Signals', '5, every 0.5 s'],
      ['Output', '1080×1920, per platform'],
      ['Runs', 'Fully local'],
    ],
    stack: ['Python', 'OpenCV', 'NumPy', 'faster-whisper', 'FFmpeg', 'Streamlit'],
    repo: 'https://github.com/owlxx6/CLIPSO',
  },
];

// Smaller projects, listed under the bento grid.
export const archive = [
  { title: 'Chest X-ray classifier', text: 'Four-class X-ray classification by transfer learning (ResNet18), with weighted sampling for class imbalance.', stack: ['PyTorch', 'CNN'], repo: 'https://github.com/owlxx6/pulmonary-cnn' },
  { title: 'Unsupervised anomaly detection', text: 'A convolutional VAE trained on defect-free images isolates structural defects through residual maps.', stack: ['PyTorch', 'OpenCV'] },
  { title: "Alzheimer's risk assessment", text: 'Random Forest on 30+ clinical variables, AUC 0.94 on a held-out set, served by a Flask API.', stack: ['scikit-learn', 'Flask'] },
  { title: 'Disease prediction', text: 'End-to-end ML pipeline with feature selection and class-imbalance handling.', stack: ['scikit-learn', 'Pandas'] },
  { title: 'eBank', text: 'Banking web app with customer and agent portals, transfers and JWT authentication.', stack: ['Spring Boot', 'React'], repo: 'https://github.com/owlxx6/ebank-project' },
  { title: 'Real-estate microservices', text: 'API gateway, service discovery, central configuration and resilient calls with Spring Cloud.', stack: ['Spring Cloud', 'React'], repo: 'https://github.com/owlxx6/real-estate-microservices-platform' },
  { title: 'Smart inventory', text: 'Internal and supplier portals, AI restocking suggestions and Power BI dashboards.', stack: ['Django', 'React'] },
  { title: 'Library management', text: 'Role-based access control and full CRUD over library resources.', stack: ['Spring Boot', 'MySQL'] },
  { title: 'C++ applications', text: 'School, tennis tournament and banking management systems in object-oriented C++.', stack: ['C++'] },
];

// Every build (experience or project) and the tools it used.
// Stack bars are computed from this list, so they stay honest: no self-rated percentages.
export const builds = {
  eurafric: ['python', 'pyspark', 'iceberg', 'hive', 'hadoop', 'airflow', 'pydantic', 'gitlab', 'jenkins', 'sonarqube', 'powerbi', 'grafana', 'sql'],
  kenitra: ['javascript'],
  school1337: ['nodejs', 'react', 'laravel', 'git', 'docker', 'linux', 'sql'],
  rag: ['python', 'fastapi', 'postgresql', 'pgvector', 'huggingface', 'ollama', 'anthropic', 'docker', 'rag'],
  mlops: ['python', 'lightgbm', 'pytorch', 'scikitlearn', 'dvc', 'mlflow', 'fastapi', 'pydantic', 'docker', 'githubactions'],
  osint: ['python', 'langgraph', 'mcp', 'gemini', 'elasticsearch', 'kibana', 'docker', 'kubernetes', 'helm', 'ansible'],
  skillkits: ['typescript', 'nodejs', 'astro', 'anthropic', 'githubactions'],
  clipper: ['python', 'opencv', 'numpy', 'whisper', 'ffmpeg', 'streamlit'],
  lung: ['python', 'pytorch'],
  anomaly: ['python', 'pytorch', 'opencv'],
  alzheimer: ['python', 'scikitlearn', 'flask'],
  disease: ['python', 'scikitlearn', 'pandas', 'numpy'],
  ebank: ['springboot', 'mysql', 'react', 'sql'],
  realestate: ['springboot', 'mysql', 'react', 'sql'],
  inventory: ['django', 'react', 'powerbi'],
  library: ['springboot', 'mysql', 'sql'],
  cpp: ['cpp'],
};

// Tool id → display name and brand icon slug (null = monogram).
export const tools = {
  python: ['Python', 'python'], pytorch: ['PyTorch', 'pytorch'], scikitlearn: ['scikit-learn', 'scikitlearn'],
  pandas: ['Pandas', 'pandas'], numpy: ['NumPy', 'numpy'], lightgbm: ['LightGBM', null, 'LG'], opencv: ['OpenCV', 'opencv'],
  mlflow: ['MLflow', 'mlflow'], dvc: ['DVC', 'dvc'], langgraph: ['LangGraph', 'langgraph'], mcp: ['MCP', 'modelcontextprotocol'],
  gemini: ['Gemini API', 'googlegemini'], anthropic: ['Anthropic API', 'anthropic'], ollama: ['Ollama', 'ollama'],
  huggingface: ['Hugging Face', 'huggingface'], rag: ['RAG', null, 'R'], pgvector: ['pgvector', null, 'PG'], whisper: ['Whisper', null, 'W'],
  pyspark: ['PySpark', 'apachespark'], airflow: ['Airflow', 'apacheairflow'], iceberg: ['Apache Iceberg', null, 'IC'],
  hive: ['Hive', 'apachehive'], hadoop: ['Hadoop HDFS', 'apachehadoop'], elasticsearch: ['Elasticsearch', 'elasticsearch'],
  kibana: ['Kibana', 'kibana'], powerbi: ['Power BI', null, 'BI'], grafana: ['Grafana', 'grafana'], sql: ['SQL', null, 'SQ'],
  postgresql: ['PostgreSQL', 'postgresql'], mysql: ['MySQL', 'mysql'], fastapi: ['FastAPI', 'fastapi'],
  pydantic: ['Pydantic', 'pydantic'], flask: ['Flask', 'flask'], django: ['Django', 'django'], springboot: ['Spring Boot', 'springboot'],
  nodejs: ['Node.js', 'nodedotjs'], typescript: ['TypeScript', 'typescript'], javascript: ['JavaScript', 'javascript'],
  react: ['React', 'react'], astro: ['Astro', 'astro'], laravel: ['Laravel', 'laravel'], streamlit: ['Streamlit', 'streamlit'],
  ffmpeg: ['FFmpeg', 'ffmpeg'], cpp: ['C++', 'cplusplus'], docker: ['Docker', 'docker'], kubernetes: ['Kubernetes', 'kubernetes'],
  helm: ['Helm', 'helm'], ansible: ['Ansible', 'ansible'], githubactions: ['GitHub Actions', 'githubactions'],
  gitlab: ['GitLab CI', 'gitlab'], jenkins: ['Jenkins', 'jenkins'], sonarqube: ['SonarQube', 'sonarqubeserver'],
  git: ['Git', 'git'], linux: ['Linux', 'linux'],
};

export const stackGroups = [
  { label: 'LLMs & agents', items: ['rag', 'langgraph', 'mcp', 'anthropic', 'gemini', 'ollama', 'huggingface', 'pgvector'] },
  { label: 'Machine learning', items: ['pytorch', 'scikitlearn', 'lightgbm', 'opencv', 'pandas', 'numpy', 'mlflow', 'dvc'] },
  { label: 'Data engineering', items: ['pyspark', 'airflow', 'iceberg', 'hive', 'hadoop', 'elasticsearch', 'kibana', 'powerbi'] },
  { label: 'Languages & backend', items: ['python', 'sql', 'fastapi', 'pydantic', 'springboot', 'typescript', 'nodejs', 'cpp'] },
  { label: 'DevOps & MLOps', items: ['docker', 'kubernetes', 'helm', 'ansible', 'githubactions', 'gitlab', 'jenkins', 'sonarqube'] },
  { label: 'Databases & web', items: ['postgresql', 'mysql', 'react', 'django', 'flask', 'astro', 'streamlit', 'ffmpeg'] },
];

export const experience = [
  {
    dates: '02/2026 — 07/2026',
    role: 'Data Engineer Intern',
    company: 'Eurafric Information',
    place: 'Bouskoura, Morocco',
    text: 'Designed the banking data platform for the credit and guarantee line: Medallion pipelines on an Apache Iceberg lakehouse (13 tables, up to 1.6M rows), YAML-driven engines including a 236-rule data quality engine, a 16-task Airflow DAG, CI/CD with GitLab CI, Jenkins and SonarQube, and five Power BI dashboards.',
    caseStudy: 'lakehouse',
  },
  {
    dates: '07/2025 — 08/2025',
    role: 'Web Developer Intern',
    company: 'Commune de Kénitra',
    place: 'Morocco',
    text: 'Built a web application to manage the municipal vehicle fleet (vehicles, maintenance, usage logs, drivers) and a responsive right-to-left template for the official website. Wrote the installation guide and trained the in-house team.',
  },
  {
    dates: '07/2024 — 09/2024',
    role: 'Software Developer Intern',
    company: '1337 Coding School (UM6P)',
    place: 'Benguerir, Morocco',
    text: 'Full-stack projects with Node.js, React and Laravel in a peer-learning environment based on the École 42 pedagogy, with pair code reviews.',
  },
];

export const education = [
  { dates: '2026 — 2027', title: 'MSc in Big Data and Artificial Intelligence', school: 'ESTIA, BIHAR (Bidart, France)' },
  { dates: '2023 — 2026', title: 'Computer Science Engineering Degree, MIAGE', school: 'EMSI (Morocco)' },
  { dates: '2021 — 2023', title: 'Integrated preparatory classes', school: 'EMSI (Morocco)' },
];

export const certifications = [
  'Data Engineering, IBM',
  'Machine Learning with Python, IBM',
  'SQL, IBM',
  'Software Engineering, IBM',
  'Unix Workbench, Johns Hopkins',
  'Azure Virtual Networks',
];

export const languages = [
  ['Arabic', 'Native'],
  ['French', 'TCF'],
  ['English', 'TOEFL iBT'],
  ['Spanish, German', 'A2'],
];
