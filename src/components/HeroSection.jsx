import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop")' }}
      >
        <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
      </div>


      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16 flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-heading text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white mb-6 leading-[0.9]"
        >
          SHARPEN YOUR<br/><span className="text-[#e63946] italic">PERFORMANCE.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-sm md:text-xl text-gray-300 font-medium mb-10 max-w-xl mx-auto uppercase tracking-widest opacity-80"
        >
          Elite sportswear engineered for those who cut through the noise.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <button className="bg-[#e63946] text-white px-8 md:px-12 py-4 md:py-5 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 rounded-sm text-xs md:text-sm">
            View Elite Collection
          </button>
        </motion.div>
      </div>


      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }} 
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-12 bg-[#e63946]"
        />
      </motion.div>
    </section>
  );
}
