import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Zap, Code2, Layers, Star, ArrowRight } from 'lucide-react';

const Services = () => {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'React SPA', 'Backend & API', 'Optimization'];

  const services = [
    {
      title: "Custom SPA Development",
      category: "React SPA",
      desc: "Building lightning-fast Single Page Applications (SPA) with React.js and modern routing for seamless UX.",
      icon: <Monitor size={22} />,
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600",
      rating: 5
    },
    {
      title: "API & Data Integration",
      category: "Backend & API",
      desc: "Seamlessly connecting React frontends with RESTful APIs, GraphQL, and Firebase for real-time data flow.",
      icon: <Code2 size={22} />,
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=600",
      rating: 5
    },
    {
      title: "Redux State Management",
      category: "React SPA",
      desc: "Managing complex application states using Redux Toolkit or Context API to ensure scalable architecture.",
      icon: <Layers size={22} />, 
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600",
      rating: 5
    },
    {
      title: "Performance Optimization",
      category: "Optimization",
      desc: "Optimizing React apps by reducing bundle size and improving Core Web Vitals for top-tier SEO rankings.",
      icon: <Zap size={22} />,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
      rating: 5
    }
  ];

  // Filter services based on selected tab
  const filteredServices = activeTab === 'All' 
    ? services 
    : services.filter(service => service.category === activeTab);

  return (
    <section id="services" className="bg-[#020c1b] py-32 px-6 lg:px-20 text-white relative">
      
      {/* Background Glow */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="w-12 h-[2px] bg-blue-600"></span>
              <span className="text-blue-500 font-bold text-xs tracking-[0.4em] uppercase">My Expertise</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-black leading-tight uppercase tracking-tighter"
            >
              Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Services</span> <br /> I am Providing
            </motion.h2>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all border ${
                  activeTab === cat 
                  ? "bg-blue-600 border-blue-600 text-white" 
                  : "bg-transparent border-white/10 text-gray-400 hover:border-blue-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid with Animation */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredServices.map((service, index) => (
              <motion.div
                layout
                key={service.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-[480px] rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-blue-500/50 transition-all duration-500 shadow-2xl"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url(${service.image})` }}
                ></div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#020c1b] via-[#020c1b]/80 to-transparent"></div>

                <div className="absolute inset-0 p-10 flex flex-col justify-end h-full">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-blue-600/40"
                  >
                    <span className="text-white">{service.icon}</span>
                  </motion.div>

                  <h3 className="text-2xl font-black mb-4 group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {service.desc}
                  </p>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          className={i < service.rating ? "fill-yellow-500 text-yellow-500" : "text-gray-600"} 
                        />
                      ))}
                    </div>
                    <ArrowRight size={20} className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                <div className="absolute top-6 right-6 px-4 py-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-full">
                  <span className="text-[10px] font-bold tracking-widest uppercase">{service.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 p-12 rounded-[3rem] bg-gradient-to-br from-blue-600/20 to-transparent border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left"
        >
          <div>
            <h3 className="text-3xl font-black mb-2">Need a Custom React Solution?</h3>
            <p className="text-gray-400 max-w-md">I am available for freelance projects and can help you build your next big idea.</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-sm tracking-widest uppercase transition-all shadow-xl shadow-blue-600/20"
          >
            Start a Project <ArrowRight className="inline ml-2" size={18} />
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
};

export default Services;