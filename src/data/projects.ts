export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
  title: "Enterprise Prompt Engineering (Gemini)",
  description:
    "Evaluation-first prompt repo with sentiment classification tasks, YAML prompt variants (zero-shot vs few-shot), and an ablation harness that measures accuracy, latency, and cost. Includes strict output formatting and robust parsing to reduce failure modes.",
  tags: ["Prompt Engineering", "Gemini", "LLM", "Evaluation", "A/B Tests", "Python", "YAML", "FLASK", "Docker", "Heroku"],
  image: "/images/Enterprise_Prompt_Engineering.png",
  link: "https://enterprise-prompt-engineering-b6f260d8d3f9.herokuapp.com/",
  repo: "https://github.com/hakimmurphy/enterprise_prompt_engineering",
  },
  {
  title: "Berlin Housing NLP Recommendation Engine",
  description:
    "Hybrid NLP pipeline that parses free-text housing queries into normalized slots and priority-ordered JSONL for a layered recommender. Combines Regex (hard constraints) with FLAN-T5 (intents) and SBERT (semantic tags), with a FastAPI endpoint and graceful fallback to rules.",
  tags: ["NLP", "Regex", "FLAN-T5", "SBERT", "FastAPI", "Recommender", "Python", "JSONL"],
  image: "/images/NLP_Housing_Engine.png",
  link: undefined,            
  repo: "https://github.com/hakimmurphy/NLP_Recomendation_Engine",             
  },
  {
    title: "Grocery Sales Forecaster (Corporación Favorita)",
    description:
      "Time-series forecasting for weekly demand to support inventory and promo planning; includes a Streamlit demo.",
    tags: ["Time Series", "Python", "pandas", "darts", "XGBoost", "Streamlit"],
    image: "/images/Grocery_Sales_Forecaster.png",
    link: "https://forecasterapp-re6sa3sspcdsceht7piq9s.streamlit.app/",
    repo: "https://github.com/hakimmurphy/time_series_corporacion",
  },
  {
    title: "E-commerce On-Time Delivery",
    description:
      "Predicts late deliveries and surfaces cost drivers and operational levers for logistics.",
    tags: ["Classification", "Python", "scikit-learn", "PPS", "SHAP"],
    image: "/images/Ecomerce_Logistics_Delivery.png",
    link: undefined,
    repo: "https://github.com/hakimmurphy/ecommerce_delivery_prediction",
  },
  {
    title: "Automotive Price Estimation",
    description:
      "Estimates used-car prices with feature engineering and model comparison for pricing guidance.",
    tags: ["Regression", "Python", "scikit-learn", "XGBoost", "PPS"],
    image: "/images/Used-Car_Price_Estimation.png",
    link: undefined,
    repo: "https://github.com/hakimmurphy/automotive_estimating_car_prices",
  },
  {
    title: "Currency FX Forecasting",
    description:
      "Multi-series FX prediction with model benchmarking (TFT vs XGBoost) and diagnostics.",
    tags: ["Time Series", "Python", "darts", "statsmodels", "XGBoost"],
    image: "/images/Currency_FX_Forecasting.png",
    link: undefined,
    repo: "https://github.com/hakimmurphy/forecasting_currency_exchange_rates_for_banking_operations",
  },
  {
    title: "Restaurant Reviews — Sentiment",
    description:
      "Binary sentiment classification with insights to drive service improvements.",
    tags: ["NLP", "Python", "TF-IDF", "LinearSVC", "scikit-learn"],
    image: "/images/Sentiment_Analysis.png",
    link: undefined,
    repo: "https://github.com/hakimmurphy/enhancing_restaurant_service_through_sentiment_analysis",
  },
  {
    title: "Flower Classification (Oxford-102)",
    description:
      "Transfer learning demo with DenseNet/ResNet backbones and MLOps notes.",
    tags: ["Computer Vision", "TensorFlow", "Keras", "ResNet", "DenseNet"],
    image: "/images/Flower_Classification.png",
    link: undefined,
    repo: "https://github.com/hakimmurphy/automating_flower_classification_for_start_up_using_deep_learning",
  },
  {
    title: "TravelTide Segmentation",
    description:
      "PCA + K-Means to build marketing segments and inform retention strategy.",
    tags: ["Clustering", "Python", "pandas", "scikit-learn", "Tableau"],
    image: "/images/TravelTide_Segmentation_Overview.png",
    link: undefined,
    repo: "https://github.com/hakimmurphy/TravelTide",
  },
  {
    title: "NYC Schools Analysis",
    description:
      "SAT, directory, incident, and demographic analysis with an emphasis on data prep and clear visuals.",
    tags: [
      "Analytics",
      "Python",
      "GoogleSheets",
      "pandas",
      "numpy",
      "matplotlib",
      "SQLAlchemy",
      "psycopg2",
      "Jupyter",
    ],
    image: "/images/NYC_Schools_Data.png",
    link: undefined,
    repo: "https://github.com/hakimmurphy/nyc-schools-analysis",
  }
];
