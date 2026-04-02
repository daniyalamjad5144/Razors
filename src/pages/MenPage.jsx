import React from 'react';
import ProductCard from '../components/ProductCard';
import PromoBanner from '../components/PromoBanner';
import CategoryHeader from '../components/CategoryHeader';

const menProducts = [
  {
    id: 'm1',
    name: "Elite Performance Training Tee",
    price: 3500,
    image1: '/images/shirt1.png',
    image2: '/images/shirt2.png',
    rating: 4.8,
    reviews: 215,
    badge: 'HOT'
  },
  {
    id: 'm2',
    name: "Hustlers Compression Pro Shirt",
    price: 4200,
    image1: '/images/compression1.png',
    image2: '/images/compression2.png',
    rating: 4.9,
    reviews: 142,
    badge: 'NEW'
  },
  {
    id: 'm3',
    name: "Vanguard Dry-Fit Track Pants",
    price: 5500,
    image1: '/images/trouser1.png',
    image2: '/images/trouser2.png',
    rating: 4.7,
    reviews: 89,
    badge: 'SALE'
  },
  {
    id: 'm4',
    name: "Iron Soul Oversized Stringer",
    price: 2800,
    image1: '/images/shirt3.png',
    image2: '/images/athlete1.png',
    rating: 5.0,
    reviews: 320,
    badge: 'SALE'
  },
  {
    id: 'm5',
    name: "Alpha Stealth Heavy Hoodie",
    price: 7500,
    image1: '/images/hodie1.png',
    image2: '/images/athlete2.png',
    rating: 4.9,
    reviews: 180,
    badge: 'HOT'
  },
  {
    id: 'm6',
    name: "Precision Fit Training Shorts",
    price: 3200,
    image1: '/images/shorts1.png',
    image2: '/images/athlete3.png',
    rating: 4.6,
    reviews: 95
  }
];


export default function MenPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <CategoryHeader 
        title="MEN'S COLLECTION" 
        subtitle="Unleash your full potential with gear engineered for ultimate performance. From elite training wear to lifestyle essentials, stay ahead of the game."
        backgroundImage="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
      />




      <div className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {menProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <PromoBanner />
    </main>
  );
}
