export const stackLayers = [
  {
    id: "interface",
    index: "01",
    name: "Interface",
    tech: "React",
    description:
      "Responsive, component-based interfaces built with React.js (Hooks), Vite, and Tailwind CSS.",
    targetId: "skills-frontend",
  },
  {
    id: "api",
    index: "02",
    name: "API",
    tech: "Node.js, Express",
    description:
      "Structured REST APIs, real-time messaging, validation, and authentication across client and admin panels.",
    targetId: "skills-backend",
  },
  {
    id: "data",
    index: "03",
    name: "Data",
    tech: "MySQL",
    description:
      "Relational schema design and stored procedures powering consistent application state.",
    targetId: "skills-database",
  },
  {
    id: "notifications",
    index: "04",
    name: "Notifications",
    tech: "Firebase",
    description:
      "Multi-channel Firebase notifications triggered from backend contest and session activity.",
    targetId: "skills-tools",
  },
];

export const skillGroups = [
  {
    id: "skills-languages",
    layerId: "interface",
    layerLabel: "Core Languages",
    category: "Languages",
    items: ["JavaScript (ES6+)", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "skills-frontend",
    layerId: "interface",
    layerLabel: "Layer 01 — Interface",
    category: "Frontend",
    items: [
      "React.js (Hooks)",
      "React Router",
      "Tailwind CSS",
      "Vite",
      "Axios",
      "Recharts",
      "Framer Motion",
      "GSAP",
    ],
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
      "Socket.io",
      "Zod",
      "Multer",
      "Nodemailer",
    ],
  },
  {
    id: "skills-database",
    layerId: "data",
    layerLabel: "Layer 03 — Data",
    category: "Database",
    items: ["MySQL (schema design, stored procedures)"],
  },
  {
    id: "skills-security",
    layerId: "api",
    layerLabel: "Security & Access",
    category: "Auth and Security",
    items: [
      "JWT",
      "Firebase Auth",
      "Google OAuth",
      "bcrypt",
      "Helmet",
      "CORS",
      "rate limiting",
    ],
  },
  {
    id: "skills-tools",
    layerId: "notifications",
    layerLabel: "Layer 04 — Notifications & Tooling",
    category: "Testing and Tools",
    items: [
      "Jest",
      "Supertest",
      "Git",
      "GitHub",
      "Docker",
      "Firebase",
      "Cloudinary",
      "Vercel",
      "Gemini API",
    ],
  },
];
