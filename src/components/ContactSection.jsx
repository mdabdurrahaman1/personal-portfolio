import React from 'react';
import { Facebook, Globe, Linkedin, Mail, Phone, Send } from 'lucide-react';
import profileImg from '../assets/hero.jpeg'; // Path check kore niyo

const ContactSection = () => {
  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 font-sans">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[150px] rounded-full"></div>

      <div className="max-w-6xl w-full bg-slate-900/40 backdrop-blur-xl rounded-[2.5rem] overflow-hidden border border-white/5 shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row relative z-10">
        
        {/* Left Side: Professional Profile Card */}
        <div className="w-full lg:w-[38%] bg-gradient-to-b from-slate-800/50 to-slate-900/80 p-10 flex flex-col justify-between border-r border-white/5">
          <div>
            <div className="relative group w-fit mx-auto lg:mx-0">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative w-48 h-48 lg:w-56 lg:h-56 rounded-2xl overflow-hidden border border-white/10">
                <img 
                  src={profileImg} 
                  alt="Profile" 
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            <div className="mt-10 space-y-8">
              <div className="flex items-center gap-5 group">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-blue-500/10 group-hover:border-blue-500/30 transition-all">
                  <Mail className="text-blue-400" size={20} />
                </div>
                <div>
                  <p className="text-slate-500 text-[11px] font-bold uppercase tracking-[2px]">Email Me</p>
                  <p className="text-slate-200 font-medium">mabdurrahaman737@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/30 transition-all">
                  <Phone className="text-indigo-400" size={20} />
                </div>
                <div>
                  <p className="text-slate-500 text-[11px] font-bold uppercase tracking-[2px]">Call Anytime</p>
                  <p className="text-slate-200 font-medium">+880 19700 83926</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links with Hover Glow */}
          <div className="flex gap-4 mt-12 lg:mt-0">
            {[Facebook, Globe, Linkedin].map((Icon, index) => (
              <a key={index} href="#" className="p-3.5 bg-slate-800/50 rounded-2xl text-slate-400 border border-white/5 hover:border-blue-500/50 hover:text-blue-400 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] transition-all duration-300">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Right Side: Modern Form */}
        <div className="w-full lg:w-[62%] p-10 lg:p-16">
          <div className="mb-12">
            <span className="text-blue-500 font-semibold tracking-widest uppercase text-xs">Contact</span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white mt-3 leading-tight">
              Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">extraordinary.</span>
            </h2>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            <div className="relative">
              <input type="text" placeholder="Your Name" className="peer w-full bg-transparent border-b-2 border-slate-700 py-2 focus:border-blue-500 outline-none text-white transition-all placeholder-transparent" id="name" />
              <label htmlFor="name" className="absolute left-0 -top-6 text-sm text-slate-500 peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-6 peer-focus:text-blue-400 peer-focus:text-sm transition-all">Full Name</label>
            </div>

            <div className="relative">
              <input type="email" placeholder="Your Email" className="peer w-full bg-transparent border-b-2 border-slate-700 py-2 focus:border-blue-500 outline-none text-white transition-all placeholder-transparent" id="email" />
              <label htmlFor="email" className="absolute left-0 -top-6 text-sm text-slate-500 peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-6 peer-focus:text-blue-400 peer-focus:text-sm transition-all">Email Address</label>
            </div>

            <div className="md:col-span-2 relative mt-4">
              <textarea rows="3" placeholder="Message" className="peer w-full bg-transparent border-b-2 border-slate-700 py-2 focus:border-blue-500 outline-none text-white transition-all placeholder-transparent resize-none" id="message"></textarea>
              <label htmlFor="message" className="absolute left-0 -top-6 text-sm text-slate-500 peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-6 peer-focus:text-blue-400 peer-focus:text-sm transition-all">Message Details</label>
            </div>

            <div className="md:col-span-2 pt-6">
              <button className="group relative flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-5 px-10 rounded-2xl shadow-xl shadow-blue-500/20 transition-all active:scale-95 w-full md:w-auto">
                <span>Send Message</span>
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;