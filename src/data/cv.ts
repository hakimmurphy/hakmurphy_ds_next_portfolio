export type CvArticle = {
  title: string;
  org?: string;
  location?: string;
  period?: string;
  bullets: string[];
  tags?: string[];
  type: 'work' | 'education';
};

export const cvArticles: CvArticle[] = [
  {
  title: "Data Science Intern",
  org: "Webeet",
  location: "Remote",
  period: "Sept 2025 – Nov 2025",
  type: "work",
  bullets: [
    "Built a hybrid NLP engine (Regex + FLAN-T5 + SBERT) that parsed free-text housing queries into normalized slots and priority-ordered JSONL; exposed via FastAPI.",
    "Developed an automated Berlin malls/POI data pipeline: scraped/extracted from external APIs, cleaned/validated, and loaded into PostgreSQL; used GeoPandas for spatial joins and QC.",
    "Ran EDA and feature engineering to improve recommendation quality and ranking signals; documented schemas, data contracts, and fallback behavior.",
    "Integrated data workflows with backend services and map views, collaborating cross-functionally to align APIs, payloads, and performance SLAs.",
    "Implemented basic CI and data-quality checks (type/range assertions) to ensure reliable, reproducible runs."
  ],
  tags: [
    "Python", "FastAPI", "NLP", "Regex", "FLAN-T5", "SBERT",
    "GeoPandas", "pandas", "SQL", "PostgreSQL", "ETL",
    "Data Engineering", "Exploratory Data Analysis", "MapLibre"
  ]
  },
  {
  title: "Web Developer (Freelance)",
  org: "Machining Dreams",
  location: "Essen, DE",
  period: "2022 – Present",
  type: "work",
  bullets: [
    "Built and deployed full-stack apps with React/Node, improving page load and data flow across client platforms.",
    "Integrated REST/GraphQL APIs and SQL/NoSQL datastores, increasing reliability and reducing system errors.",
    "Delivered responsive UIs with Tailwind/Bootstrap and component libraries; optimized bundle size and SSR where applicable.",
    "Set up CI-friendly workflows (linting/tests) and containerized services for consistent environments (Docker)."
  ],
  tags: [
    "Node.js", "JavaScript", "TypeScript", "React", "Vue.js", "Next.js",
    "Express.js", "SQL", "TailwindCSS", "Bootstrap",
    "Python", "Flask", "Docker", "Web3", "Motoko"
  ]
  },
  {
  title: "Music Artist",
  org: "Synapsis Records",
  location: "Worldwide",
  period: "2012 – Present",
  type: "work",
  bullets: [
    "Analyzed streaming and sales metrics to refine release timing and marketing, growing audience engagement across 16 countries.",
    "Ran A/B-style experiments (artwork, snippets, copy) and segmented audiences by geo/platform to optimize content decisions.",
    "Built lightweight dashboards in Google Sheets/Excel (pivot tables, LOOKUPs, filters) to track funnels, retention, and campaign ROI.",
    "Maintained clean release metadata and automated reporting exports; standardized CSVs for distributors and internal tracking."
  ],
  tags: [
    "Analytics",
    "Excel",
    "Google Sheets",
    "A/B Testing",
    "Segmentation",
    "Cohort Analysis",
    "Dashboarding",
    "Data Cleaning",
    "CSV/ETL",
    "Marketing Analytics"
  ]
  },
  {
  title: "Data Analytics & ML Program",
  org: "Masterschool",
  location: "Remote",
  period: "Sep 2024 – Oct 2025",
  type: "education",
  bullets: [
    "Completed an intensive, project-driven curriculum in Python, SQL, ETL, forecasting, clustering, and data storytelling.",
    "Applied OOP and TDD with Git/GitHub across collaborative, real-world projects and code reviews.",
    "Built and evaluated ML pipelines (EDA → features → scikit-learn/TensorFlow/XGBoost) with experiment tracking (MLflow).",
    "Deployed data apps and services using REST APIs and lightweight cloud workflows (e.g., Streamlit/FastAPI).",
    "Delivered portfolio projects: Grocery sales forecaster (time series), TravelTide segmentation, delivery-time prediction, Flowers-102 transfer learning."
  ],
  tags: [
    "Python","Pandas","NumPy","SQL","PostgreSQL",
    "ETL","Time Series","Clustering",
    "scikit-learn","TensorFlow","XGBoost","MLflow",
    "EDA","Data Visualization","Tableau",
    "OOP","TDD","Git","GitHub",
    "REST APIs","Streamlit","FastAPI","Cloud"
  ]
  }
];


