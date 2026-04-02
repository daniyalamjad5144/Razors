import ProductCard from './ProductCard';

const dummyProducts = [
  {
    id: '1',
    name: 'Pro Lifting Belt Leather',
    price: 4500,
    image1: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    reviews: 124,
    badge: 'NEW'
  },
  {
    id: '2',
    name: 'Compression Tights Matrix',
    price: 3200,
    image1: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop',
    rating: 4.5,
    reviews: 89
  },
  {
    id: '3',
    name: 'Battle Rope 30ft Titan',
    price: 8500,
    image1: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop',
    rating: 5.0,
    reviews: 42,
    badge: 'SALE'
  },
  {
    id: '4',
    name: 'Oversized Pump Cover Hoodie',
    price: 5500,
    image1: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop',
    image2: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    reviews: 215
  }
];

export default function ProductGrid({ title }) {
  return (
    <section className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto">
      <div className="flex justify-between items-end mb-10 border-b border-white/10 pb-4">
        <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-wider text-white">
          {title}
        </h2>
        <a href="#" className="hidden sm:block text-[#e63946] uppercase font-bold text-sm tracking-widest hover:text-white transition-colors">
          View All
        </a>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dummyProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      <div className="mt-10 text-center sm:hidden">
        <button className="bg-transparent border border-[#e63946] text-[#e63946] px-8 py-3 font-bold uppercase w-full">
          View All
        </button>
      </div>
    </section>
  );
}
