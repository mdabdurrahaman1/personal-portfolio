import React from 'react';
import { Facebook, Globe, Linkedin, Github, Instagram, ArrowUp } from 'lucide-react';

const Footer = () => {
  // পেজের একদম উপরে যাওয়ার জন্য ফাংশন
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#020617] pt-20 pb-10 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Background Subtle Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-blue-600/5 blur-[100px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand/Logo */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-white mb-6 tracking-tighter">
              A.RAHAMAN<span className="text-blue-500">.</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              Building digital experiences that combine design, technology, and purpose. Let's create something amazing.
            </p>
            <div className="flex gap-4">
              {[Github, Linkedin, Instagram, Facebook].map((Icon, index) => (
                <a key={index} href="#" className="text-slate-500 hover:text-blue-400 transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Portfolio'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-white hover:translate-x-1 transition-all inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">What I Do</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">Web Development</li>
              <li className="hover:text-white transition-colors cursor-pointer">UI/UX Design</li>
              <li className="hover:text-white transition-colors cursor-pointer">Mobile Apps</li>
              <li className="hover:text-white transition-colors cursor-pointer">SEO Optimization</li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
            <p className="text-slate-400 text-sm mb-4">Subscribe to get latest updates and news.</p>
            <div className="flex bg-slate-800/50 rounded-xl p-1 border border-white/5 focus-within:border-blue-500/50 transition-all">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-transparent border-none outline-none text-white px-3 py-2 text-sm w-full"
              />
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm transition-all font-medium">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Md Abdur Rahaman. All rights reserved.
          </p>
          
          {/* Scroll to Top Button */}
          <button 
            onClick={scrollToTop}
            className="p-3 bg-slate-800 hover:bg-blue-600 text-white rounded-full transition-all group"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>

          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;