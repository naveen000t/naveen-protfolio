import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Terminal, Shield, ChevronDown } from 'lucide-react';
import MatrixRain from './MatrixRain';

const Hero = () => {
  const scrollToDemo = () => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden px-4">
      <MatrixRain />
      
      {/* Overlay gradient to keep text readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-dark-bg z-0" />
      
      <motion.div 
        className="z-10 text-center max-w-4xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div 
          className="mx-auto w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-neon-green flex items-center justify-center shadow-neon mb-6 bg-black/50 overflow-hidden"
          whileHover={{ scale: 1.05 }}
        >
          {/* We replace profile pic with a Hacker icon since no pic was provided, could be swappable */}
          <Shield className="w-12 h-12 text-neon-green animate-pulse" />
        </motion.div>
        
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 font-orbitron tracking-wider leading-tight">
          <span className="text-white">Naveen</span> <span className="text-neon animate-glitch inline-block">G</span>
        </h1>
        
        <div className="text-lg sm:text-2xl md:text-3xl font-fira h-20 sm:h-auto mb-8 text-gray-300">
          <Typewriter
            words={[
              "Hi, I'm Naveen G — Ethical Hacker",
              "Breaking systems. Securing futures."
            ]}
            loop={0}
            cursor
            cursorStyle='_'
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={2000}
          />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToDemo}
            className="px-8 py-3 bg-transparent border-neon text-neon-green font-fira font-semibold hover:bg-neon-green hover:text-black transition-all duration-300 w-full sm:w-auto uppercase tracking-widest flex items-center justify-center gap-2"
          >
            <Terminal size={18} />
            View Projects
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="px-8 py-3 bg-neon-green/10 border-neon text-white font-fira font-semibold hover:bg-neon-green/20 transition-all duration-300 w-full sm:w-auto uppercase tracking-widest"
          >
            Contact Me
          </motion.button>
        </div>
        
      </motion.div>

      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 text-gray-500 hidden sm:flex flex-col items-center cursor-pointer hover:text-white transition-colors"
        onClick={scrollToDemo}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-sm font-fira mb-2">SCROLL DOWN</span>
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;
