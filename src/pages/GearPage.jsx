import React from 'react';
import ProductCard from '../components/ProductCard';
import PromoBanner from '../components/PromoBanner';
import CategoryHeader from '../components/CategoryHeader';

const gearProducts = [
  {
    id: 'g1',
    name: "Pro Leather Lifting Belt",
    price: 4500,
    image1: '/images/belt1.png',
    image2: '/images/belt2.png',
    rating: 5.0,
    reviews: 124,
    badge: 'NEW'
  },
  {
    id: 'g2',
    name: "Cotton Padded Wrist Wraps",
    price: 1500,
    image1: '/images/grip1.png',
    image2: '/images/grip2.png',
    rating: 4.8,
    reviews: 89,
    badge: 'BESTSELLER'
  },
  {
    id: 'g3',
    name: "Rubber Coated Hex Dumbbells",
    price: 12500,
    image1: '/images/athlete4.png',
    image2: '/images/athlete5.png',
    rating: 4.9,
    reviews: 42
  },
  {
    id: 'g4',
    name: "Speed Jump Rope Aluminum",
    price: 2200,
    image1: '/images/accessories2.webp',
    image2: '/images/grip3.png',
    rating: 4.7,
    reviews: 215
  },
  {
    id: 'g5',
    name: "Heavy Duty Resistance Bands",
    price: 3500,
    image1: '/images/grip4.png',
    image2: '/images/grip5.png',
    rating: 4.9,
    reviews: 180,
    badge: 'SALE'
  },
  {
    id: 'g6',
    name: "Tactical Gym Backpack 45L",
    price: 6800,
    image1: '/images/bag1.png',
    image2: '/images/bag2.png',
    rating: 4.6,
    reviews: 95
  }
];


export default function GearPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <CategoryHeader 
        title="ELITE PERFORMANCE GEAR" 
        subtitle="Serious training requires serious equipment. Our gear is tested by athletes to endure the most intense workouts."
        backgroundImage="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000&auto=format&fit=crop"
      />


      <div className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {gearProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <PromoBanner />
    </main>
  );
}
