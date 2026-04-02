import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiStar, FiCheck } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useState, useMemo } from 'react';

export default function ProductPage() {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  // Mock product data - normally would fetch by ID
  const product = useMemo(() => ({
    id: productId || 'p1',
    name: 'Pro Lifting Belt Leather',
    price: 4500,
    rating: 4.8,
    reviews: 124,
    description: 'Engineered for heavy compound movements, our professional-grade leather lifting belt provides unmatched core stability and lower back support. Made with 100% genuine leather.',
    features: ['10mm Thickness', 'Double Prong Buckle', 'Suede Lining', 'Heavy Duty Stitching'],
    image: 'https://images.unsplash.com/photo-1584852920235-98565aebce48?auto=format&fit=crop&q=80&w=1000',
    image2: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=1000',
  }), [productId]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="min-h-screen py-16 px-4 md:px-8 max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Image Gallery */}
        <div className="flex flex-col gap-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="aspect-[4/5] w-full relative bg-[#111] overflow-hidden">
             <img src={product.image} alt={product.name} className="object-cover w-full h-full" />
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square bg-[#111]"><img src={product.image2} alt="Detail" className="object-cover w-full h-full" /></div>
            <div className="aspect-square bg-[#111] flex items-center justify-center text-gray-500">More Images</div>
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col">
          <nav className="text-gray-500 text-sm mb-6 uppercase tracking-wider">
            Home / Gear / <span className="text-white">{product.name}</span>
          </nav>
          
          <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-wider text-white mb-4">
            {product.name}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="text-3xl font-heading font-bold text-[#e63946]">Rs. {product.price.toLocaleString()}</div>
            <div className="flex items-center gap-1 text-[#e63946] text-sm">
              {[...Array(5)].map((_, i) => <FaStar key={i} />)}
              <span className="text-gray-500 ml-1">({product.reviews} Reviews)</span>
            </div>
          </div>

          <p className="text-gray-400 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-8">
            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">Key Features</h3>
            <ul className="list-disc list-inside text-gray-400 flex flex-col gap-2">
              {product.features.map(f => <li key={f}>{f}</li>)}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-auto">
            <button 
                onClick={handleAddToCart}
                className={`flex-1 py-4 font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                    added ? 'bg-green-500 text-white' : 'bg-[#e63946] text-white hover:bg-white hover:text-black'
                }`}
            >
              {added ? <><FiCheck /> Added to Cart</> : <><FiShoppingCart className="text-xl" /> Add to Cart</>}
            </button>
            <button className="w-16 flex items-center justify-center border border-white/20 text-white hover:text-[#e63946] hover:border-[#e63946] transition-colors">
              <FiHeart className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

