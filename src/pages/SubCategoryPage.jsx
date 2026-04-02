import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import CategoryHeader from '../components/CategoryHeader';
import PromoBanner from '../components/PromoBanner';
import { motion } from 'framer-motion';

// Mock data logic for subcategories (using a mix of local images)
const getProductsBySubCategory = (subSlug) => {
  const productsMap = {
    // Men sub-categories
    't-shirts': [
      { id: 'm-ts1', name: "Aero-Tech Drop Tee", price: 3200, image1: '/images/shirt1.png', image2: '/images/shirt2.png', rating: 4.8, reviews: 154, badge: 'HOT' },
      { id: 'm-ts2', name: "Pro-Series Crew Neck", price: 2800, image1: '/images/shirt3.png', image2: '/images/shirt4.png', rating: 4.7, reviews: 89, badge: 'SALE' }
    ],
    'trousers': [
      { id: 'm-tr1', name: "Iron Soul Track Pants", price: 5500, image1: '/images/trouser1.png', image2: '/images/trouser2.png', rating: 4.9, reviews: 210, badge: 'NEW' },
      { id: 'm-tr2', name: "Stealth Training Joggers", price: 4800, image1: '/images/trouser3.png', image2: '/images/trouser4.png', rating: 4.8, reviews: 142 }
    ],
    'compression': [
      { id: 'm-cp1', name: "Matrix Compression Pro", price: 4200, image1: '/images/compression1.png', image2: '/images/compression2.png', rating: 5.0, reviews: 76, badge: 'BESTSELLER' }
    ],
    'shorts': [
      { id: 'm-sh1', name: "Apex Training Shorts", price: 3500, image1: '/images/shorts1.png', image2: '/images/shirt1.png', rating: 4.7, reviews: 112 }
    ],
    // Women sub-categories
    'crop-tops': [
      { id: 'w-ct1', name: "Zenith Crop Tank", price: 2500, image1: '/images/women1.png', image2: '/images/women2.png', rating: 4.9, reviews: 245, badge: 'HOT' },
      { id: 'w-ct2', name: "Aura Breathable Crop", price: 2200, image1: '/images/women3.png', image2: '/images/women4.png', rating: 4.8, reviews: 120 }
    ],
    'leggings': [
      { id: 'w-lg1', name: "Flex High-Waist Pro", price: 4800, image1: '/images/women5.png', image2: '/images/women6.png', rating: 5.0, reviews: 312, badge: 'PREMIUM' },
      { id: 'w-lg2', name: "Sculpt Seamless Tights", price: 4500, image1: '/images/women7.png', image2: '/images/women8.png', rating: 4.9, reviews: 185 }
    ],
    'sports-bras': [
      { id: 'w-sb1', name: "Iconic Support Bra", price: 3200, image1: '/images/women9.png', image2: '/images/women10.png', rating: 4.7, reviews: 94, badge: 'NEW' }
    ],
    'hoodies': [
      { id: 'w-h1', name: "Comfy Core Oversized Hoodie", price: 6500, image1: '/images/hodie1.png', image2: '/images/hodie2.png', rating: 4.9, reviews: 56 }
    ],
    // Gear sub-categories
    'lifting-belts': [
      { id: 'g-lb1', name: "Pro Leather Lifting Belt", price: 4500, image1: '/images/belt1.png', image2: '/images/belt2.png', rating: 5.0, reviews: 110, badge: 'HOT' },
      { id: 'g-lb2', name: "Weightlifting Pro Belt", price: 5500, image1: '/images/belt3.png', image2: '/images/belt4.png', rating: 4.9, reviews: 75 }
    ],
    'boxing': [
      { id: 'g-bx1', name: "Titan Box Gloves 12oz", price: 8500, image1: '/images/boxing1.png', image2: '/images/boxing2.png', rating: 4.9, reviews: 45, badge: 'PREMIUM' },
      { id: 'g-bx2', name: "Pro Series Hand Wraps", price: 1200, image1: '/images/boxing3.png', image2: '/images/boxing4.png', rating: 4.8, reviews: 120 }
    ],
    'grips-supports': [
      { id: 'g-gs1', name: "Alpha Wrist Supports", price: 1800, image1: '/images/grip1.png', image2: '/images/grip2.png', rating: 4.7, reviews: 68 }
    ],
    // Bags sub-categories
    'gym-bags': [
      { id: 'b-gb1', name: "Elite Athlete Duffle", price: 6800, image1: '/images/bag1.png', image2: '/images/bag2.png', rating: 4.9, reviews: 95, badge: 'BESTSELLER' }
    ],
    'backpacks': [
      { id: 'b-bp1', name: "Tactical Gym Pack 45L", price: 7500, image1: '/images/bag3.png', image2: '/images/bag4.png', rating: 5.0, reviews: 142, badge: 'NEW' }
    ],
    'duffels': [
      { id: 'b-df1', name: "Compact Mission Duffel", price: 4200, image1: '/images/bag5.png', image2: '/images/bag1.png', rating: 4.8, reviews: 36 }
    ],
    // Footwear sub-categories
    'runners': [
      { id: 'f-rn1', name: "Apex Running Shoes", price: 12500, image1: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff', image2: 'https://images.unsplash.com/photo-1595950653106-6eb8fb30d1aa', rating: 4.9, reviews: 88, badge: 'NEW' }
    ],
    'lifting-shoes': [
      { id: 'f-ls1', name: "Titan Lifting Platform", price: 14000, image1: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b', image2: 'https://images.unsplash.com/photo-1595950653106-6eb8fb30d1aa', rating: 4.8, reviews: 42 }
    ]
  };

  return productsMap[subSlug] || [];
};

const getBackgroundBySubCategory = (subSlug) => {
    const bgMap = {
        't-shirts': 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2000',
        'trousers': 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=2000',
        'crop-tops': 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2000',
        'leggings': 'https://images.unsplash.com/photo-1583454110551-21f2fa2ae611?q=80&w=2000',
        'lifting-belts': 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000',
    };
    return bgMap[subSlug] || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000';
}

export default function SubCategoryPage() {
  const { category, subCategory } = useParams();
  const subTitle = subCategory.replace('-', ' ').toUpperCase().replace('AND', '&');
  const collectionTitle = category.toUpperCase();
  
  const products = getProductsBySubCategory(subCategory);

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
       <CategoryHeader 
         title={subTitle}
         subtitle={`Explore our specialized ${subTitle.toLowerCase()} collection for ${collectionTitle.toLowerCase()}. Engineered for those who never stop.`}
         backgroundImage={getBackgroundBySubCategory(subCategory)} 
       />
       
       <div className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto">
         <div className="mb-12 flex justify-between items-center">
            <h2 className="font-heading text-3xl font-bold uppercase tracking-widest text-white border-l-4 border-[#e63946] pl-6">
                All Results ({products.length})
            </h2>
            <div className="flex gap-4">
                <Link to={`/${category}`} className="text-gray-400 hover:text-white uppercase font-bold text-xs tracking-widest transition-colors flex items-center gap-2">
                    Back to {collectionTitle}
                </Link>
            </div>
         </div>

         {products.length > 0 ? (
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
             {products.map(product => (
               <ProductCard key={product.id} product={product} />
             ))}
           </div>
         ) : (
           <div className="text-center py-40 border border-white/5 bg-white/5">
             <h3 className="font-heading text-4xl font-bold uppercase text-gray-500 mb-6">No products found for this category</h3>
             <Link to={`/${category}`} className="bg-[#e63946] text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
                Explore {collectionTitle}
             </Link>
           </div>
         )}
       </div>
       
       <PromoBanner />
    </main>
  );
}
