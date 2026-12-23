export const profileContent = {
  hero: {
    eyebrow: "Ahmedabad, Gujarat, India",
    name: "Vimal Malam",
    title: "Full Stack Developer",
    summary:
      "Full Stack Developer in Ahmedabad building web applications with React, Node.js, Express and MySQL. I work across interfaces, REST APIs, authentication and notifications.",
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
      "I am Vimal Malam (Malam Vimal), a Full Stack Developer based in Ahmedabad, Gujarat, focused on building clear, reliable web applications with React, Node.js, Express, and MySQL.",
      "Across my production work, I design client interfaces alongside REST APIs, JWT device and session management, relational database logic, and multi-channel Firebase notifications.",
    ],
    photo: {
      src: "/images/MalamVimal-profile.webp",
      fallbackSrc: "/images/MalamVimal-profile.png",
      alt: "Vimal Malam, Full Stack Developer in Ahmedabad",
      width: 900,
      height: 900,
    },
  },
  experience: [
    {
      id: "excelsior-technologies",
      company: "Excelsior Technologies",
      location: "Ahmedabad, Gujarat",
      role: "Full Stack Developer",
      period: "Oct 2025 to present",
      current: true,
      bullets: [
        "Built a full-stack GK Quiz application with a React web app and admin panel on a Node.js, Express and MySQL backend",
        "Designed a contest system with server-side anti-cheat logic and an XP engine using base points, speed and streak bonuses",
        "Implemented JWT authentication with device and session management, plus multi-channel Firebase notifications",
        "Extended the quiz engine to text, image, audio and video questions",
      ],
      stack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT", "Firebase"],
    },
    {
      id: "techrover-solutions",
      company: "TechRover Solutions",
      location: "Junagadh, Gujarat",
      role: "React.js Intern",
      period: "May 2025 to Aug 2025",
      current: false,
      bullets: [
        "Built responsive, component-based UI with React Hooks, state management and REST API integration",
      ],
      stack: ["React.js", "JavaScript (ES6+)", "REST APIs"],
    },
  ],
  education: [
    {
      id: "mca-baou",
      // Currently studying
      degree: "Master of Computer Applications (MCA)",
      institution: "Dr. Babasaheb Ambedkar Open University (BAOU), Ahmedabad",
      period: "July 2026 to 2028",
      status: "Currently studying",
      note: null,
    },
    {
      id: "bsc-it-bknmu",
      // PLACEHOLDER: Confirm the exact wording printed on your B.Sc. IT certificate.
      degree: "B.Sc. IT",
      certificateTitlePlaceholder: "[PLACEHOLDER: Confirm exact certificate title]",
      institution: "Bhakta Kavi Narsinh Mehta University",
      period: "2022 to 2025",
      status: "Completed",
      note: null,
    },
  ],
  certifications: [
    {
      id: "claude-101",
      title: "Claude 101",
      issuer: "Anthropic",
    },
  ],
  howIWork: [
    {
      step: "01",
      title: "Understand",
      summary:
        "Define user workflows, API boundaries, relational schema rules, and failure cases—such as session revocation or server-side contest checks—before writing UI.",
      layer: "Architecture",
    },
    {
      step: "02",
      title: "Build",
      summary:
        "Implement responsive React interfaces, structured Express routes, MySQL queries or stored procedures, and Firebase notification triggers as one coherent system.",
      layer: "Implementation",
    },
    {
      step: "03",
      title: "Test",
      summary:
        "Verify validation, authentication flows, responsive layouts across screen sizes, and performance under real client and network conditions.",
      layer: "Verification",
    },
  ],
  resume: {
    // PLACEHOLDER: Provide updated PDF (ensure it lists B.Sc. IT / MCA and never B.Tech) at public/resume/Vimal-Malam-Resume.pdf
    pdfUrl: null,
    pdfPendingNotice:
      "PDF file pending update — use Print / Save as PDF in the meantime.",
  },
};
