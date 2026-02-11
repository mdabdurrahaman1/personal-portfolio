import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Facebook, Globe, Linkedin, ArrowRight } from 'lucide-react';
import heroImg from '../assets/hero.jpeg';

const Hero = () => {
  const words = ["FRONTEND DEVELOPER", "WEB DESIGNER", "DIGITAL MARKETER", "REACT DEVELOPER"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const fullText = words[currentWordIndex];
      
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setSpeed(100); 
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setSpeed(50);
      }

      if (!isDeleting && currentText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000); 
      } 
      else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    };

    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, speed, words]); // dependency array fixed

  return (
    <section className="relative min-h-screen flex items-center bg-[#020c1b] overflow-hidden px-6 lg:px-20 py-20 font-sans" id="home">
      
      {/* Background Glow - Reduced size for mobile to prevent overflow */}
      <div className="absolute top-[-5%] left-[-5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none opacity-50"></div>
      
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* --- Left Content --- */}
        <div className="relative z-10 order-2 lg:order-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
              <span className="w-8 h-[1px] bg-blue-500"></span>
              <span className="text-blue-400 text-[10px] font-bold tracking-[0.4em] uppercase">
                React Developer & Designer
              </span>
            </div>
          </motion.div>
          
          <div className="min-h-[120px] md:min-h-[150px]">
            <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight uppercase">
              HAY! I'M <span className="text-blue-500">Md Abdur Rahaman</span> <br />
              <span className="text-xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 block mt-3">
                I'M A {currentText}
                <span className="text-blue-500 animate-pulse ml-1">|</span>
              </span>
            </h1>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-400 text-sm md:text-base max-w-md mx-auto lg:mx-0 mb-10 leading-relaxed font-light mt-6"
          >
            Passionate React Developer dedicated to building high-performance, interactive, and scalable web applications.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8"
          >
            <button className="w-full sm:w-auto group relative px-8 py-4 bg-white text-black rounded-full font-bold text-[10px] tracking-widest transition-all hover:bg-blue-600 hover:text-white overflow-hidden shadow-2xl uppercase">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Work With Me <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
            </button>

            <div className="flex items-center gap-6">
              {[
                { icon: <Facebook size={20} />, href: "#" },
                { icon: <Globe size={20} />, href: "#" },
                { icon: <Linkedin size={20} />, href: "#" }
              ].map((item, i) => (
                <motion.a 
                  key={i} 
                  href={item.href}
                  whileHover={{ y: -5 }}
                  className="text-gray-500 hover:text-blue-400 transition-colors"
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* --- Right Content --- */}
        <div className="relative order-1 lg:order-2 flex justify-center items-center">
          {/* Animated Circles - Scaled down for mobile */}
          <div className="absolute inset-0 flex justify-center items-center opacity-10 pointer-events-none">
              <div className="absolute w-[250px] h-[250px] md:w-[380px] md:h-[380px] border border-dashed border-white/30 rounded-full animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] border border-white/5 rounded-full"></div>
          </div>

          {/* Dots Pattern - Hidden on mobile */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[200px] h-full hidden lg:flex flex-col justify-center gap-5 opacity-5 pointer-events-none">
            {[...Array(12)].map((_, i) => <div key={i} className="w-full h-[1px] bg-white"></div>)}
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10 w-full max-w-[280px] md:max-w-[400px]"
          >
            <div className="relative">
               {/* Small floating element */}
               <motion.div 
                animate={{ y: [0, -15, 0] }} 
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} 
                className="absolute -top-5 -right-5 w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl z-20 shadow-2xl rotate-12 hidden md:block" 
               />
               
               <img 
                src={heroImg} 
                alt="Abdur Rahaman" 
                className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-[2rem] border-4 border-white/5"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fixed Scroll Indicator - Prevented CSS transform issues */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:block">
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="flex flex-col items-center gap-2 text-gray-500 opacity-50"
        >
          <span className="text-[8px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-blue-500 to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;