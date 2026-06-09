import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "spider-oauth",

    title: "Spider OAuth API",

    category: "Authentication Platform",

    metrics: "7500+ Users",

    image: "/images/projects/spider-oauth.jpg",

    problem:
      "Multiple institute platforms required independent authentication systems.",

    solution:
      "Built a unified authentication API with role-based access control and password recovery.",

    impact:
      "Served students, faculty, staff and alumni across the institute.",

    stack: [
      "Node.js",
      "OAuth",
      "JWT",
      "MongoDB",
      "Express"
    ]
  },

  {
    slug: "lynx",

    title: "Lynx Mobile Platform",

    category: "Campus Super App",

    metrics: "5000+ Students",

    image: "/images/projects/lynx.jpg",

    problem:
      "Students lacked a unified ecosystem for communication and administration.",

    solution:
      "Built backend services powering social, academic and administrative workflows.",

    impact:
      "Unified communication, events and notifications.",

    stack: [
      "Node.js",
      "Express",
      "MongoDB",
      "REST"
    ]
  },

  {
    slug: "mess-portal",

    title: "Mess Registration Platform",

    category: "Operations System",

    metrics: "5000+ Users",

    image: "/images/projects/mess.jpg",

    problem:
      "Mess registrations were manually managed.",

    solution:
      "Created an automated FCFS registration platform.",

    impact:
      "Reduced administrative effort and improved transparency.",

    stack: [
      "PHP",
      "MySQL",
      "Bootstrap"
    ]
  }
];