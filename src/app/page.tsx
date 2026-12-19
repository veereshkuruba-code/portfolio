import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Engineering } from '@/components/Engineering';
import { AIEngineeringToolkit } from '@/components/AIEngineeringToolkit';
import { SystemDesignToolkit } from '@/components/SystemDesignToolkit';
import { CurrentlyExploring } from '@/components/CurrentlyExploring';
import { Contact } from '@/components/Contact';
import { TechMarquee } from '@/components/TechMarquee';

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <About />
      <Experience />
      <Projects />
      <Engineering />
      <SystemDesignToolkit />
      <AIEngineeringToolkit />
      <CurrentlyExploring />
      <Contact />
    </>
  );
}
