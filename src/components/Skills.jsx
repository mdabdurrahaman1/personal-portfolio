import React from 'react';
import { motion } from 'framer-motion';
import { 
  RiReactjsLine, 
  RiJavascriptLine, 
  RiTailwindCssFill, 
  RiNodejsLine, 
  RiGithubFill 
} from "react-icons/ri"; // react-icons ব্যবহার করা হয়েছে
import { SiMongodb, SiFramer, SiNextdotjs, SiFirebase, SiTypescript } from "react-icons/si";

const Skills = () => {
  const skills = [
    { name: "React", icon: <RiReactjsLine className="text-cyan-400" />, level: "Expert" },
    { name: "Next.js", icon: <SiNextdotjs className="text-white" />, level: "Advanced" },
    { name: "JavaScript", icon: <RiJavascriptLine className="text-yellow-400" />, level: "Expert" },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-500" />, level: "Intermediate" },
    { name: "Tailwind", icon: <RiTailwindCssFill className="text-cyan-500" />, level: "Expert" },
    { name: "Framer Motion", icon: <SiFramer className="text-pink-500" />, level: "Advanced" },
    { name: "Node.js", icon: <RiNodejsLine className="text-green-500" />, level: "Intermediate" },
    { name: "MongoDB", icon: <SiMongodb className="text-green-400" />, level: "Intermediate" },
  ];

  return (
    <section id="skills" className="bg-[#020c1b] py-28 px-6 lg:px-20 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <motion.h4 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-blue-500 font-bold text-xs tracking-[0.3em] uppercase mb-4"
            >
              Technical Stack
            </motion.h4>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-black text-white leading-tight"
            >
              Mastering the tools of <br /> <span className="text-blue-500">Modern Web.</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 text-sm md:text-base max-w-xs md:text-right"
          >
            I specialize in building lightning-fast applications using the latest JavaScript ecosystem.
          </motion.p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 bg-gradient-to-br from-white/10 to-transparent border border-white/5 rounded-3xl hover:border-blue-500/50 transition-all duration-500"
            >
              {/* Background Glow Effect on Hover */}
              <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>

              <div className="relative z-10">
                <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{skill.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{skill.level}</span>
                </div>
              </div>

              {/* Decorative Corner Line */}
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 border-t-2 border-r-2 border-blue-500/30 rounded-tr-xl"></div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;