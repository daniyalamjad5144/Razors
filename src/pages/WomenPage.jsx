import React from 'react';
import ProductCard from '../components/ProductCard';
import PromoBanner from '../components/PromoBanner';
import CategoryHeader from '../components/CategoryHeader';

const womenProducts = [
  {
    id: 'w1',
    name: "Flex High-Waist Leggings",
    price: 4800,
    image1: '/images/women1.png',
    image2: '/images/women2.png',
    rating: 4.9,
    reviews: 342,
    badge: 'BESTSELLER'
  },
  {
    id: 'w2',
    name: "Aura Breathable Sports Bra",
    price: 3200,
    image1: '/images/women3.png',
    image2: '/images/women4.png',
    rating: 4.8,
    reviews: 185,
    badge: 'SALE'
  },
  {
    id: 'w3',
    name: "Zen Flow Yoga Set",
    price: 8500,
    image1: '/images/women5.png',
    image2: '/images/women6.png',
    rating: 5.0,
    reviews: 94,
    badge: 'PREMIUM'
  },
  {
    id: 'w4',
    name: "Vitality Training Tank",
    price: 2500,
    image1: '/images/women7.png',
    image2: '/images/women8.png',
    rating: 4.7,
    reviews: 120
  },
  {
    id: 'w5',
    name: "Stealth Run Jacket",
    price: 6400,
    image1: '/images/women9.png',
    image2: '/images/women10.png',
    rating: 4.9,
    reviews: 56,
    badge: 'NEW'
  },
  {
    id: 'w6',
    name: "Sculpt Seamless Bike Shorts",
    price: 2900,
    image1: '/images/women11.png',
    image2: '/images/women12.png',
    rating: 4.6,
    reviews: 88
  }
];


export default function WomenPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <CategoryHeader 
        title="WOMEN'S COLLECTION" 
        subtitle="Uncompromising style meets relentless performance. Our women's collection is crafted for comfort, durability, and a flawless fit."
        backgroundImage="https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2000&auto=format&fit=crop"
      />


      <div className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {womenProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <PromoBanner />
    </main>
  );
}
