import { motion } from 'framer-motion';

export default function PromoBanner() {
  return (
    <section className="w-full relative py-24 my-10 overflow-hidden bg-[#e63946] flex items-center justify-center">
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="font-heading text-5xl md:text-7xl font-extrabold uppercase italic text-white tracking-widest mb-6"
        >
          NEW ARRIVALS <span className="text-black">—</span> DROP 004
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/90 text-lg md:text-xl font-medium mb-10 tracking-wide"
        >
          THE ELITE PERFORMANCE COLLECTION IS FINALLY HERE. SECURE YOURS BEFORE THEY SELL OUT.
        </motion.p>
        <motion.button 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-black text-white px-12 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
        >
          Explore Drop 004
        </motion.button>
      </div>
    </section>
  );
}
