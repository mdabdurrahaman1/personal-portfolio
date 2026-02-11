import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Senior Front-end Developer",
      company: "WELAB | TECH SOLUTIONS",
      duration: "JAN 2019 - PRESENT",
      location: "Remote, Global",
      type: "Full Time",
      description: "Leading the development of modern web applications using React.js and Next.js. Responsible for building scalable UI components and optimizing performance for millions of users."
    },
    {
      role: "Junior Web Developer",
      company: "CREATIVE HUB",
      duration: "JUN 2017 - DEC 2018",
      location: "Dhaka, BD",
      type: "Full Time",
      description: "Collaborated with the design team to transform Figma sketches into responsive React components. Worked closely with the backend team for seamless API integrations."
    }
  ];

  return (
    <section id="experience" className="bg-[#020c1b] py-32 px-6 lg:px-20 text-white relative">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col items-center mb-24 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-[2px] bg-blue-500"></span>
            <span className="text-blue-500 font-bold text-xs tracking-[0.4em] uppercase">Pathways</span>
            <span className="w-8 h-[2px] bg-blue-500"></span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black uppercase tracking-tighter"
          >
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Journey.</span>
          </motion.h2>
        </div>

        {/* Experience List */}
        <div className="flex flex-col gap-12 relative">
          {/* Vertical Timeline Line (Desktop only) */}
          <div className="absolute left-0 top-0 w-[1px] h-full bg-gradient-to-b from-blue-600 via-blue-600/20 to-transparent hidden lg:block"></div>

          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative lg:pl-16 group"
            >
              {/* Timeline Dot (Desktop) */}
              <div className="absolute left-[-6px] top-10 w-3 h-3 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.8)] hidden lg:block group-hover:scale-150 transition-transform"></div>

              <div className="flex flex-col lg:flex-row bg-[#0a192f]/50 backdrop-blur-xl border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-blue-500/30 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-blue-900/10">
                
                {/* Left Side: Role Card */}
                <div className="lg:w-[350px] bg-gradient-to-br from-blue-600 to-blue-800 p-10 flex flex-col justify-between relative overflow-hidden shrink-0">
                  {/* Decorative Icon Background */}
                  <Briefcase size={150} className="absolute -right-10 -bottom-10 text-white/10 group-hover:rotate-12 transition-transform duration-700" />
                  
                  <div className="relative z-10">
                    <div className="bg-white/20 backdrop-blur-md w-fit px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                      {exp.type}
                    </div>
                    <h3 className="text-3xl font-black leading-tight mb-2 uppercase italic">{exp.role}</h3>
                  </div>

                  <div className="relative z-10 flex flex-col gap-2 opacity-80">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                      <Calendar size={14} /> {exp.duration}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                      <MapPin size={14} /> {exp.location}
                    </div>
                  </div>
                </div>

                {/* Right Side: Details */}
                <div className="p-10 lg:p-14 flex flex-col justify-center">
                  <h4 className="text-2xl font-black text-white mb-6 uppercase tracking-tight flex items-center gap-3">
                    {exp.company} 
                    <span className="w-10 h-[1px] bg-blue-500/50"></span>
                  </h4>
                  <p className="text-gray-400 leading-relaxed text-base md:text-lg max-w-2xl italic font-medium">
                    "{exp.description}"
                  </p>
                  
                  {/* Skill Badges (Extra Touch) */}
                  <div className="flex gap-3 mt-8 opacity-50 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] border border-white/20 px-3 py-1 rounded-md uppercase font-bold tracking-tighter">React</span>
                    <span className="text-[10px] border border-white/20 px-3 py-1 rounded-md uppercase font-bold tracking-tighter">Tailwind</span>
                    <span className="text-[10px] border border-white/20 px-3 py-1 rounded-md uppercase font-bold tracking-tighter">TypeScript</span>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;