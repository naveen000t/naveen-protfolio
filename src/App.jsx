import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import HackingSimulator from './components/HackingSimulator';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  return (
    <div className="min-h-screen bg-dark-bg relative overflow-hidden">
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
      
      {/* Background Matrix Effect could be placed here or inside Hero */}
      
      <main className={`relative z-10 transition-opacity duration-1000 ${isLoading ? 'h-screen overflow-hidden opacity-0' : 'opacity-100'}`}>
        <Hero />
        <HackingSimulator />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
    </div>
  );
}

export default App;
