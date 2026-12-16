import { siteConfig } from "@/content/site";
import { SharedStackProvider } from "@/components/stack/SharedStackProvider";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { StackExplainedSection } from "@/components/sections/StackExplainedSection";
import { HowIWorkSection } from "@/components/sections/HowIWorkSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TerminalSection } from "@/components/sections/TerminalSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata = {
  title: siteConfig.seo.homeTitle,
  description: siteConfig.seo.homeDescription,
};

export default function HomePage() {
  return (
    <SharedStackProvider>
      <HeroSection />
      <StatementSection />
      <AboutSection />
      <StackExplainedSection />
      <HowIWorkSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <TerminalSection />
      <ContactSection />
    </SharedStackProvider>
  );
}
