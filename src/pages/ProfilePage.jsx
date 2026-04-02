import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiPackage, FiShoppingCart, FiSettings, FiTrash2, FiPlus, FiMinus, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Navigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { cartItems, removeFromCart, updateQuantity, checkout, orders } = useCart();
  const [activeTab, setActiveTab] = useState('cart');
  const [orderComplete, setOrderComplete] = useState(false);

  if (!user) return <Navigate to="/login" />;

  const handleCheckout = () => {
    const order = checkout();
    if (order) {
        setOrderComplete(true);
        setTimeout(() => setOrderComplete(false), 5000);
        setActiveTab('orders');
    }
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const tabs = [
    { id: 'cart', label: 'My Cart', icon: FiShoppingCart },
    { id: 'orders', label: 'Order History', icon: FiPackage },
    { id: 'settings', label: 'Account', icon: FiUser },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-10 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-white uppercase tracking-tighter italic">
              MY<span className="text-[#e63946]">PROFILE</span>
            </h1>
            <p className="text-gray-500 text-xs uppercase tracking-widest mt-2">Welcome back, {user.name}</p>
          </div>
          <button 
            onClick={logout}
            className="text-gray-500 hover:text-[#e63946] text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2 border border-white/10 px-4 py-2"
          >
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1 flex flex-col gap-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-4 px-6 py-4 text-xs font-bold uppercase tracking-widest transition-all ${
                  activeTab === tab.id 
                    ? 'bg-[#e63946] text-white' 
                    : 'bg-[#111] text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon className="text-lg" />
                {tab.label}
                {tab.id === 'cart' && cartItems.length > 0 && (
                    <span className="ml-auto bg-white text-black w-5 h-5 rounded-full flex items-center justify-center text-[10px]">
                        {cartItems.length}
                    </span>
                )}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3 bg-[#111] border border-white/10 p-6 md:p-10 min-h-[500px]">
             <AnimatePresence mode="wait">
                {activeTab === 'cart' && (
                    <motion.div 
                        initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                        key="cart"
                        className="space-y-8"
                    >
                        <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Current Selection</h3>
                        
                        {cartItems.length > 0 ? (
                            <>
                                <div className="space-y-6">
                                    {cartItems.map(item => (
                                        <div key={item.id} className="flex flex-col sm:flex-row gap-6 items-start sm:items-center border-b border-white/5 pb-6">
                                            <div className="w-full sm:w-20 h-48 sm:h-24 bg-black overflow-hidden bg-white/5 flex items-center justify-center">
                                                <img src={item.image || item.image1} alt={item.name} className="w-full h-full object-cover" />
                                            </div>

                                            <div className="flex-1 w-full">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="text-white font-bold uppercase text-sm tracking-wide">{item.name}</h4>
                                                        <p className="text-gray-500 text-[10px] mt-1 tracking-widest uppercase font-bold text-[#e63946] opacity-80">PKR {item.price}</p>
                                                    </div>
                                                    <div className="text-right sm:block hidden">
                                                        <p className="text-white font-bold text-sm">PKR {item.price * item.quantity}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-between sm:justify-start gap-4 mt-6 sm:mt-4">
                                                    <div className="flex items-center border border-white/10 rounded-sm">
                                                        <button onClick={() => updateQuantity(item.id, -1)} className="p-3 sm:p-2 hover:text-[#e63946] transition-colors"><FiMinus className="text-xs" /></button>
                                                        <span className="w-10 sm:w-8 text-center text-xs font-bold">{item.quantity}</span>
                                                        <button onClick={() => updateQuantity(item.id, 1)} className="p-3 sm:p-2 hover:text-[#e63946] transition-colors"><FiPlus className="text-xs" /></button>
                                                    </div>
                                                    <button onClick={() => removeFromCart(item.id)} className="p-3 text-gray-500 hover:text-red-500 transition-colors border border-white/10 sm:border-none">
                                                        <FiTrash2 />
                                                    </button>
                                                    <p className="text-white font-bold text-sm sm:hidden ml-auto">PKR {item.price * item.quantity}</p>
                                                </div>
                                            </div>
                                        </div>

                                    ))}
                                </div>

                                <div className="bg-black/40 p-8 mt-10">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-gray-400 text-xs uppercase font-bold tracking-widest">Total Amount</span>
                                        <span className="text-white text-2xl font-bold italic tracking-tighter">PKR {cartTotal}</span>
                                    </div>
                                    <button 
                                        onClick={handleCheckout}
                                        className="w-full bg-[#e63946] text-white py-4 font-bold uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all group"
                                    >
                                        Proceed to Checkout
                                        <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="text-center py-20">
                                <FiShoppingCart className="text-5xl text-white/10 mx-auto mb-6" />
                                <p className="text-gray-500 uppercase text-xs font-bold tracking-[0.2em]">Your cart is empty.</p>
                            </div>
                        )}
                    </motion.div>
                )}

                {activeTab === 'orders' && (
                    <motion.div 
                        initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                        key="orders"
                        className="space-y-8"
                    >
                         <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Buying History</h3>
                         
                         {orders.length > 0 ? (
                             <div className="space-y-6">
                                 {orders.map(order => (
                                     <div key={order.id} className="bg-black/30 border border-white/5 p-6 rounded-sm">
                                         <div className="flex justify-between items-center mb-6">
                                             <div>
                                                 <p className="text-[#e63946] font-bold text-[10px] uppercase tracking-[0.2em] mb-1">{order.id}</p>
                                                 <p className="text-gray-500 text-[10px] uppercase font-medium">{order.date}</p>
                                             </div>
                                             <div className="bg-green-500/10 text-green-500 text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-full flex items-center gap-2">
                                                 <FiCheckCircle /> {order.status}
                                             </div>
                                         </div>
                                         <div className="flex -space-x-4 mb-4 overflow-hidden">
                                            {order.items.map((item, idx) => (
                                                <div key={idx} className="w-12 h-12 bg-[#222] border-2 border-black rounded-full overflow-hidden">
                                                    <img src={item.image} alt="" className="w-full h-full object-cover opacity-60" title={item.name} />
                                                </div>
                                            ))}
                                         </div>
                                         <div className="flex justify-between items-center pt-4 border-t border-white/5">
                                            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Amount Paid</p>
                                            <p className="text-white font-bold tracking-tight">PKR {order.total}</p>
                                         </div>
                                     </div>
                                 ))}
                             </div>
                         ) : (
                             <div className="text-center py-20">
                                 <FiPackage className="text-5xl text-white/10 mx-auto mb-6" />
                                 <p className="text-gray-500 uppercase text-xs font-bold tracking-[0.2em]">No past orders found.</p>
                             </div>
                         )}
                    </motion.div>
                )}

                {activeTab === 'settings' && (
                    <motion.div 
                        initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                        key="settings"
                        className="space-y-10"
                    >
                         <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Personal Details</h3>
                         
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Full Name</label>
                                <p className="text-white font-bold text-sm bg-black/40 p-4 border border-white/10">{user.name}</p>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Email Address</label>
                                <p className="text-white font-bold text-sm bg-black/40 p-4 border border-white/10">{user.email}</p>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Member Since</label>
                                <p className="text-white font-bold text-sm bg-black/40 p-4 border border-white/10">{user.createdAt || 'New Joiner'}</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Tier Status</label>
                                <p className="text-[#e63946] font-bold text-sm bg-black/40 p-4 border border-white/10 uppercase tracking-widest">Elite Member</p>
                            </div>
                         </div>

                         <div className="p-8 bg-red-500/5 border border-red-500/10 rounded-sm">
                            <h4 className="text-sm font-bold text-white uppercase mb-2">Security</h4>
                            <p className="text-gray-500 text-[10px] mb-4 uppercase tracking-widest">Your account is secured with 256-bit encryption.</p>
                            <button className="text-[10px] font-bold text-[#e63946] uppercase underline tracking-[0.2em]">Reset Password</button>
                         </div>
                    </motion.div>
                )}
             </AnimatePresence>
          </div>
        </div>
      </div>

      {orderComplete && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-10 right-10 bg-green-500 text-white px-8 py-5 flex items-center gap-4 shadow-2xl z-[100]"
          >
              <FiCheckCircle className="text-2xl" />
              <div>
                  <p className="font-bold uppercase tracking-widest text-xs">Order Completed</p>
                  <p className="text-[10px] opacity-80 uppercase font-medium">Thank you for your purchase!</p>
              </div>
          </motion.div>
      )}
    </main>
  );
}
