import { siteConfig, getSiteUrl } from "@/content/site";
import { profileContent } from "@/content/profile";
import { skillGroups } from "@/content/skills";

/**
 * Safely serializes JSON-LD so closing script tags can never be injected.
 */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Builds the Schema.org WebSite graph so Google/Bing display the proper Site Name
 * and associate both "Vimal Malam" and "Malam Vimal" with this URL.
 */
export function buildWebsiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: ["Malam Vimal", "VimalMalam"],
    url: siteUrl,
  };
}

/**
 * Builds the Schema.org ProfilePage + Person structured data graph for the home page.
 * Only includes verified facts from /content.
 */
export function buildProfilePageJsonLd() {
  const siteUrl = getSiteUrl();
  const knowsAbout = skillGroups.flatMap((group) => group.items);
  const alumniOf = profileContent.education.map((edu) => ({
    "@type": "CollegeOrUniversity",
    name: edu.institution,
  }));
  const hasCredential = profileContent.certifications.map((cert) => ({
    "@type": "EducationalOccupationalCredential",
    name: cert.title,
    recognizedBy: {
      "@type": "Organization",
      name: cert.issuer,
    },
    ...(cert.credentialId ? { identifier: cert.credentialId } : {}),
  }));

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteUrl,
    name: siteConfig.seo.homeTitle,
    description: siteConfig.seo.homeDescription,
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      alternateName: ["Malam Vimal", "VimalMalam"],
      jobTitle: siteConfig.roleTitle,
      url: siteUrl,
      image: `${siteUrl}${profileContent.about.photo.fallbackSrc}`,
      description: profileContent.hero.summary,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      worksFor: {
        "@type": "Organization",
        name: "Excelsior Technologies",
      },
      alumniOf,
      hasCredential,
      knowsAbout,
      sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
    },
  };
}

/**
 * Builds Schema.org BreadcrumbList structured data for a project case study page.
 */
export function buildProjectBreadcrumbJsonLd(project) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteUrl}/#projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteUrl}/projects/${project.slug}`,
      },
    ],
  };
}
