import React from 'react';
import ProductCard from '../components/ProductCard';
import PromoBanner from '../components/PromoBanner';
import CategoryHeader from '../components/CategoryHeader';

const newArrivals = [
  {
    id: 'n1',
    name: "Aero-Tech Performance Tee",
    price: 3800,
    image1: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop',
    rating: 5.0,
    reviews: 12,
    badge: 'NEW'
  },
  {
    id: 'n2',
    name: "Carbon-Flex Gym Joggers",
    price: 5200,
    image1: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    reviews: 24,
    badge: 'NEW'
  },
  {
    id: 'n3',
    name: "Zenith Core Seamless Bra",
    price: 3400,
    image1: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    reviews: 31,
    badge: 'NEW'
  },
  {
    id: 'n4',
    name: "Titan Elite Lifting Straps",
    price: 1800,
    image1: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    reviews: 8,
    badge: 'NEW'
  }
];

export default function NewArrivalsPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <CategoryHeader 
        title="NEW ARRIVALS" 
        subtitle="Be the first to own the latest innovations in sportswear. Fresh drops, limited editions, and cutting-edge performance gear."
        backgroundImage="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop"
      />


      <div className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <PromoBanner />
    </main>
  );
}
