/**
 * Central site configuration, URLs, navigation, and tracked placeholders.
 * Read NEXT_PUBLIC_SITE_URL only from the environment; never hardcode a live URL here.
 */

export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Vimal Malam",
  roleTitle: "Full Stack Developer",
  location: "Ahmedabad, Gujarat, India",
  email: "vimalmalam.dev@gmail.com",
  social: {
    github: "https://github.com/VimalMalam",
    linkedin: "https://www.linkedin.com/in/vimal-malam",
  },
  navItems: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "The Stack", href: "/#stack-explained" },
    { label: "Projects", href: "/#projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/#contact" },
    { label: "Resume", href: "/resume" },
  ],
  seo: {
    homeTitle: "Vimal Malam | Full Stack Developer in Ahmedabad",
    homeDescription:
      "Vimal Malam is a Full Stack Developer in Ahmedabad building web apps with React, Node.js, Express and MySQL. View projects and resume.",
    resumeTitle: "Resume | Vimal Malam",
    resumeDescription:
      "Resume of Vimal Malam, Full Stack Developer in Ahmedabad experienced in React, Node.js, Express, MySQL, JWT authentication, and Firebase.",
  },
  // Pre-launch tracker: clear all items before final production launch.
  placeholders: [
    {
      id: "site-url",
      location: ".env / Vercel environment",
      description:
        "Set NEXT_PUBLIC_SITE_URL to your Vercel production URL or custom domain.",
    },
    {
      id: "bsc-degree-title",
      location: "content/profile.js -> education[0]",
      description:
        "Confirm the exact degree title printed on your B.Sc. IT certificate.",
    },
    {
      id: "resume-pdf",
      location: "content/profile.js -> resume.pdfUrl & public/resume/",
      description:
        "Replace your existing resume PDF (remove any 'B.Tech' mention) and provide the PDF file for download.",
    },
    {
      id: "gk-quiz-media",
      location: "content/projects.js -> gk-quiz",
      description:
        "Add GK Quiz screenshots, permission confirmation, and repository/live links if applicable.",
    },
    {
      id: "resumeup-details",
      location: "content/projects.js -> resumeup",
      description:
        "Fill in ResumeUp stack, features, problem, result, GitHub URL, and live URL, then set published: true.",
    },
    {
      id: "gymowl-approval",
      location: "content/projects.js -> gymowl",
      description:
        "Keep published: false until approved, and add project links/screenshots when ready.",
    },
    {
      id: "social-hub-status",
      location: "content/projects.js -> social-hub",
      description:
        "Kept with published: false per instructions; set published: true if you choose to showcase it.",
    },
  ],
};
