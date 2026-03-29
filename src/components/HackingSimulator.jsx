import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const TerminalLine = ({ text, type, isCommand, isLast, onComplete }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (isCommand) {
      setDisplayedText(text);
      setIsTyping(false);
      if (onComplete) onComplete();
      return;
    }

    let i = 0;
    // Faster typing for realistic terminal feel
    const speed = 10; 
    
    // Safety check for empty text
    if (!text) {
      setIsTyping(false);
      if (onComplete) onComplete();
      return;
    }

    const interval = setInterval(() => {
      setDisplayedText(prev => prev + (text[i] || ""));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setIsTyping(false);
        if (onComplete) onComplete();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, isCommand, onComplete]);

  // Color selection based on type
  const getColor = () => {
    if (isCommand) return "text-white";
    switch(type) {
      case "error": return "text-red-500 shadow-red-500/20";
      case "warning": return "text-yellow-400";
      case "info": return "text-cyan-400";
      case "success": return "text-neon-green drop-shadow-[0_0_5px_rgba(0,255,0,0.4)]"; 
      case "system": return "text-gray-300";
      default: return "text-neon-green"; 
    }
  };

  return (
    <div className={`${getColor()} mb-1 font-fira text-xs sm:text-sm md:text-base break-words leading-relaxed whitespace-pre-wrap md:whitespace-nowrap`}>
      {isCommand ? (
        <span className="text-neon-green mr-2 font-bold">visitor@hacker-os:~$</span>
      ) : null}
      {displayedText}
      {/* Show cursor only if it's currently typing this line */}
      {isTyping && !isCommand && <span className="inline-block w-2 h-4 bg-neon-green ml-1 animate-pulse" />}
    </div>
  );
};

const HackingSimulator = () => {
  const [output, setOutput] = useState([
    { id: 'init-1', text: "NaveenOS v2.0.0 (tty1)", type: "system", isCommand: false },
    { id: 'init-2', text: "System initialized. Starting interactive shell...", type: "system", isCommand: false },
    { id: 'init-3', text: "Type 'help' to see available commands.", type: "system", isCommand: false }
  ]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [output, isProcessing]);

  // Keeps focus on input
  const handleContainerClick = () => {
    if (!isProcessing) {
      inputRef.current?.focus();
    }
  };

  const getCommandOutput = (cmd) => {
    switch (cmd) {
      case 'help':
        return [
          { text: "AVAILABLE COMMANDS:", type: "info" },
          { text: "  help        - Display all available commands", type: "system" },
          { text: "  whoami      - Display user information", type: "system" },
          { text: "  skills      - Show technical skills", type: "system" },
          { text: "  scan target - Run network enumeration", type: "system" },
          { text: "  naveen      - Initialize user profile", type: "system" },
          { text: "  clear       - Clears terminal screen", type: "system" }
        ];
      case 'whoami':
        return [
          { text: "Name: Naveen G", type: "success" },
          { text: "Role: Ethical Hacker", type: "system" },
          { text: "Specialization: Penetration Testing & Web Security", type: "system" }
        ];
      case 'skills':
        return [
          { text: "- Ethical Hacking", type: "info" },
          { text: "- Penetration Testing", type: "info" },
          { text: "- Python (Scripting & Automation)", type: "info" },
          { text: "- Java (Core Fundamentals)", type: "info" },
          { text: "- Nmap, Burp Suite, Metasploit", type: "info" }
        ];
      case 'scan target':
        return [
          { text: "Scanning target...", type: "system", delay: 300 },
          { text: "Open Ports: 22 (SSH), 80 (HTTP), 443 (HTTPS)", type: "system", delay: 600 },
          { text: "Vulnerability Found: XSS", type: "error", delay: 900 },
          { text: "Risk Level: Medium", type: "warning", delay: 300 }
        ];
      case 'naveen':
        return [
          { text: "Initializing Naveen G profile...", type: "info", delay: 400 },
          { text: "", type: "system", delay: 100 },
          { text: "Status: Active", type: "system", delay: 500 },
          { text: "Loading modules...", type: "info", delay: 600 },
          { text: "", type: "system", delay: 100 },
          { text: "✔ Reconnaissance", type: "success", delay: 700 },
          { text: "✔ Exploitation", type: "success", delay: 400 },
          { text: "✔ Privilege Escalation", type: "success", delay: 400 },
          { text: "", type: "system", delay: 100 },
          { text: "Access Granted.", type: "success", delay: 500 }
        ];
      default:
        return [
          { text: "Unknown command. Type 'help' to see available commands.", type: "error" }
        ];
    }
  };

  const handleCommand = (e) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const cmd = input.trim().toLowerCase();
    const newCmd = { id: Date.now(), text: input.trim(), isCommand: true };
    
    setOutput(prev => [...prev, newCmd]);
    setInput("");
    
    if (cmd === 'clear') {
      setOutput([]);
      return;
    }

    setIsProcessing(true);
    const lines = getCommandOutput(cmd);
    
    let totalDelay = 0;
    
    // Process each line in sequence
    lines.forEach((line, index) => {
      // Base delay + specific line delay + artificial wait for previous line
      const lineDelay = line.delay || (index === 0 ? 100 : 50);
      const startDelay = totalDelay + lineDelay;
      
      setTimeout(() => {
        setOutput(prev => [...prev, { ...line, id: Date.now() + index, isCommand: false }]);
        scrollToBottom();
      }, startDelay);
      
      // Calculate how long this line will take to type, add extra pause
      const typingDuration = (line.text.length * 10) + 100;
      totalDelay = startDelay + typingDuration;
      
      // If it's the last line, unlock the terminal when done typing
      if (index === lines.length - 1) {
        setTimeout(() => {
          setIsProcessing(false);
          scrollToBottom();
          // Short timeout to guarantee state applied then focus
          setTimeout(() => inputRef.current?.focus(), 10);
        }, totalDelay);
      }
    });

    // Fallback unlock to prevent permanently locked terminal
    if (lines.length === 0) {
      setIsProcessing(false);
    }
  };

  return (
    <section id="demo" className="py-20 px-4 md:px-8 bg-black relative">
      {/* Background glow effect for extra cyberpunk feel */}
      <div className="absolute inset-0 bg-neon-green/[0.02] pointer-events-none"></div>
      
      <div className="w-full max-w-full md:max-w-4xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-orbitron mb-6 text-center text-white flex items-center justify-center gap-3">
          <Terminal className="text-neon-green" size={40} />
          LIVE_<span className="text-neon-green drop-shadow-[0_0_10px_rgba(0,255,0,0.8)]">DEMO</span>
        </h2>
        
        <p className="text-center font-fira text-gray-400 mb-10 max-w-2xl mx-auto">
          Access the interactive terminal. Run authorized commands to explore system capabilities.
        </p>
        
        <motion.div 
          onClick={handleContainerClick}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#050505] rounded-xl border border-neon-green/30 shadow-[0_0_20px_rgba(0,255,0,0.15)] overflow-hidden font-fira cursor-text h-[450px] flex flex-col group transition-all duration-300 hover:border-neon-green/50 hover:shadow-[0_0_30px_rgba(0,255,0,0.25)] relative"
        >
          {/* Header */}
          <div className="bg-[#0a0a0a] px-4 py-3 flex items-center justify-between border-b border-neon-green/20">
            <div className="flex gap-2.5">
              <div className="w-3.5 h-3.5 rounded-full bg-red-500/80 shadow-[0_0_5px_theme('colors.red.500')]"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 shadow-[0_0_5px_theme('colors.yellow.500')]"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-green-500/80 shadow-[0_0_5px_theme('colors.green.500')]"></div>
            </div>
            <div className="text-neon-green/70 text-xs flex items-center gap-2 font-orbitron tracking-wider">
               TERMINAL // ROOT_ACCESS
            </div>
          </div>
          
          {/* Output Area */}
          <div 
            ref={containerRef} 
            className="p-4 md:p-5 flex-1 overflow-y-auto overflow-x-auto scrollbar-thin scrollbar-thumb-neon-green/20 scrollbar-track-transparent bg-transparent"
          >
            {output.map((line, i) => (
              <TerminalLine 
                key={line.id} 
                text={line.text} 
                type={line.type} 
                isCommand={line.isCommand} 
                isLast={i === output.length - 1}
              />
            ))}
            
            {/* Input Line */}
            <form onSubmit={handleCommand} className={`flex items-center mt-2 ${isProcessing ? 'opacity-50' : 'opacity-100'}`}>
              <span className="text-neon-green mr-2 font-bold whitespace-nowrap">visitor@hacker-os:~$</span>
              <div className="relative flex-1 flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isProcessing}
                  className="w-full bg-transparent border-none outline-none text-white font-fira focus:ring-0 z-10"
                  style={{ caretColor: '#00ff00' }}
                  autoComplete="off"
                  spellCheck="false"
                />
                {!isProcessing && input === "" && (
                  <span className="absolute left-0 text-neon-green/50 animate-pulse pointer-events-none">_</span>
                )}
              </div>
            </form>
          </div>
          
          {/* Subtle overlay lines for realistic terminal effect */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20" style={{ mixBlendMode: 'screen' }}></div>
        </motion.div>
      </div>
    </section>
  );
};

export default HackingSimulator;
