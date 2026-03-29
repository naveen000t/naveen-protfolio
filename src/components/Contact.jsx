import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Instagram, MessageCircle, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 md:px-8 bg-black relative border-t border-green-900/30">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-orbitron mb-6 text-center text-white">
          INITIATE_<span className="text-neon-green">CONTACT</span>
        </h2>
        <p className="text-center font-fira text-gray-400 mb-16 max-w-xl mx-auto">
          Connection secure. Ready to establish secure communication channel. Reach out for collaborations or security consultations.
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Details */}
          <div className="space-y-4 sm:space-y-6">
            <motion.a 
              href="https://wa.me/917603965832"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 bg-[#0a0a0a] border border-gray-800 hover:border-green-500 rounded-lg group transition-all duration-300 overflow-hidden relative"
            >
              <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,255,0,0.2)]">
                <MessageCircle className="text-green-500" />
              </div>
              <div>
                <h4 className="font-orbitron text-gray-300 text-sm mb-1 uppercase tracking-wider group-hover:text-white transition-colors">WhatsApp</h4>
                <p className="font-fira text-neon-green text-lg">+91 7603965832</p>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-r from-transparent to-green-500/5 group-hover:to-green-500/10 transition-all pointer-events-none"></div>
            </motion.a>

            <motion.a 
              href="mailto:naveengnaveeg44@gmail.com"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 bg-[#0a0a0a] border border-gray-800 hover:border-green-500 rounded-lg group transition-all duration-300 overflow-hidden relative"
            >
              <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,255,0,0.2)]">
                <Mail className="text-green-500" />
              </div>
              <div>
                <h4 className="font-orbitron text-gray-300 text-sm mb-1 uppercase tracking-wider group-hover:text-white transition-colors">Email</h4>
                <p className="font-fira text-neon-green text-sm sm:text-base md:text-lg break-all">naveengnaveeg44@gmail.com</p>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-r from-transparent to-green-500/5 group-hover:to-green-500/10 transition-all pointer-events-none"></div>
            </motion.a>

            <motion.a 
              href="https://www.instagram.com/__radha__krish__?igsh=MW10eTdqcWtxampwMA=="
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 bg-[#0a0a0a] border border-gray-800 hover:border-green-500 rounded-lg group transition-all duration-300 overflow-hidden relative"
            >
              <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,255,0,0.2)]">
                <Instagram className="text-green-500" />
              </div>
              <div>
                <h4 className="font-orbitron text-gray-300 text-sm mb-1 uppercase tracking-wider group-hover:text-white transition-colors">Instagram</h4>
                <p className="font-fira text-neon-green text-lg">@__radha__krish__</p>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-r from-transparent to-green-500/5 group-hover:to-green-500/10 transition-all pointer-events-none"></div>
            </motion.a>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-8 shadow-neon-hover"
          >
            <h3 className="text-xl font-orbitron text-white mb-6 border-b border-gray-800 pb-4">
              {'>'} TRANSMIT_MESSAGE
            </h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input 
                  type="text" 
                  placeholder="Identification (Name)" 
                  className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white font-fira focus:outline-none focus:border-neon-green transition-colors"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Return Address (Email)" 
                  className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white font-fira focus:outline-none focus:border-neon-green transition-colors"
                />
              </div>
              <div>
                <textarea 
                  placeholder="Encrypted Payload (Message)" 
                  rows="4"
                  className="w-full bg-black border border-gray-700 rounded px-4 py-3 text-white font-fira focus:outline-none focus:border-neon-green transition-colors resize-none"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-3 bg-neon-green/10 border border-neon-green text-neon-green hover:bg-neon-green hover:text-black font-orbitron font-bold tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                EXECUTE <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-gray-900 text-center font-fira text-sm text-gray-600 relative z-10">
        <p>&copy; {new Date().getFullYear()} Naveen G. All systems operational.</p>
        <span className="hidden">easter_egg: "the_cake_is_a_lie"</span>
      </div>
    </section>
  );
};

export default Contact;
