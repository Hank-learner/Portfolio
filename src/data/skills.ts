import {
  FaReact,
  FaNodeJs,
  FaAws,
  FaDocker,
  FaGitAlt,
  FaPython,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiFirebase,
  SiMongodb,
  SiPostgresql,
  SiJenkins,
  SiKubernetes,
} from "react-icons/si";

import {
  FaChartBar,
  FaChartLine,
  FaBriefcase,
} from "react-icons/fa";

export const techSkills = [
  {
    name: "React",
    icon: FaReact,
    category: "Frontend",
  },

  {
    name: "Next.js",
    icon: SiNextdotjs,
    category: "Frontend",
  },

  {
    name: "TypeScript",
    icon: SiTypescript,
    category: "Frontend",
  },

  {
    name: "Node.js",
    icon: FaNodeJs,
    category: "Backend",
  },

  {
    name: "AWS",
    icon: FaAws,
    category: "Cloud",
  },

  {
    name: "Docker",
    icon: FaDocker,
    category: "DevOps",
  },

  {
    name: "Jenkins",
    icon: SiJenkins,
    category: "DevOps",
  },

  {
    name: "Kubernetes",
    icon: SiKubernetes,
    category: "DevOps",
  },

  {
    name: "Firebase",
    icon: SiFirebase,
    category: "Backend",
  },

  {
    name: "MongoDB",
    icon: SiMongodb,
    category: "Database",
  },

  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    category: "Database",
  },

  {
    name: "Python",
    icon: FaPython,
    category: "Programming",
  },

  {
    name: "Power BI",
    icon: FaChartBar,
    category: "Analytics",
  },

  {
    name: "Tableau",
    icon: FaChartLine,
    category: "Analytics",
  },

  {
    name: "Strategy",
    icon: FaBriefcase,
    category: "Consulting",
  },
];