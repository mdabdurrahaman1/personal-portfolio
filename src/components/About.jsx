import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Rocket, CheckCircle2, Download, ExternalLink } from 'lucide-react'; 
import aboutImg from '../assets/hero.jpeg';

const About = () => {
  const stats = [
    { label: 'Years Experience', value: '02+' },
    { label: 'Projects Completed', value: '40+' },
    { label: 'Happy Clients', value: '15+' },
    { label: 'Code Commits', value: '500+' },
  ];

  return (
    <section className="relative bg-[#020c1b] py-20 md:py-32 px-6 lg:px-20 text-white overflow-hidden" id="about">
      {/* Background Decorative Element */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Main Grid: stack on mobile (cols-1), side-by-side on lg screen */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Section: Image - Responsive adjustment */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1" // Mobile এ লেখা আগে আসবে চাইলে order চেঞ্জ করতে পারেন
          >
            <div className="relative z-10 w-full max-w-[320px] md:max-w-[400px] mx-auto lg:mx-0">
              {/* Floating Rocket Icon */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-blue-600 p-3 md:p-4 rounded-2xl shadow-xl z-20"
              >
                <Rocket className="text-white" size={24} />
              </motion.div>

              {/* Main Image Container */}
              <div className="rounded-[2.5rem] overflow-hidden border border-white/10 p-2 bg-white/5 backdrop-blur-sm shadow-2xl">
                <img 
                  src={aboutImg} 
                  alt="Md Abdur Rahaman" 
                  className="rounded-[2rem] w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700 aspect-[4/5]"
                />
              </div>
              
              {/* Years of Exp Badge - Visible on md+ screens */}
              <div className="absolute -bottom-6 -left-6 bg-[#0a192f] p-4 md:p-6 rounded-2xl border border-blue-500/30 shadow-2xl hidden sm:block z-20">
                <h4 className="text-2xl md:text-3xl font-bold text-blue-500">2+</h4>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest">Years of <br /> Experience</p>
              </div>
            </div>
          </motion.div>

          {/* Right Section: Info */}
          <div className="relative z-10 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-blue-500 font-bold text-xs md:text-sm tracking-[0.3em] uppercase mb-4 italic">Who am I?</h4>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
                Crafting Digital Stories Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Code & Design</span>
              </h2>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-sm md:text-base leading-relaxed mb-8"
            >
              <p className="mb-4">
                I am <span className="text-white font-semibold">Md Abdur Rahaman</span>, a results-driven React Developer. I don’t just build websites; I create digital experiences that are fast, accessible, and scalable.
              </p>
              <p className="text-xs md:text-sm italic border-l-2 border-blue-500 pl-4 bg-blue-500/5 py-3">
                "I believe that clean code is not just a requirement, but an art form that ensures scalability and future-proof digital products."
              </p>
            </motion.div>

            {/* Service Tags - 2 columns on small mobile too */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                { icon: <Code2 size={16} />, text: 'Frontend Architecture' },
                { icon: <Palette size={16} />, text: 'Modern UI/UX Design' },
                { icon: <CheckCircle2 size={16} />, text: 'Performance Optimization' },
                { icon: <Rocket size={16} />, text: 'Responsive Solutions' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-gray-300">
                  <span className="text-blue-500 bg-blue-500/10 p-2 rounded-lg shrink-0">{item.icon}</span>
                  <span className="text-xs md:text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-white/5">
              {stats.map((stat, index) => (
                <div key={index} className="text-center md:text-left group">
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-blue-500 transition-colors tracking-tighter">{stat.value}</h3>
                  <p className="text-[9px] text-gray-500 uppercase tracking-widest mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 md:gap-8 mt-10">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.2)" }} 
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-[10px] md:text-xs tracking-widest uppercase transition-all"
              >
                Download CV <Download size={16} />
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 text-[10px] md:text-xs font-bold tracking-widest text-gray-400 hover:text-blue-500 transition-all uppercase group"
              >
                View My Works 
                <ExternalLink size={16} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;