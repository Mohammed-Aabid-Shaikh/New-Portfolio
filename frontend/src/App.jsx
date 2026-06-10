import React, { Suspense, useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Preloader from './components/Preloader';
import Chatbot from './components/Chatbot';
import './App.css';
import Lenis from 'lenis';

// Lazy load below-the-fold components to reduce initial JS payload
const About = React.lazy(() => import('./sections/About'));
const Skills = React.lazy(() => import('./sections/Skills'));
const Experience = React.lazy(() => import('./sections/Experience'));
const Projects = React.lazy(() => import('./sections/Projects'));
const Certifications = React.lazy(() => import('./sections/Certifications'));
const Education = React.lazy(() => import('./sections/Education'));
const Services = React.lazy(() => import('./sections/Services'));
const Testimonials = React.lazy(() => import('./sections/Testimonials'));
const Contact = React.lazy(() => import('./sections/Contact'));

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    // Prevent scrolling while preloader is active
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      if (lenisRef.current) lenisRef.current.stop();
    } else {
      document.body.style.overflow = 'unset';
      if (lenisRef.current) lenisRef.current.start();
    }
  }, [isLoading]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <AnimatePresence mode="wait">
        {isLoading && <Preloader setLoading={setIsLoading} />}
      </AnimatePresence>

      <Navbar />
      
      <main>
        {/* Load Hero eagerly for fast Largest Contentful Paint (LCP) */}
        <Hero />
        
        <Suspense fallback={<div className="w-full h-32 flex items-center justify-center opacity-0"></div>}>
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Education />
          <Services />
          <Testimonials />
          <Contact />
        </Suspense>
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
