import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter, FiYoutube } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="flex flex-col">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
               <div className="relative w-10 h-10 bg-[#e63946] flex items-center justify-center -skew-x-12 rounded-sm shadow-xl">
                  <span className="text-white font-heading text-2xl font-black italic">R</span>
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#111] -skew-x-12 translate-x-1 -translate-y-1"></div>
               </div>
               <span className="font-heading text-3xl font-black tracking-tighter italic text-white group-hover:text-[#e63946] transition-colors">AZORS</span>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Pushing the boundaries of elite performance since 2024. RAZORS is built for those who strive for perfection.
            </p>
            <div className="flex gap-4 text-white/70">
              <a href="#" className="hover:text-[#e63946] transition-colors"><FiInstagram className="text-xl" /></a>
              <a href="#" className="hover:text-[#e63946] transition-colors"><FiFacebook className="text-xl" /></a>
              <a href="#" className="hover:text-[#e63946] transition-colors"><FiYoutube className="text-xl" /></a>
              <a href="#" className="hover:text-[#e63946] transition-colors"><FiTwitter className="text-xl" /></a>
            </div>
          </div>

          <div className="flex flex-col">
            <h4 className="font-heading text-xl uppercase tracking-widest text-white mb-6">Shop</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-[#e63946] transition-colors block">Men's Apparel</Link></li>
              <li><Link to="#" className="hover:text-[#e63946] transition-colors block">Women's Apparel</Link></li>
              <li><Link to="#" className="hover:text-[#e63946] transition-colors block">Lifting Gear</Link></li>
              <li><Link to="#" className="hover:text-[#e63946] transition-colors block">Accessories</Link></li>
              <li><Link to="#" className="hover:text-[#e63946] transition-colors block">New Arrivals</Link></li>
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="font-heading text-xl uppercase tracking-widest text-white mb-6">Support</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-[#e63946] transition-colors block">Track Order</Link></li>
              <li><Link to="#" className="hover:text-[#e63946] transition-colors block">Returns & Exchanges</Link></li>
              <li><Link to="#" className="hover:text-[#e63946] transition-colors block">Sizing Guide</Link></li>
              <li><Link to="#" className="hover:text-[#e63946] transition-colors block">Contact Us</Link></li>
              <li><Link to="#" className="hover:text-[#e63946] transition-colors block">FAQs</Link></li>
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="font-heading text-xl uppercase tracking-widest text-white mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <button className="bg-[#e63946] text-white font-bold uppercase tracking-widest px-6 py-3 hover:bg-white hover:text-black transition-all duration-300 w-fit">
              Subscribe
            </button>
          </div>


        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Hustlers Only. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
