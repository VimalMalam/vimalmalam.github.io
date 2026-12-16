export const stackLayers = [
  {
    id: "interface",
    index: "01",
    name: "Interface",
    tech: "React",
    description:
      "Accessible, component-driven interfaces built with React.js, Hooks, and responsive semantic HTML.",
    targetId: "skills-frontend",
  },
  {
    id: "api",
    index: "02",
    name: "API",
    tech: "Node.js, Express",
    description:
      "Structured REST APIs, JWT device and session authentication, and server-side validation rules.",
    targetId: "skills-backend",
  },
  {
    id: "data",
    index: "03",
    name: "Data",
    tech: "MySQL",
    description:
      "Normalized schemas, relational queries, and stored procedures tuned for consistent application state.",
    targetId: "skills-data",
  },
  {
    id: "notifications",
    index: "04",
    name: "Notifications",
    tech: "Firebase",
    description:
      "Multi-channel Firebase notifications triggered cleanly from server events and user activity.",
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
