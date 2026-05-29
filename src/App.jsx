// App.jsx - Main controller setting up smooth scroll, loading transitions, and layouts
import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

// Core Components
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';

// Lazy Loaded Heavy Components
const Background3D = React.lazy(() => import('./components/Background3D'));

// Page Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Services from './sections/Services';
import Achievements from './sections/Achievements';
import Testimonials from './sections/Testimonials';
import Blog from './sections/Blog';
import Gallery from './sections/Gallery';
import Contact from './sections/Contact';
import Resume from './sections/Resume';
import Footer from './sections/Footer';
import NotFound from './sections/NotFound';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showGame, setShowGame] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);

  // Sync custom page transition sweep event
  useEffect(() => {
    const handleGlitch = () => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 550);
    };
    window.addEventListener('trigger-glitch-sweep', handleGlitch);
    return () => window.removeEventListener('trigger-glitch-sweep', handleGlitch);
  }, []);

  // Initialize Lenis Smooth Inertia Scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential out
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.05
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Preloader Overlay screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen text-slate-400 bg-black selection:bg-cyan-500/30 selection:text-cyan-200">
          
          {/* Custom Cursor Trail */}
          <CustomCursor />
          
          {/* WebGL Canvas Background */}
          <React.Suspense fallback={null}>
            <Background3D />
          </React.Suspense>

          {/* CRT Scanline aesthetics overlay */}
          <div className="cyber-scanlines" />

          {/* Active Theory Transition sweep overlay */}
          {glitchActive && <div className="transition-glitch-overlay glitch-sweep-active" /> }

          {/* Sticky Navbar */}
          <Navbar />

          {/* Command Palette search trigger */}
          <CommandPalette onOpenGame={() => setShowGame(true)} />

          {/* Glitched 404 Mini-game console modal */}
          {showGame && (
            <NotFound onClose={() => setShowGame(false)} />
          )}

          {/* Page Sections Container */}
          <main className="relative z-10 w-full overflow-hidden">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Services />
            <Achievements />
            <Testimonials />
            <Blog />
            <Gallery />
            <Contact />
            <Resume />
          </main>

          {/* System Footer telemetry feeds */}
          <Footer />

        </div>
      )}
    </>
  );
}
