export type Project = {
  name: string;
  description: string;
  technologies: string[];
  link?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Portfolio",
    description: "What Tim has to offer",
    technologies: ["React", "TypeScript", "Tailwind"],
  },
  {
    name: "Ethereum Guard",
    description: "Crypto wallet anomaly detector",
    technologies: ["Python", "Streamlit", "Kaggle", "Scikit-learn"],
    link: "https://github.com/taluk0/Ethereum-Guard.git",
  },
  {
    name: "Kahawa Coffee",
    description: "Website for diverse flavors of coffee",
    technologies: ["Angular", "TypeScript", "Firebase"],
    link: "https://github.com/Kahawa-Collective/coffee-project.git",
  },
  {
    name: "Knight Connect",
    description: "Networking app that brings people together on campus",
    technologies: ["React", "TypeScript", "Azure", "HTML", "CSS"],
    link: "https://github.com/cs262k-2024/knight-connect-client.git",
  },
  {
    name: "Euro Blitz",
    description: "Weather Forecast Website",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/taluk0/EuroBlitz.git",
  },
];
