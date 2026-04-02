import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const categories = [
  { 
    name: 'Men', 
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop' 
  },
  { 
    name: 'Women', 
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop' 
  },
  { 
    name: 'Gear', 
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop' 
  },
  { 
    name: 'New Arrivals', 
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop' 
  }
];


export default function CategoryGrid() {
  return (
    <section className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {categories.map((cat, index) => (
          <motion.div 
            key={cat.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group relative aspect-[4/5] overflow-hidden bg-black cursor-pointer"
          >
            <img 
              src={cat.image} 
              alt={cat.name} 
              className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-40 transition-all duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
              <h3 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-wider text-white mb-4 group-hover:-translate-y-2 transition-transform duration-300">
                {cat.name}
              </h3>
              <Link 
                to={`/${cat.name.toLowerCase().replace(' ', '-')}`} 
                className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white text-black px-6 py-2 uppercase font-bold text-sm tracking-widest hover:bg-[#e63946] hover:text-white"
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
