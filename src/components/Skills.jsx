import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Cybersecurity',
    skills: [
      { name: 'Ethical Hacking', level: 47 },
      { name: 'Penetration Testing', level: 50 },
      { name: 'Vulnerability Analysis', level: 68 },
      { name: 'Web Security (SQLi, XSS)', level: 39 },
    ]
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Kali Linux', level: 80 },
      { name: 'Nmap', level: 41 },
      { name: 'Burp Suite', level: 30 },
      { name: 'Metasploit', level: 61 },
    ]
  },
  {
    title: 'Programming',
    skills: [
      { name: 'Python (Scripting & Automation)', level: 70 },
      { name: 'Java (Core fundamentals, OOP)', level: 40 },
    ]
  },
  {
    title: 'Networking & Platforms',
    skills: [
      { name: 'TCP/IP, Ports, Protocols', level: 60 },
      { name: 'TryHackMe', level: 66 },
      { name: 'Hack The Box', level: 49 },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 md:px-8 bg-black relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-orbitron mb-16 text-center text-white drop-shadow-[0_0_10px_rgba(0,255,0,0.5)]">
          [ SYSTEM_<span className="text-neon-green">CAPABILITIES</span> ]
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-10">
          {skillCategories.map((category, catIndex) => (
            <motion.div 
              key={catIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="bg-hacker-gray p-6 border-l-2 border-neon-green rounded-r-lg group hover:bg-[#1f1f1f] transition-colors"
            >
              <h3 className="text-xl font-orbitron text-neon-green mb-6 flex items-center gap-2">
                <span className="text-gray-500 text-sm">##</span> {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-fira text-gray-300 text-sm">{skill.name}</span>
                      <span className="font-fira text-neon-green text-xs">{skill.level}%</span>
                    </div>
                    {/* Progress Bar Background */}
                    <div className="h-2 w-full bg-black rounded-full overflow-hidden border border-gray-800">
                      {/* Animated Fill - Add dynamic glow on parent hover */}
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 + (index * 0.1) }}
                        className="h-full bg-neon-green shadow-neon opacity-80 group-hover:opacity-100 group-hover:shadow-[0_0_15px_rgba(0,255,0,0.8)] transition-all duration-300"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
