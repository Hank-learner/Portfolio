import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

import Hero from "@/components/hero/hero";
import TrustedStrip from "@/components/hero/trusted-strip";

import ExperienceSection from "@/components/experience/experience-section";
import JourneySection from "@/components/journey/journey-section";

import MBASection from "@/components/business/mba-section";
import ConsultingSection from "@/components/business/consulting-section";

import ProjectsSection from "@/components/projects/projects-section";
import ImpactSection from "@/components/impact/impact-section";

import GithubSection from "@/components/github/github-section";
import ContactSection from "@/components/contact/contact-section";

import Reveal from "@/components/shared/reveal";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <TrustedStrip />

        <ExperienceSection />

        <JourneySection />

        <Reveal>
          <MBASection />
        </Reveal>

        <Reveal>
          <ConsultingSection />
        </Reveal>

        <ProjectsSection />

        <Reveal>
          <ImpactSection />
        </Reveal>

        <GithubSection />
        <Reveal>
          <ContactSection />
        </Reveal>
      </main>

      <Footer />
    </>
  );
} 
