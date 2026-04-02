import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiUser, FiShoppingCart, FiMenu, FiX, FiChevronDown, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const navLinks = [
  { name: 'Men', path: '/men', sub: ['T-Shirts', 'Trousers', 'Compression', 'Shorts'] },
  { name: 'Women', path: '/women', sub: ['Crop Tops', 'Leggings', 'Sports Bras', 'Hoodies'] },
  { name: 'Gear', path: '/gear', sub: ['Lifting Belts', 'Boxing', 'Grips & Supports'] },
  { name: 'Bags', path: '/bags', sub: ['Gym Bags', 'Backpacks', 'Duffels'] },
  { name: 'Footwear', path: '/footwear', sub: ['Runners', 'Lifting Shoes'] },
  { name: 'New Arrivals', path: '/new-arrivals', sub: [] }
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const { user, logout } = useAuth();
  const { cartItems } = useCart();

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);


  return (
    <header className="sticky top-0 z-50 w-full bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10">
      {/* Announcement Bar */}
      <div className="bg-accent text-white text-xs font-bold text-center py-2 uppercase tracking-wide bg-[#e63946]">
        Free Shipping on Orders Above Rs. 5000
      </div>

      <div className="px-4 md:px-8 h-20 flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo Section */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button className="md:hidden text-white text-xl sm:text-2xl p-1" onClick={toggleMobileMenu}>
            <FiMenu />
          </button>
          <Link to="/" className="flex items-center gap-1.5 sm:gap-2 group">
            <div className="relative w-7 h-7 sm:w-10 sm:h-10 bg-[#e63946] flex items-center justify-center -skew-x-12 rounded-sm shadow-lg group-hover:scale-105 transition-transform duration-300">
               <span className="text-white font-heading text-base sm:text-2xl font-black italic">R</span>
            </div>
            <span className="font-heading text-lg sm:text-2xl lg:text-3xl font-black tracking-tighter italic text-white group-hover:text-[#e63946] transition-colors leading-none">AZORS</span>
          </Link>
        </div>


        {/* Navigation Section - Centered */}
        <nav className="hidden md:flex gap-6 lg:gap-8 h-full items-center">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="h-full flex items-center relative group"
              onMouseEnter={() => setActiveMenu(link.name)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <Link to={link.path} className="uppercase font-bold text-[10px] lg:text-xs tracking-widest text-white hover:text-[#e63946] transition-colors flex items-center gap-1">
                {link.name}
                {link.sub.length > 0 && <FiChevronDown className="text-xs" />}
              </Link>
              
              {link.sub.length > 0 && (
                <AnimatePresence>
                  {activeMenu === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-[#111] border border-white/10 p-6 rounded-b-lg shadow-2xl z-[100]"
                    >

                      <ul className="flex flex-col gap-4">
                        {link.sub.map((subItem) => (
                          <li key={subItem}>
                            <Link 
                              to={`${link.path}/${subItem.toLowerCase().replace(' & ', '-').replace(' ', '-')}`} 
                              className="text-gray-300 hover:text-[#e63946] uppercase text-[10px] font-semibold transition-colors block"
                            >
                              {subItem}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        {/* Icons & Account Section */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 text-white min-w-fit">
          <div className="relative group h-full flex items-center p-2">
            <button className="hover:text-[#e63946] transition-colors flex items-center gap-1 sm:gap-2">
              <FiUser className="text-xl sm:text-2xl lg:text-xl" />
              <span className="hidden lg:block text-[9px] font-bold uppercase tracking-[0.2em] max-w-[80px] truncate">
                {user ? user.name.split(' ')[0] : 'Account'}
              </span>
            </button>
            
            {/* Account Dropdown */}
            <div className="absolute top-[80%] right-0 w-72 bg-[#111] border border-white/10 p-6 rounded-sm shadow-2xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto z-[60] hidden md:block">
               <div className="mb-6">
                  <h5 className="font-heading text-lg font-bold text-white mb-1 uppercase tracking-wider italic truncate">
                    {user ? `Hi, ${user.name.split(' ')[0]}!` : 'Welcome back'}
                  </h5>
                  <p className="text-gray-400 text-[10px] leading-relaxed uppercase tracking-tight">
                    {user ? 'Manage your account and view your gear.' : 'Login to your account for a personalized experience.'}
                  </p>
               </div>
               
               <div className="flex flex-col gap-3">
                  {!user ? (
                    <>
                      <Link to="/login" className="bg-[#e63946] text-white text-center py-3 font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-black transition-colors duration-300">
                        Sign In
                      </Link>
                      <Link to="/signup" className="bg-transparent border border-white/20 text-white text-center py-3 font-bold uppercase tracking-widest text-[10px] hover:border-[#e63946] hover:text-[#e63946] transition-colors duration-300">
                        Create Account
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/profile" className="bg-white/5 border border-white/10 text-white text-center py-3 font-bold uppercase tracking-widest text-[10px] hover:border-white/30 transition-colors">
                        View Profile
                      </Link>
                      <button 
                        onClick={logout}
                        className="bg-[#e63946]/10 border border-[#e63946]/20 text-[#e63946] text-center py-3 font-bold uppercase tracking-widest text-[10px] hover:bg-[#e63946] hover:text-white transition-all flex items-center justify-center gap-2"
                      >
                        <FiLogOut /> Log Out
                      </button>
                    </>
                  )}
               </div>
               <div className="mt-6 pt-6 border-t border-white/5 flex flex-col gap-3">
                  <Link to="/profile" className="text-gray-500 hover:text-white text-[9px] uppercase font-bold tracking-widest transition-colors">My Cart & Orders</Link>
                  <Link to="/support" className="text-gray-500 hover:text-white text-[9px] uppercase font-bold tracking-widest transition-colors">Customer Support</Link>
               </div>
            </div>
          </div>

          <Link to="/profile" className="relative group p-2 hover:bg-white/5 transition-colors">
            <FiShoppingCart className="text-xl sm:text-2xl lg:text-xl" />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#e63946] text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {cartItems.length}
              </span>
            )}
          </Link>
        </div>




      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-[110] md:hidden"
              onClick={toggleMobileMenu}
            />
            <motion.div
              initial={{ x: '-100%' }} 
              animate={{ x: 0 }} 
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300, mass: 0.8 }}
              className="fixed inset-y-0 left-0 w-full h-full bg-[#0a0a0a] z-[120] p-10 overflow-y-auto flex flex-col"
            >
              <div className="flex justify-between items-center mb-16 px-4">
                <Link to="/" className="flex items-center gap-2" onClick={toggleMobileMenu}>
                  <div className="w-10 h-10 bg-[#e63946] flex items-center justify-center -skew-x-12 rounded-sm shadow-xl">
                    <span className="text-white font-heading text-2xl font-black italic">R</span>
                  </div>
                  <span className="font-heading text-3xl font-black tracking-tighter italic text-white underline decoration-[#e63946]/40 underline-offset-8">AZORS</span>
                </Link>
                <button onClick={toggleMobileMenu} className="text-white text-4xl hover:text-[#e63946] transition-transform hover:rotate-90 duration-300">
                  <FiX />
                </button>
              </div>

              <div className="flex flex-col gap-4 px-4">
                {navLinks.map((link) => (
                  <div key={link.name} className="border-b border-white/5 last:border-0 overflow-hidden">
                    <div className="flex items-center justify-between py-6">
                        <Link 
                            to={link.path} 
                            className="uppercase font-heading text-4xl font-black italic tracking-tighter text-white hover:text-[#e63946] transition-colors flex-1" 
                            onClick={toggleMobileMenu}
                        >
                            {link.name}
                        </Link>
                        {link.sub.length > 0 && (
                            <button 
                                onClick={() => setActiveMenu(activeMenu === link.name ? null : link.name)}
                                className={`p-6 text-white hover:text-[#e63946] transition-transform duration-300 ${activeMenu === link.name ? 'rotate-180' : ''}`}
                            >
                                <FiChevronDown className="text-2xl" />
                            </button>
                        )}
                    </div>
                    
                    <AnimatePresence>
                        {activeMenu === link.name && link.sub.length > 0 && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="ml-6 flex flex-col gap-6 pb-8"
                            >
                                {link.sub.map(subItem => (
                                    <Link 
                                        key={subItem}
                                        to={`${link.path}/${subItem.toLowerCase().replace(' & ', '-').replace(' ', '-')}`} 
                                        className="text-gray-400 font-bold text-sm uppercase tracking-widest hover:text-[#e63946] transition-colors" 
                                        onClick={toggleMobileMenu}
                                    >
                                        {subItem}
                                    </Link>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-20 flex flex-col gap-6 px-4 mb-10">
                {user ? (
                   <>
                      <Link to="/profile" className="flex items-center justify-between bg-white/5 border border-white/10 p-6 text-white font-bold uppercase text-xs tracking-widest" onClick={toggleMobileMenu}>
                        <div className="flex items-center gap-4">
                            <FiUser className="text-[#e63946] text-xl" /> My Profile
                        </div>
                        <FiChevronDown className="-rotate-90 opacity-40" />
                      </Link>
                      <button 
                        onClick={() => { logout(); toggleMobileMenu(); }}
                        className="bg-[#e63946] text-white p-6 font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all"
                      >
                         <FiLogOut className="text-xl" /> Sign Out from Razors
                      </button>
                   </>
                ) : (
                  <>
                    <Link to="/login" className="bg-white text-black text-center py-6 font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition-colors" onClick={toggleMobileMenu}>Sign In</Link>
                    <Link to="/signup" className="border-2 border-[#e63946] text-[#e63946] text-center py-6 font-bold uppercase tracking-widest text-xs hover:bg-[#e63946] hover:text-white transition-all" onClick={toggleMobileMenu}>Join The Elite</Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>



    </header>
  );
}
