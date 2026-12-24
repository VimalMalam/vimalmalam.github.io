export const profileContent = {
  hero: {
    eyebrow: "Thaltej, Ahmedabad",
    name: "Vimal Malam",
    title: "Full-Stack Developer",
    summary:
      "Full-Stack Developer with 1+ year of professional experience at Excelsior Technologies and a 4-month React.js internship. Builds web applications, admin panels and REST APIs with React.js, Node.js, Express.js and MySQL, including JWT authentication, real-time features, Firebase notifications and Google Gemini API integration.",
    primaryCta: { label: "View projects", href: "/#projects" },
    secondaryCta: { label: "Resume", href: "/resume" },
  },
  statement: {
    eyebrow: "01 // Engineering Approach",
    lines: [
      "Interfaces that stay fast,",
      "backed by APIs, auth, and relational data,",
      "engineered cleanly end to end.",
    ],
  },
  about: {
    heading: "About",
    subheading: "Engineering across every layer of the web application",
    paragraphs: [
      "I am Vimal Malam (Malam Vimal), a Full-Stack Developer based in Ahmedabad with 1+ year of professional experience at Excelsior Technologies and a 4-month React.js internship at TechRover Solutions.",
      "I build web applications, admin panels, and REST APIs with React.js, Node.js, Express.js, and MySQL — including JWT authentication, real-time features, Firebase notifications, and Google Gemini API integration.",
    ],
    photo: {
      src: "/images/MalamVimal-profile.webp",
      fallbackSrc: "/images/MalamVimal-profile.png",
      alt: "Vimal Malam, Full-Stack Developer in Ahmedabad",
      width: 900,
      height: 900,
    },
  },
  experience: [
    {
      id: "excelsior-technologies",
      company: "Excelsior Technologies",
      location: "Ahmedabad",
      role: "Full-Stack Developer",
      period: "Oct 2025 – Present",
      current: true,
      bullets: [
        "Develop full-stack web applications and admin panels with React.js, Node.js, Express.js and MySQL.",
        "Design REST APIs and MySQL data models for authentication, session management and notifications.",
        "Contribute to ResumeUp, GK Quiz, and GymOwl, described under Projects.",
      ],
      stack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MySQL",
        "JWT",
        "Firebase",
        "Gemini API",
      ],
    },
    {
      id: "techrover-solutions",
      company: "TechRover Solutions",
      location: "Junagadh",
      role: "React.js Intern",
      period: "May 2025 – Aug 2025",
      current: false,
      bullets: [
        "Built responsive, component-based UI features with React Hooks and state management.",
        "Integrated REST APIs with front-end screens and debugged issues with the team.",
      ],
      stack: ["React.js", "JavaScript (ES6+)", "REST APIs"],
    },
  ],
  education: [
    {
      id: "mca-baou",
      degree: "MCA (pursuing)",
      institution: "Dr. Babasaheb Ambedkar Open University",
      period: "2026 – 2028",
      status: "Pursuing",
    },
    {
      id: "bsc-it-bknmu",
      degree: "B.Sc. IT",
      institution: "Bhakta Kavi Narsinh Mehta University",
      period: "2022 – 2025",
      status: "Completed",
    },
    {
      id: "school-sorath",
      degree: "Class 12 and Class 10",
      institution: "Sorath International School, Junagadh",
      period: "2022, 2020",
      status: "Completed",
    },
  ],
  certifications: [
    {
      id: "claude-code-in-action",
      title: "Claude Code in Action",
      issuer: "Anthropic",
      issued: "Jun 2026",
      credentialId: "qddhteqmajej",
      issuerMark: "anthropic",
      skills: [],
      credentialUrl: null,
    },
    {
      id: "claude-101",
      title: "Claude 101",
      issuer: "Anthropic",
      issued: "Jun 2026",
      credentialId: "ddr9zvdqe4zw",
      issuerMark: "anthropic",
      skills: [],
      credentialUrl: null,
    },
    {
      id: "responsive-web-design",
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      issued: "Jun 2024",
      credentialId: "vimal_malam-rwd",
      issuerMark: "freecodecamp",
      skills: ["HTML", "CSS"],
      credentialUrl: null,
    },
  ],
  howIWork: [
    {
      step: "01",
      title: "Understand",
      summary:
        "Define user workflows, API boundaries, relational schema rules, and failure cases — such as session handling or server-side contest checks — before building screens.",
      layer: "Architecture",
    },
    {
      step: "02",
      title: "Build",
      summary:
        "Implement responsive React interfaces, structured Express routes, MySQL models or stored procedures, and real-time or notification flows cleanly together.",
      layer: "Implementation",
    },
    {
      step: "03",
      title: "Test",
      summary:
        "Verify validation, authentication flows, backend behavior with Jest and Supertest, and responsive layouts across devices.",
      layer: "Verification",
    },
  ],
  resume: {
    // Kept null so the downloadable PDF never exposes a private phone number.
    // Visitors can print / save as PDF cleanly directly from /resume.
    pdfUrl: null,
    pdfPendingNotice:
      "Use Print / Save as PDF for an ATS-friendly copy without personal phone details.",
  },
};
