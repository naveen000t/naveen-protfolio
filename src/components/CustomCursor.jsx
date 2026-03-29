import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Track if device is touch or needs mouse
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Basic touch check
    if (('ontouchstart' in window) || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
      return;
    }

    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Center dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-neon-green rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2"
        animate={{ x: mousePosition.x, y: mousePosition.y }}
        transition={{ type: "tween", ease: "linear", duration: 0 }}
      />
      {/* Outer crosshair ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-neon-green/50 rounded-full pointer-events-none z-50 flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
        animate={{ x: mousePosition.x, y: mousePosition.y }}
        transition={{ type: "tween", ease: "linear", duration: 0.1 }}
      >
        <div className="absolute w-[2px] h-full bg-neon-green/30" />
        <div className="absolute h-[2px] w-full bg-neon-green/30" />
      </motion.div>
    </>
  );
};

export default CustomCursor;
