import React from 'react';
import ProductCard from '../components/ProductCard';
import PromoBanner from '../components/PromoBanner';
import CategoryHeader from '../components/CategoryHeader';

const footwearProducts = [
  {
    id: 'f1',
    name: "Apex Trainers Drop 1",
    price: 12500,
    image1: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1595950653106-6eb8fb30d1aa?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    reviews: 420,
    badge: 'HOT'
  },
  {
    id: 'f2',
    name: "Powerlift Pro Shoes",
    price: 14000,
    image1: 'https://images.unsplash.com/photo-1595950653106-6eb8fb30d1aa?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    reviews: 215,
    badge: 'PREMIUM'
  },
  {
    id: 'f3',
    name: "Ultra-Light Runners v2",
    price: 9500,
    image1: 'https://images.unsplash.com/photo-1595950653106-6eb8fb30d1aa?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop',
    rating: 4.5,
    reviews: 95,
    badge: 'SALE'
  }
];

export default function FootwearPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <CategoryHeader 
        title="FOOTWEAR" 
        subtitle="Performance from the ground up. Engineered for stability, speed, and explosive power in every step."
        backgroundImage="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2000&auto=format&fit=crop"
      />


      <div className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {footwearProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <PromoBanner />
    </main>
  );
}
