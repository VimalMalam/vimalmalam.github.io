/**
 * Project case studies and publication flags.
 * Content strictly matches Vimal_Malam_Resume_C5.pdf and user clarifications.
 * Company projects stay high level: no source code, internal endpoints, DB schema,
 * or detailed security implementation details.
 */
export const projects = [
  {
    slug: "resumeup",
    published: true,
    permissionGranted: false,
    organization: "Excelsior Technologies",
    badge: null,
    timeline: "Oct 2025 – Present",
    title: "ResumeUp",
    subtitle: "AI Resume Analyzer and Career Prep",
    summary:
      "AI-assisted resume analysis and career preparation platform built at Excelsior Technologies using React 19, Express 5, MySQL, Google Gemini API, Firebase, and Docker.",
    overview:
      "ResumeUp helps candidates evaluate and improve resumes against target roles and job descriptions, combining structured parsing, AI-assisted analysis, and career preparation utilities inside role-based dashboards.",
    role:
      "Full-Stack Developer at Excelsior Technologies — contributed across the React 19 interface, Express 5 REST APIs, MySQL data model, AI analysis integration, and automated backend testing.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "Node.js",
      "Express 5",
      "MySQL",
      "Gemini API",
      "Firebase",
      "Docker",
    ],
    layers: ["interface", "api", "data", "notifications"],
    keyFeatures: [
      "Engineered a hybrid ATS scoring engine that parses PDF and DOCX resumes and runs role- and job-description-aware analysis via Gemini, with multi-model fallback.",
      "Developed cover letter, LinkedIn optimization, and mock interview tools with answer evaluation.",
      "Delivered share links, PDF export, and role-based dashboards.",
    ],
    securityAndArchitecture: [
      "Protected REST APIs with email OTP verification, Google sign-in, and JWT stored in HTTP-only cookies.",
      "Applied request validation with Zod, security headers via Helmet, and rate limiting across API traffic.",
      "Backed core API behavior with 16+ Jest and Supertest backend test suites.",
    ],
    screenshots: [],
    links: {
      live: null,
      github: null,
    },
  },
  {
    slug: "gk-quiz",
    published: true,
    permissionGranted: false,
    organization: "Excelsior Technologies",
    badge: null,
    timeline: "Oct 2025 – Present",
    title: "GK Quiz",
    subtitle: "Quiz and Contest Platform",
    summary:
      "Full-stack quiz and contest platform combining a React web app, admin panel, Node.js/Express API, MySQL relational backend, JWT session management, and Firebase notifications.",
    overview:
      "GK Quiz runs timed quizzes and live contests across multiple question formats, pairing a player-facing React web application with an admin management panel and a server-authoritative backend.",
    role:
      "Full-Stack Developer at Excelsior Technologies — built the React web app and admin panel, the Express API layer, the MySQL data model, and multi-channel Firebase notification integration.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT", "Firebase"],
    layers: ["interface", "api", "data", "notifications"],
    keyFeatures: [
      "Built the React web app and admin panel on top of a unified Express API layer and MySQL data model.",
      "Designed an XP engine calculating rewards from base points, speed, and streak bonuses.",
      "Supported text, image, audio, and video question formats inside the quiz flow.",
    ],
    securityAndArchitecture: [
      "Enforced server-side anti-cheat checks so scoring and contest outcomes remain controlled by the backend.",
      "Implemented JWT device and session management across client logins and admin workflows.",
      "Wired multi-channel Firebase notifications triggered by backend application events.",
    ],
    screenshots: [],
    links: {
      live: null,
      github: null,
    },
  },
  {
    slug: "gymowl",
    published: true,
    permissionGranted: false,
    organization: "Excelsior Technologies",
    // badge: "MVP",
    timeline: "Excelsior Technologies",
    title: "GymOwl",
    subtitle: "Gym Management Platform",
    summary:
      "Gym management platform at Excelsior Technologies where I built the user-side backend in Node.js, Express.js, and MySQL stored procedures for the member Flutter app.",
    overview:
      "GymOwl is a gym management platform built collaboratively across web/admin, Flutter mobile, and backend contributors. My scope was strictly the user-side backend serving the member Flutter app — not the Flutter UI or the admin side.",
    role:
      "User-Side Backend Developer at Excelsior Technologies (not the Flutter app or admin side) — developed the user-side backend for the member Flutter app, coordinating with web/admin and Flutter developers.",
    stack: ["Node.js", "Express.js", "MySQL (stored procedures)"],
    layers: ["api", "data"],
    keyFeatures: [
      "Developed the user-side backend supporting the member Flutter app.",
      "Built the authentication module covering login, token refresh, logout, and current-user flows.",
      "Implemented MySQL stored procedures powering consistent user-side database operations.",
    ],
    securityAndArchitecture: [
      "Followed a modular backend structure separating admin and user routes, controllers, models, and services.",
      "Kept user-side database interactions routed through MySQL stored procedures for predictable coordination across the team.",
    ],
    screenshots: [],
    links: {
      live: null,
      github: null,
    },
  },
  {
    slug: "social-hub",
    published: true,
    permissionGranted: false,
    organization: "Personal Project",
    badge: null,
    timeline: "GitHub",
    title: "Social Hub",
    subtitle: "Social Media Web Application",
    summary:
      "Full-stack social media web application featuring media posts, social interactions, real-time chat with typing indicators and read receipts, live notifications, and a role-protected admin panel.",
    overview:
      "Social Hub is a full-stack social web application combining social feeds, media uploads via Cloudinary, real-time messaging via Socket.io, email OTP verification via Nodemailer, and role-based moderation tools.",
    role:
      "Full-Stack Developer — designed and built the React 19 + Vite frontend, Express 5 REST APIs, real-time Socket.io features, authentication, and MySQL data layer.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express 5",
      "MySQL",
      "Socket.io",
      "Cloudinary",
      "Nodemailer",
    ],
    layers: ["interface", "api", "data"],
    keyFeatures: [
      "Built posts with image uploads (Cloudinary), likes, comments, follows, saved posts, user search, and post reporting.",
      "Added real-time chat with online status, typing indicators, and read receipts, plus live notifications using Socket.io.",
      "Built a role-protected admin panel for managing platform activity.",
    ],
    securityAndArchitecture: [
      "Implemented email OTP verification (Nodemailer), bcrypt password hashing, and JWT authentication.",
      "Enforced role-based access control separating standard users from the admin panel.",
    ],
    screenshots: [],
    links: {
      live: null,
      github: "https://github.com/VimalMalam/Social-Hub",
    },
  },
];

export function getPublishedProjects() {
  return projects.filter((project) => project.published);
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug && project.published);
}

export function getNextPublishedProject(slug) {
  const published = getPublishedProjects();
  if (published.length <= 1) return null;
  const idx = published.findIndex((p) => p.slug === slug);
  if (idx === -1) return published[0];
  return published[(idx + 1) % published.length];
}
