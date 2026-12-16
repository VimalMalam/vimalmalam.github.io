import { siteConfig } from "@/content/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { HowIWorkSection } from "@/components/sections/HowIWorkSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata = {
  title: siteConfig.seo.homeTitle,
  description: siteConfig.seo.homeDescription,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <HowIWorkSection />
      <ContactSection />
    </>
  );
}
