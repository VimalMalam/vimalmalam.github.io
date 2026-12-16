/**
 * Project case studies and publication flags.
 * Only projects with published: true appear on the public site and in /projects/[slug].
 */
export const projects = [
  {
    slug: "gk-quiz",
    published: true,
    permissionGranted: false, // PLACEHOLDER: Confirm screenshot permission from Excelsior Technologies
    organization: "Excelsior Technologies",
    timeline: "Oct 2025 to present",
    title: "GK Quiz & Contest Platform",
    subtitle: "Full-stack quiz, contest, XP, and notification platform",
    summary:
      "A full-stack quiz and contest platform combining a React web application, an admin management panel, a Node.js/Express REST API, a MySQL relational backend, and multi-channel Firebase notifications.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT Authentication",
      "Firebase",
    ],
    layers: ["interface", "api", "data", "notifications"],
    problem:
      "Running timed quizzes and live contests requires strict server-authoritative scoring, consistent media delivery across question formats, and reliable session security across multiple user devices.",
    role:
      "Full Stack Developer at Excelsior Technologies — built the React web app and admin panel, designed the Node.js and Express API layer, structured the MySQL data model, and wired multi-channel Firebase notifications.",
    howItWorks: [
      "React client and admin panel communicate with an Express REST API protected by JWT authentication with device and session tracking.",
      "Question engines serve text, image, audio, and video questions consistently across client sessions.",
      "Contest submissions pass through server-side anti-cheat checks before the XP engine awards base points alongside speed and streak bonuses.",
      "Firebase delivers multi-channel notifications triggered by backend application events.",
    ],
    challenges: [
      "Enforcing contest fairness on the server rather than trusting client-side timers or score calculations.",
      "Managing active sessions and per-device JWT lifecycle cleanly across logins and revocations.",
      "Supporting mixed media question formats (text, image, audio, video) within one unified quiz flow.",
    ],
    result:
      "Delivered an end-to-end quiz and contest platform powering the web app, admin workflows, server-side XP & anti-cheat logic, session management, and notifications.",
    screenshots: [], // PLACEHOLDER: Add screenshot paths once permissionGranted is true
    links: {
      live: null, // PLACEHOLDER: Add live URL if publicly shareable
      github: null, // PLACEHOLDER: Add repository URL if open-source
    },
  },
  {
    slug: "resumeup",
    published: false, // PLACEHOLDER: Set published: true after filling stack, features, problem, result, and links
    permissionGranted: false,
    title: "ResumeUp",
    subtitle: "AI-assisted resume builder and analyzer powered by the Gemini API",
    summary:
      "[PLACEHOLDER: Add ResumeUp summary once stack, features, and outcome are provided.]",
    stack: ["Gemini API"], // PLACEHOLDER: Add full tech stack
    layers: ["interface", "api"],
    problem: "[PLACEHOLDER: Describe problem solved by ResumeUp.]",
    role: "[PLACEHOLDER: Describe your role and core features built.]",
    howItWorks: [
      "[PLACEHOLDER: Document ResumeUp architecture and Gemini API analysis flow.]",
    ],
    challenges: ["[PLACEHOLDER: Add key technical challenges.]"],
    result: "[PLACEHOLDER: Add verified result once confirmed.]",
    screenshots: [],
    links: {
      live: null, // PLACEHOLDER: Add live URL
      github: null, // PLACEHOLDER: Add GitHub URL
    },
  },
  {
    slug: "gymowl",
    published: false, // Hidden by default until user approves publication
    permissionGranted: false,
    title: "GymOwl",
    subtitle: "Gym management MVP built by a team of three",
    summary:
      "Gym management MVP built in a three-person team, where I developed the user-side backend using Express.js and MySQL stored procedures.",
    stack: ["Node.js", "Express.js", "MySQL", "Stored Procedures"],
    layers: ["api", "data"],
    problem:
      "Managing gym member workflows reliably in an MVP required clean separation between client-facing API routes and consistent relational database operations.",
    role:
      "Backend Developer (team of 3) — built the user-side backend with Express.js and MySQL stored procedures.",
    howItWorks: [
      "User-side Express REST endpoints validate incoming requests and delegate transactional data work to MySQL stored procedures.",
    ],
    challenges: [
      "Coordinating API contracts cleanly across a three-developer MVP while keeping stored procedure inputs and outputs predictable.",
    ],
    result:
      "Completed the user-side backend layer for the GymOwl MVP using Express and MySQL stored procedures.",
    screenshots: [],
    links: {
      live: null, // PLACEHOLDER: Add live URL if approved
      github: null, // PLACEHOLDER: Add GitHub URL if approved
    },
  },
  {
    slug: "social-hub",
    published: false, // Kept in /content per instructions; hidden until opted in
    permissionGranted: true,
    title: "Social Hub",
    subtitle: "Full-stack social platform with real-time messaging",
    summary:
      "Full-stack social media web application with JWT authentication, post sharing, likes, comments, saved posts, profile management, and real-time direct messaging.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT", "REST APIs"],
    layers: ["interface", "api", "data"],
    problem:
      "Connecting social feed interactions, saved content, user profiles, and direct messaging around a structured relational backend.",
    role:
      "Full Stack Developer — built the React interface, Express REST endpoints, JWT authentication, and MySQL database schema.",
    howItWorks: [
      "Protected React routes authenticate against Express JWT endpoints.",
      "MySQL stores users, posts, likes, comments, saved items, and messaging state.",
    ],
    challenges: [
      "Coordinating feed updates, profile edits, saved posts, and chat views cleanly across authenticated sessions.",
    ],
    result:
      "Built a complete full-stack social web application published on GitHub.",
    screenshots: [], // Stored outside public/ (assets-unpublished/social-hub-home.png) until published: true
    links: {
      live: null,
      github: "https://github.com/VimalMalam/social-hub",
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
