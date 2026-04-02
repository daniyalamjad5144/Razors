import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiGrid, FiShoppingCart, FiUser } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function MobileBottomNav() {
  const location = useLocation();
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { icon: FiHome, label: 'Home', path: '/' },
    { icon: FiGrid, label: 'Shop', path: '/men' },
    { icon: FiShoppingCart, label: 'Cart', path: '/profile', badge: cartCount },
    { icon: FiUser, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 w-[90%] bg-black/80 backdrop-blur-xl border border-white/10 h-16 rounded-2xl z-[100] px-6 shadow-2xl flex items-center justify-between">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link 
            key={item.label}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-all relative ${
                isActive ? 'text-[#e63946] scale-110' : 'text-gray-500 hover:text-white'
            }`}
          >
            <item.icon className="text-xl" />
            <span className="text-[9px] font-bold uppercase tracking-widest">{item.label}</span>
            
            {item.badge > 0 && (
              <span className="absolute -top-1 -right-2 bg-[#e63946] text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-black animate-pulse shadow-lg">
                {item.badge}
              </span>
            )}
            
            {isActive && (
                <div className="absolute -bottom-2 w-1 h-1 bg-[#e63946] rounded-full" />
            )}
          </Link>
        );
      })}
    </div>
  );
}
