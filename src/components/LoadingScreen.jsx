import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress over 2.5 seconds
    const duration = 2500;
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          onComplete();
        }, 300); // Tiny hang at 100%
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }} // Cinematic fade out
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background FX: Moving light streaks (power & speed) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <motion.div 
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 1.5, ease: "linear", repeat: Infinity }}
          className="absolute top-[30%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-green to-transparent shadow-[0_0_15px_#00ff00]"
        />
        <motion.div 
          animate={{ x: ['200%', '-100%'] }}
          transition={{ duration: 2, ease: "linear", repeat: Infinity, delay: 0.5 }}
          className="absolute top-[65%] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-green to-transparent shadow-[0_0_20px_#00ff00] opacity-60"
        />
      </div>

      <div className="relative z-10 w-full max-w-sm px-8 flex flex-col items-center">
        {/* Abstract Cinematic Silhouette (Sleek Shape) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-14 relative w-56 h-16 flex justify-center items-center"
        >
          {/* Glowing outline suggesting speed / aerodynamic luxury shape */}
          <svg viewBox="0 0 200 60" className="w-full h-full drop-shadow-[0_0_20px_rgba(0,255,0,0.5)]">
            <motion.path
              d="M5,50 L40,25 L90,20 L130,22 L170,30 L195,50"
              fill="none"
              stroke="#00ff00"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            {/* Ground reflection line */}
            <motion.path
              d="M0,55 L200,55"
              fill="none"
              stroke="#00ff00"
              strokeWidth="1"
              opacity="0.2"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            />
          </svg>
        </motion.div>

        {/* Text Area */}
        <div className="text-center font-orbitron mb-8 w-full">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white text-xs md:text-sm tracking-[0.3em] mb-3 uppercase shadow-black drop-shadow-md"
          >
            Initializing Secure System...
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-neon-green/80 text-[10px] md:text-xs font-fira tracking-widest uppercase flex items-center justify-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full border border-neon-green animate-ping"></span>
            Loading Naveen G Portfolio
          </motion.div>
        </div>

        {/* Cinematic Progress Bar */}
        <div className="w-full h-[2px] bg-gray-900 rounded-full overflow-hidden relative shadow-[0_0_10px_rgba(0,0,0,0.5)]">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-neon-green shadow-[0_0_15px_#00ff00]"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Percentage */}
        <div className="mt-4 font-fira text-gray-500 text-xs text-right w-full tracking-wider flex justify-between">
          <span>SYS_BOOT</span>
          <span className="text-neon-green">{Math.floor(progress)}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
