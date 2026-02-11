import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight, ShoppingCart, Globe, Briefcase, User } from 'lucide-react';

const Project = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'E-commerce', 'Agency', 'Company', 'Portfolio'];

  const projects = [
    {
      id: 1,
      title: "NexGen E-commerce",
      category: "E-commerce",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800",
      description: "A full-stack React shop with Stripe payment, cart logic, and admin dashboard.",
      tech: ["React", "Redux", "Stripe"],
      icon: <ShoppingCart size={20} />,
      gridSpan: "md:col-span-2"
    },
    {
      id: 2,
      title: "Creative Pulse Agency",
      category: "Agency",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600",
      description: "High-end landing page for digital agencies with complex Framer animations.",
      tech: ["React", "Framer Motion", "Tailwind"],
      icon: <Globe size={20} />,
      gridSpan: "md:col-span-1"
    },
    {
      id: 3,
      title: "Elite Bio-Tech Corp",
      category: "Company",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600",
      description: "Corporate website for a tech firm featuring dynamic career and news sections.",
      tech: ["Next.js", "Sanity CMS", "PostgreSQL"],
      icon: <Briefcase size={20} />,
      gridSpan: "md:col-span-1"
    },
    {
      id: 4,
      title: "Minimalist Dev Portfolio",
      category: "Portfolio",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800",
      description: "A sleek, dark-themed portfolio for developers with 3D model integration.",
      tech: ["React", "Three.js", "GSAP"],
      icon: <User size={20} />,
      gridSpan: "md:col-span-2"
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="project" className="bg-[#020c1b] py-32 px-6 lg:px-20 text-white relative">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-10">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-10 h-[2px] bg-blue-500"></span>
              <span className="text-blue-500 font-bold text-xs tracking-[0.4em] uppercase">My Works</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black uppercase tracking-tighter"
            >
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Projects.</span>
            </motion.h2>
          </div>

          {/* Minimalist Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-300 ${
                  filter === cat 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" 
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, ease: "circOut" }}
                className={`${project.gridSpan} group relative overflow-hidden rounded-[2.5rem] bg-[#0a192f] border border-white/5 h-[450px] md:h-[500px]`}
              >
                {/* Image */}
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020c1b] via-[#020c1b]/60 to-transparent"></div>

                {/* Floating Category Icon */}
                <div className="absolute top-8 left-8 w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center text-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-4 group-hover:translate-y-0">
                  {project.icon}
                </div>

                {/* Links */}
                <div className="absolute top-8 right-8 flex flex-col gap-3 translate-x-20 group-hover:translate-x-0 transition-transform duration-500">
                  <a href="#" className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-colors">
                    <Github size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-colors">
                    <ExternalLink size={18} />
                  </a>
                </div>

                {/* Content */}
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="flex gap-2 mb-4">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-[9px] bg-blue-600/20 backdrop-blur-md text-blue-300 px-3 py-1 rounded-lg font-bold uppercase tracking-wider border border-blue-500/10">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl font-black mb-2 group-hover:text-blue-400 transition-colors uppercase italic">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Arrow Indicator */}
                <div className="absolute bottom-10 right-10 text-white/20 group-hover:text-blue-500 group-hover:rotate-45 transition-all duration-500">
                  <ArrowUpRight size={40} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Call to Action */}
        <div className="mt-24 flex flex-col items-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-14 py-5 bg-white text-black font-black text-xs tracking-[0.3em] uppercase rounded-full overflow-hidden shadow-2xl"
          >
            <span className="relative z-10">View More Masterpieces</span>
            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Project;