import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroScreen } from './components/IntroScreen';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { TechStack } from './components/TechStack';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-ink-900 font-sans text-body">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#070B0E_0%,#081113_42%,#070B0E_100%)]" />
          <div className="grid-lines absolute inset-0 opacity-55 [mask-image:linear-gradient(to_bottom,transparent,#000_10%,#000_88%,transparent)]" />
          <div className="absolute -left-[14%] top-[-12%] h-[640px] w-[640px] rounded-full bg-emerald-500/[0.075] blur-[160px]" />
          <div className="absolute -right-[12%] top-[28%] h-[600px] w-[600px] rounded-full bg-cyan-500/[0.045] blur-[170px]" />
          <div className="absolute bottom-[-18%] left-[18%] h-[560px] w-[560px] rounded-full bg-teal-500/[0.055] blur-[160px]" />
          <div className="noise-layer absolute inset-0 opacity-[0.03] mix-blend-overlay" />
        </div>

        <AnimatePresence>
          {showIntro ? <IntroScreen key="intro" onComplete={handleIntroComplete} /> : null}
        </AnimatePresence>

        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero ready={!showIntro} />
          <About />
          <TechStack />
          <Education />
          <Experience />
          <Projects />
          <Services />
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
