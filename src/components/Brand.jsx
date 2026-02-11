import React from 'react';
import { motion } from 'framer-motion';

const Brand = () => {
  // আপনার ক্লায়েন্ট বা যেসব কোম্পানির সাথে কাজ করেছেন তাদের নাম বা লোগো পাথ
  const brands = [
    { name: "Google", id: 1 },
    { name: "Microsoft", id: 2 },
    { name: "Netflix", id: 3 },
    { name: "Slack", id: 4 },
    { name: "Spotify", id: 5 },
    { name: "Amazon", id: 6 },
  ];

  return (
    <div className="bg-[#020c1b] py-10 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-gray-500 text-xs uppercase tracking-[0.3em] mb-8 font-semibold">
          Trusted by Innovative Companies
        </p>
        
        {/* Infinite Scroll Wrapper */}
        <div className="flex overflow-hidden group">
          <motion.div 
            animate={{ x: ["0%", "-100%"] }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="flex flex-nowrap min-w-full gap-20 items-center"
          >
            {/* মেইন ব্র্যান্ড লিস্ট */}
            {brands.map((brand) => (
              <div key={brand.id} className="flex-shrink-0">
                <h3 className="text-2xl md:text-3xl font-black text-white/20 hover:text-blue-500/50 transition-colors cursor-default">
                  {brand.name}
                </h3>
              </div>
            ))}
            {/* এনিমেশন লুপ ঠিক রাখার জন্য ডুপ্লিকেট লিস্ট */}
            {brands.map((brand) => (
              <div key={`dup-${brand.id}`} className="flex-shrink-0">
                <h3 className="text-2xl md:text-3xl font-black text-white/20 hover:text-blue-500/50 transition-colors cursor-default">
                  {brand.name}
                </h3>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Brand;