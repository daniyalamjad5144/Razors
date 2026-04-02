import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiCheck } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Normalize image field for the cart
    const cartProduct = { ...product, image: product.image1 || product.image };
    addToCart(cartProduct);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };


  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="group relative bg-[#111] border border-white/5 overflow-hidden flex flex-col"
    >
      {product.badge && (
        <div className={`absolute top-3 left-3 z-20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${product.badge.toUpperCase() === 'SALE' ? 'bg-[#e63946] text-white' : 'bg-white text-black'}`}>
          {product.badge}
        </div>
      )}



      <button className="absolute top-3 right-3 z-20 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:text-[#e63946] transition-colors">
        <FiHeart />
      </button>

      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1a1a1a]">
        <img 
          src={product.image1} 
          alt={product.name} 
          className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 group-hover:opacity-0"
        />
        <img 
          src={product.image2} 
          alt={`${product.name} alternate`} 
          className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100 scale-105"
        />
        
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button 
            onClick={handleAddToCart}
            className={`w-full py-3 font-bold uppercase tracking-wide text-sm transition-colors flex items-center justify-center gap-2 ${
                added ? 'bg-green-500 text-white' : 'bg-[#e63946] text-white hover:bg-white hover:text-black'
            }`}
          >
            {added ? <><FiCheck /> Added</> : <><FiShoppingCart /> Add to Cart</>}
          </button>
        </div>

      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex gap-1 mb-2 text-[#e63946] text-xs">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className={i < Math.floor(product.rating) ? "text-[#e63946]" : "text-gray-600"} />
          ))}
          <span className="text-gray-500 ml-1">({product.reviews})</span>
        </div>
        <Link to={`/products/${product.id}`} className="font-bold text-gray-200 hover:text-[#e63946] transition-colors line-clamp-2 mb-2 uppercase tracking-wide">
          {product.name}
        </Link>
        <div className="mt-auto font-heading text-xl font-bold text-white tracking-wider">
          Rs. {product.price.toLocaleString()}
        </div>
      </div>
    </motion.div>
  );
}
