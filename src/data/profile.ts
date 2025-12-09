export type LinkItem = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  role: string;
  summary: string;
  location: string;
  email: string;
  lookingFor: string;
  avatar: string;
  resumeUrl: string;
  skills: string[];
  links: LinkItem[];
};

export const profile: Profile = {
  name: "Hakim Murphy",
  role: "Data Scientist",
  summary:
    "ML-oriented Data Scientist who takes messy, real-world data from CSVs to SQL-backed analysis and deployed ML. Hands-on with Python (pandas, scikit-learn, TensorFlow/Keras, XGBoost), SQL/PostgreSQL, MLflow, and notebook-driven EDA; comfortable with Git/GitHub, code review, and lightweight CI. I build forecasting, classification, and NLP systems end-to-end—EDA → feature engineering → modeling → evaluation → delivery via Streamlit/FastAPI—and communicate results with Tableau/clear READMEs. Recent highlights include a retail forecaster beating seasonal-naïve by −69% RMSE / −67% MAPE, and a Flowers-102 transfer-learning model at Top-1 68.5% / Top-5 89.4%.",
  location: "Essen, Germany",
  email: "hakim.a.murphy@gmail.com",
  lookingFor: "Full time position",
  avatar: "/images/hakim_murphy.svg",
  resumeUrl: "/resume",
  skills: [
    "Python",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Jupyter",
    "VS Code",
    "SQL",
    "SQLAlchemy",
    "PostgreSQL",
    "DBeaver",
    "Scikit-learn",
    "TensorFlow",
    "Keras",
    "Flask",
    "Docker",
    "Streamlit",
    "Tableau",
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Express",
    "REST APIs",
    "Git",
    "Tailwind CSS"
  ],
  links: [
    { label: "GitHub", href: "https://github.com/hakimmurphy" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hakim-a-murphy" },
    { label: "Email", href: "mailto:hakim.a.murphy@gmail.com" },
  ],
};
