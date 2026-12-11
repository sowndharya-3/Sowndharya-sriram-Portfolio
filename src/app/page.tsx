import type { Metadata } from 'next';
import {
  HeroSection,
  ProfessionalHighlights,
  AboutSection,
  ExperienceTimeline,
  SkillsPlayground,
  ProcessWorkflow,
  EducationSection,
  ContactSection,
} from '@/components/sections';
import { ProjectShowcase } from '@/components/project-showcase';
import { AcademicShowcase } from '@/components/academic-showcase';
import { AILab } from '@/components/ai-lab';
import { person, siteUrl } from '@/data';
export const metadata: Metadata = { ...(siteUrl ? { alternates: { canonical: siteUrl } } : {}) };
export default function Home() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.title,
    description: person.introduction,
    email: person.email,
    sameAs: [person.github, person.linkedin],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Erode',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    ...(siteUrl ? { url: siteUrl, image: siteUrl + '/images/sowndharya-portrait.webp' } : {}),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <main id="main">
        <HeroSection />
        <ProfessionalHighlights />
        <AboutSection />
        <ProjectShowcase />
        <AcademicShowcase />
        <ExperienceTimeline />
        <SkillsPlayground />
        <ProcessWorkflow />
        <AILab />
        <EducationSection />
        <ContactSection />
      </main>
    </>
  );
}
