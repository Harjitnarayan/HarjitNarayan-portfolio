import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { DesignShowcaseSection } from './components/DesignShowcaseSection';
import { EducationSection } from './components/EducationSection';
import { BeyondCodingSection } from './components/BeyondCodingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <div className="min-h-screen bg-[#071D29] text-[#F7F6EF]">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <DesignShowcaseSection />
          <EducationSection />
          <BeyondCodingSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
