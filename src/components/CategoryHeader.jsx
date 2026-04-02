import React from 'react';
import { motion } from 'framer-motion';

export default function CategoryHeader({ title, subtitle, backgroundImage }) {
  return (
    <div className="relative h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "linear" }}
          src={backgroundImage} 
          alt={title}
          className="w-full h-full object-cover object-center opacity-70"
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/40 to-black/80"></div>
      </div>


      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-[#e63946] font-bold tracking-[0.4em] uppercase text-xs md:text-sm mb-4 block">
            Razors Performance Gear
          </span>

          <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-black text-white uppercase tracking-tighter leading-none mb-4 md:mb-6">
            {title}
          </h1>
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed opacity-90">
            {subtitle}
          </p>
        </motion.div>
      </div>

      {/* Bottom Accent Line */}
      <motion.div 
        initial={{ height: 0 }}
        animate={{ height: "60px" }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-[#e63946] to-transparent hidden md:block"
      ></motion.div>
    </div>
  );
}
