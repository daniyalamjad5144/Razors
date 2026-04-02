import React from 'react';
import ProductCard from '../components/ProductCard';
import PromoBanner from '../components/PromoBanner';
import CategoryHeader from '../components/CategoryHeader';

const bagsProducts = [
  {
    id: 'b1',
    name: "Tactical Gym Backpack 45L",
    price: 6500,
    image1: '/images/bag1.png',
    image2: '/images/bag2.png',
    rating: 4.9,
    reviews: 312,
    badge: 'NEW'
  },
  {
    id: 'b2',
    name: "Elite Performance Duffle",
    price: 5200,
    image1: '/images/bag3.png',
    image2: '/images/bag4.png',
    rating: 4.6,
    reviews: 145
  },
  {
    id: 'b3',
    name: "Hustlers Tech Drawstring",
    price: 4800,
    image1: '/images/bag5.png',
    image2: '/images/bag1.png',
    rating: 4.7,
    reviews: 89,
    badge: 'SALE'
  }
];


export default function BagsPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <CategoryHeader 
        title="BAGS & BACKPACKS" 
        subtitle="Engineered for the modern athlete. Durable, spacious, and built to carry your ambition wherever you go."
        backgroundImage="https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=2000" 

      />


      <div className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {bagsProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <PromoBanner />
    </main>
  );
}
