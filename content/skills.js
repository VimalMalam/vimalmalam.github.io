export const stackLayers = [
  {
    id: "interface",
    index: "01",
    name: "Interface",
    tech: "React",
    description:
      "Accessible, component-driven interfaces built with React.js, Hooks, and responsive semantic HTML.",
    skills: ["React.js", "JavaScript (ES6+)"],
    workHighlights: [
      "Built the GK Quiz React web application and admin management panel at Excelsior Technologies.",
      "Delivered responsive, component-based UI with React Hooks and REST API integration during internship at TechRover Solutions.",
    ],
    targetId: "skills-frontend",
  },
  {
    id: "api",
    index: "02",
    name: "API",
    tech: "Node.js, Express",
    description:
      "Structured REST APIs, JWT device and session authentication, and server-side validation rules.",
    skills: [
      "Node.js",
      "Express.js",
      "REST API design",
      "JWT authentication",
    ],
    workHighlights: [
      "Engineered the Node.js & Express backend powering contests with server-side anti-cheat logic and an XP engine (base points, speed, and streak bonuses).",
      "Implemented JWT authentication with per-device tracking and session management.",
    ],
    targetId: "skills-backend",
  },
  {
    id: "data",
    index: "03",
    name: "Data",
    tech: "MySQL",
    description:
      "Normalized schemas, relational queries, and stored procedures tuned for consistent application state.",
    skills: ["MySQL"],
    workHighlights: [
      "Structured the relational MySQL backend supporting text, image, audio, and video questions across quizzes and contests.",
      "Built the user-side database workflows using MySQL stored procedures for the GymOwl MVP.",
    ],
    targetId: "skills-data",
  },
  {
    id: "notifications",
    index: "04",
    name: "Notifications",
    tech: "Firebase",
    description:
      "Multi-channel Firebase notifications triggered cleanly from server events and user activity.",
    skills: ["Firebase"],
    workHighlights: [
      "Integrated multi-channel Firebase notifications into the GK Quiz platform triggered by backend contest and session events.",
    ],
    targetId: "skills-data",
  },
];

export const skillGroups = [
  {
    id: "skills-frontend",
    layerId: "interface",
    layerLabel: "Layer 01 — Interface",
    category: "Frontend",
    items: ["React.js", "JavaScript (ES6+)"],
  },
  {
    id: "skills-backend",
    layerId: "api",
    layerLabel: "Layer 02 — API",
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API design",
      "JWT authentication",
    ],
  },
  {
    id: "skills-data",
    layerId: "data",
    layerLabel: "Layers 03 & 04 — Data & Notifications",
    category: "Data and services",
    items: ["MySQL", "Firebase"],
  },
  {
    id: "skills-tools",
    layerId: null,
    layerLabel: "Workflow",
    category: "Tools",
    items: ["Git", "GitHub"],
  },
];
