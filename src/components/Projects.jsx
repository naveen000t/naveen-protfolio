import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, BrainCircuit, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';

const projectsData = [
  {
    title: "Emotional Intelligence AI Assistant",
    tag: "AI Project",
    status: "Ongoing",
    icon: BrainCircuit,
    description: "An AI-based system that detects and responds to human emotions using natural language processing. The system analyzes user input and provides emotionally aware responses.",
    features: [
      "Emotion detection from text",
      "Intelligent response generation",
      "Human-like interaction",
      "Continuous improvement (ongoing project)"
    ],
    tools: ["Python", "AI/NLP Concepts"],
    github: "#",
    demo: "#",
    color: "from-blue-500/20 to-purple-500/20",
    shadow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]",
    border: "hover:border-purple-500/50",
    textHighlight: "text-purple-400"
  },
  {
    title: "Basic Web Vulnerability Scanner",
    tag: "Cybersecurity Tool",
    status: "Completed",
    icon: ShieldCheck,
    description: "A simple tool that scans websites for common vulnerabilities like open ports, basic misconfigurations, and potential security issues. Built to demonstrate practical scanning skills.",
    features: [
      "Port scanning using Python",
      "Basic vulnerability detection",
      "URL input and scan results output",
      "Simple terminal-based interface"
    ],
    tools: ["Python", "Nmap Integration"],
    github: "#",
    demo: "#",
    color: "from-neon-green/10 to-emerald-900/20",
    shadow: "hover:shadow-[0_0_30px_rgba(0,255,0,0.2)]",
    border: "hover:border-neon-green/50",
    textHighlight: "text-neon-green"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 md:px-8 bg-[#030303] relative border-t border-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-orbitron text-white mb-4">
            FEATURED_<span className="text-neon-green drop-shadow-[0_0_8px_rgba(0,255,0,0.6)]">PROJECTS</span>
          </h2>
          <p className="font-fira text-gray-400 max-w-2xl mx-auto">
            A showcase of my dual expertise in intelligent systems and offensive security tools.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
          {projectsData.map((project, index) => {
            const Icon = project.icon;
            const isOngoing = project.status === "Ongoing";
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`bg-[#0a0a0a] border border-gray-800 rounded-xl p-8 group transition-all duration-500 ${project.shadow} ${project.border} relative overflow-hidden flex flex-col h-full`}
              >
                {/* Background ambient glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>
                
                {/* Header elements: Tag & Status */}
                <div className="flex justify-between items-center mb-6 relative z-10">
                  <span className={`px-3 py-1 text-xs font-orbitron tracking-widest uppercase border rounded-full bg-black/50 ${project.textHighlight} border-gray-700`}>
                    {project.tag}
                  </span>
                  
                  <div className={`flex items-center gap-1.5 text-xs font-fira uppercase tracking-wider ${isOngoing ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {isOngoing ? (
                      <Clock size={14} className="animate-pulse" />
                    ) : (
                      <CheckCircle2 size={14} />
                    )}
                    {project.status}
                  </div>
                </div>
                
                {/* Title & Icon */}
                <div className="flex items-start gap-4 mb-4 relative z-10">
                  <div className={`p-3 rounded-lg bg-black border border-gray-800 ${project.textHighlight}`}>
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-orbitron font-bold text-white group-hover:text-white transition-colors mt-1">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-gray-400 font-fira text-sm md:text-base leading-relaxed mb-6 relative z-10">
                  {project.description}
                </p>
                
                {/* Key Features List */}
                <div className="mb-8 relative z-10 flex-grow">
                  <h4 className="text-gray-500 text-xs font-orbitron mb-3 tracking-widest border-b border-gray-800 pb-2">KEY_FEATURES</h4>
                  <ul className="space-y-2 font-fira text-sm text-gray-300">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className={`mt-1 h-1.5 w-1.5 rounded-full ${isOngoing ? 'bg-purple-500' : 'bg-neon-green'} flex-shrink-0`}></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                  {project.tools.map((tool, i) => (
                    <span key={i} className="px-3 py-1 text-sm font-fira bg-black border border-gray-700 text-gray-300 rounded shadow-sm">
                      {tool}
                    </span>
                  ))}
                </div>
                
                {/* Actions */}
                <div className="flex gap-4 mt-auto pt-5 border-t border-gray-800/80 relative z-10">
                  <a href={project.github} className="flex flex-1 items-center justify-center gap-2 py-3 md:py-2.5 bg-[#111] hover:bg-gray-800 text-white rounded transition-colors text-sm font-fira border border-gray-700 hover:border-gray-500">
                    <Github size={16} /> Source Code
                  </a>
                  <a href={project.demo} className={`flex flex-1 items-center justify-center gap-2 py-3 md:py-2.5 text-black font-semibold rounded transition-all duration-300 text-sm font-fira shadow-lg hover:brightness-110 ${isOngoing ? 'bg-purple-500 shadow-purple-500/20' : 'bg-neon-green shadow-neon-green/20'}`}>
                    <ExternalLink size={16} /> View Demo
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
