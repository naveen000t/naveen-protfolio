import React from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const AboutTerminal = () => {
  return (
    <section id="about" className="py-20 px-4 md:px-8 relative bg-dark-bg">
      <div className="max-w-3xl mx-auto z-10 relative">
        <h2 className="text-3xl md:text-5xl font-orbitron mb-10 text-center flex justify-center items-center gap-4">
          <span className="text-neon-green">{'<'}</span>
          About_Me
          <span className="text-neon-green">{'/>'}</span>
        </h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-terminal-bg rounded-lg border border-gray-800 shadow-neon overflow-hidden"
        >
          {/* Terminal Header */}
          <div className="bg-[#111] px-4 py-2 flex items-center justify-between border-b border-gray-800">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-gray-500 text-sm font-fira flex items-center gap-2">
              <Terminal size={14} /> root@kali:~
            </div>
          </div>
          
          {/* Terminal Body */}
          <div className="p-6 font-fira text-sm md:text-base leading-relaxed text-gray-300">
            <div className="mb-4">
              <span className="text-neon-green font-bold">root@kali</span>
              <span className="text-blue-400">:~#</span> 
              <span className="ml-2">whoami</span>
              <p className="mt-2 text-gray-400">Naveen G - Ethical Hacker</p>
            </div>
            
            <div className="mb-4">
              <span className="text-neon-green font-bold">root@kali</span>
              <span className="text-blue-400">:~#</span> 
              <span className="ml-2">skills --list</span>
              <p className="mt-2 text-gray-400">
                Ethical Hacking | Penetration Testing | Web Security
              </p>
            </div>
            
            <div className="mb-4">
              <span className="text-neon-green font-bold">root@kali</span>
              <span className="text-blue-400">:~#</span> 
              <span className="ml-2">cat mission.txt</span>
              <p className="mt-2 text-gray-400 border-l-2 border-neon-green pl-3">
                "Identifying vulnerabilities before attackers exploit them"
              </p>
            </div>

            <div className="flex items-center mt-6 h-6">
              <span className="text-neon-green font-bold">root@kali</span>
              <span className="text-blue-400">:~#</span> 
              <span className="inline-block w-2.5 h-5 bg-neon-green ml-2 animate-blink shadow-neon"></span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutTerminal;
