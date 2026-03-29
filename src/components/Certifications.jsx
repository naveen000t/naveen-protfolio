import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, ExternalLink, ShieldCheck } from 'lucide-react';

const certData = [
  {
    title: "Artificial Intelligence for Cybersecurity",
    platform: "LinkedIn Learning",
    description: "Covers AI applications in cybersecurity and advanced threat detection methodologies.",
    link: "/certificates/ai-cybersecurity.pdf",
    icon: ShieldCheck,
    color: "from-blue-500/10 to-transparent",
    hoverBorder: "hover:border-blue-500/50",
    hoverShadow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]",
    textShadow: "drop-shadow-[0_0_5px_rgba(59,130,246,0.5)]"
  },
  {
    title: "Generative AI: The Evolution of Thoughtful Online Search",
    platform: "LinkedIn Learning",
    description: "Understanding modern AI systems, large language models, and search intelligence architecture.",
    link: "/certificates/generative-ai.pdf",
    icon: Award,
    color: "from-purple-500/10 to-transparent",
    hoverBorder: "hover:border-purple-500/50",
    hoverShadow: "hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]",
    textShadow: "drop-shadow-[0_0_5px_rgba(168,85,247,0.5)]"
  },
  {
    title: "SEO Foundations",
    platform: "LinkedIn Learning",
    description: "Basics of search engine optimization, web visibility, and organic traffic routing.",
    link: "/certificates/seo-foundations.pdf",
    icon: Award,
    color: "from-neon-green/10 to-transparent",
    hoverBorder: "hover:border-neon-green/50",
    hoverShadow: "hover:shadow-[0_0_20px_rgba(0,255,0,0.2)]",
    textShadow: "drop-shadow-[0_0_5px_rgba(0,255,0,0.5)]"
  },
  {
    title: "Project Management Institute (PMI)",
    platform: "PMI Certification",
    description: "Foundational knowledge related to project management concepts and execution frameworks.",
    link: "/certificates/pmi.pdf",
    icon: Briefcase,
    color: "from-orange-500/10 to-transparent",
    hoverBorder: "hover:border-orange-500/50",
    hoverShadow: "hover:shadow-[0_0_20px_rgba(249,115,22,0.3)]",
    textShadow: "drop-shadow-[0_0_5px_rgba(249,115,22,0.5)]"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-4 md:px-8 bg-black relative border-t border-gray-900">
      {/* Abstract Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-orbitron text-white mb-4">
            VERIFIED_<span className="text-neon-green drop-shadow-[0_0_8px_rgba(0,255,0,0.6)]">CREDENTIALS</span>
          </h2>
          <p className="font-fira text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Continuous learning and official certifications mapping my growth and foundational expertise.
          </p>
        </div>
        
        {/* Grid Layout: Desktop 2 cols, Mobile 1 col */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {certData.map((cert, index) => {
            const Icon = cert.icon;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 md:p-8 flex flex-col h-full group relative overflow-hidden transition-all duration-300 ${cert.hoverShadow} ${cert.hoverBorder} hover:-translate-y-1`}
              >
                {/* Background glow gradient strictly on top left */}
                <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>
                
                {/* Top Section */}
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className={`p-3 bg-black rounded-lg border border-gray-800 text-gray-400 group-hover:text-white transition-colors duration-300`}>
                    <Icon size={24} className={`group-hover:${cert.textShadow}`} />
                  </div>
                  <span className="text-xs font-orbitron text-gray-500 uppercase tracking-widest bg-gray-900 border border-gray-800 px-3 py-1 rounded-full">
                    {cert.platform}
                  </span>
                </div>
                
                {/* Text Content */}
                <div className="relative z-10 flex-grow">
                  <h3 className="text-xl md:text-xl lg:text-2xl font-orbitron font-bold text-white mb-3 group-hover:text-gray-100 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-gray-400 font-fira text-sm leading-relaxed mb-8">
                    {cert.description}
                  </p>
                </div>
                
                {/* Bottom CTA */}
                <div className="relative z-10 mt-auto pt-4 border-t border-gray-800/60">
                  <a 
                    href={cert.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex justify-center items-center gap-2 py-3 px-4 bg-neon-green/10 border border-neon-green text-neon-green rounded hover:bg-neon-green hover:text-black hover:shadow-[0_0_15px_rgba(0,255,0,0.6)] hover:scale-[1.02] transition-all duration-300 w-full text-sm font-orbitron uppercase tracking-widest group/btn"
                  >
                    View Certificate
                    <ExternalLink size={16} className="group-hover/btn:text-black transition-colors" />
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

export default Certifications;
