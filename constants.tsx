import { Project, Experience, Education, SkillCategory, Certification } from './types';
import { 
  Database, 
  Code, 
  BarChart3, 
  Server, 
  BrainCircuit, 
  Table 
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: "KEVIN JOS B",
  role: "Data Science | Statistics",
  email: "kevinjos.b24@gmail.com",
  phone: "+91 93421 90645",
  location: "India",
  linkedin: "https://www.linkedin.com/in/kevinjosb24",
  github: "https://github.com/kevinjosb24",
  summary: "Motivated postgraduate student in Data Science with a strong foundation in Statistics and Analytical Modeling. Skilled in data analysis, machine learning, and visualization, seeking an opportunity to apply academic knowledge and project experience in real-world business problems. Eager to contribute to data-driven decision-making and grow as a data professional."
};

export const SKILLS: SkillCategory[] = [
  {
    category: "Programming & Databases",
    items: ["Python", "SQL", "MySQL"]
  },
  {
    category: "Data Science & ML",
    items: ["Regression", "Classification", "Decision Trees", "Pandas", "NumPy", "Scikit-learn"]
  },
  {
    category: "Visualization",
    items: ["Power BI", "Matplotlib", "Seaborn"]
  },
  {
    category: "Statistics",
    items: ["Hypothesis Testing", "Regression Analysis", "Time Series Forecasting", "Probability"]
  },
  {
    category: "Big Data (Basic)",
    items: ["Hadoop", "Hive"]
  }
];

export const SKILL_ICONS: Record<string, any> = {
  "Programming & Databases": Code,
  "Data Science & ML": BrainCircuit,
  "Visualization": BarChart3,
  "Statistics": Table,
  "Big Data (Basic)": Server
};

export const EXPERIENCE: Experience[] = [
  {
    role: "Data Analyst Intern",
    company: "A.R.S. Engineering",
    location: "Dindigul",
    period: "May 2023 – June 2023",
    details: [
      "Entered and organized expense data in Excel for multiple months of company records.",
      "Grouped and summarized financial data to identify expense patterns.",
      "Analyzed data using charts (histograms, pie charts) to highlight cost trends.",
      "Provided suggestions to reduce losses and improve efficiency based on analysis."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "A Study of Life Satisfaction Among Housewives",
    description: "Conducted a comprehensive analysis using statistical methods and data visualization to study life satisfaction. Collected, cleaned, and structured data to identify key trends and patterns. Applied regression analysis, hypothesis testing, and forecasting to derive actionable insights, presenting findings with clear visualizations and recommendations.",
    tech: ["Statistical Analysis", "Data Visualization", "Data Cleaning", "Hypothesis Testing"]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "M. Sc Data Science and Business Analytics",
    institution: "Vels University",
    location: "Chennai",
    year: "2024 – 2026",
    score: "Pursuing"
  },
  {
    degree: "B. Sc Statistics",
    institution: "St. Joseph’s College (Autonomous)",
    location: "Trichy",
    year: "2021 – 2024",
    score: ""
  }
];

export const CERTIFICATIONS: Certification[] = [];

export const BEHAVIORAL_SKILLS = [
  "Analytical Modeling",
  "Problem Solving",
  "Data-driven Decision Making",
  "Communication",
  "Adaptability"
];