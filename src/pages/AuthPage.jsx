import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiLock, FiUser, FiArrowRight, FiGithub, FiTwitter, FiAlertCircle } from 'react-icons/fi';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';

export default function AuthPage() {
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(location.pathname === '/login');
  
  // Sync state with URL
  useEffect(() => {
    setIsLogin(location.pathname === '/login');
  }, [location.pathname]);

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();


  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
        if (isLogin) {
            await login(formData.email, formData.password);
        } else {
            if (!formData.name) throw new Error('Please enter your full name');
            await signup(formData);
        }
        navigate('/');
    } catch (err) {
        setError(err.message);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 py-20 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#e63946]/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#e63946]/5 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-[#111] border border-white/10 p-8 md:p-10 shadow-2xl rounded-sm">
          <div className="text-center mb-8">
            <Link to="/" className="flex items-center justify-center gap-3 mb-6 group">
               <div className="relative w-12 h-12 bg-[#e63946] flex items-center justify-center -skew-x-12 rounded-sm shadow-xl">
                  <span className="text-white font-heading text-3xl font-black italic">R</span>
                  <div className="absolute top-0 right-0 w-3 h-3 bg-[#111] -skew-x-12 translate-x-1 -translate-y-1"></div>
               </div>
               <span className="font-heading text-4xl font-black tracking-tighter italic text-white group-hover:text-[#e63946] transition-colors">AZORS</span>
            </Link>


            <h2 className="text-2xl font-bold text-white uppercase tracking-widest leading-tight">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                className="bg-[#e63946]/20 border border-[#e63946]/40 p-3 flex gap-3 text-[#e63946] text-xs font-bold uppercase tracking-tight mb-6"
              >
                <FiAlertCircle className="shrink-0 text-base" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full bg-black/50 border border-white/10 py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-[#e63946] transition-colors rounded-sm"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className="w-full bg-black/50 border border-white/10 py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-[#e63946] transition-colors rounded-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
                {isLogin && <button type="button" className="text-[9px] font-bold text-[#e63946] uppercase tracking-widest hover:text-white">Forgot?</button>}
              </div>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="password" 
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full bg-black/50 border border-white/10 py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-[#e63946] transition-colors rounded-sm"
                />
              </div>
            </div>

            <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#e63946] text-white py-4 font-bold uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all group rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex items-center justify-center py-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                <span className="relative bg-[#111] px-4 text-[10px] font-bold text-gray-600 uppercase tracking-widest">Or continue with</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
                <button type="button" className="flex items-center justify-center gap-3 py-3 border border-white/10 hover:border-white/30 transition-colors rounded-sm">
                    <FiGithub className="text-white" />
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">Github</span>
                </button>
                <button type="button" className="flex items-center justify-center gap-3 py-3 border border-white/10 hover:border-white/30 transition-colors rounded-sm">
                    <FiTwitter className="text-white" />
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">Twitter</span>
                </button>
            </div>
          </div>

          <p className="text-center text-gray-500 text-[10px] font-medium uppercase tracking-widest mt-10">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <Link 
                to={isLogin ? '/signup' : '/login'}
                className="text-[#e63946] font-bold ml-2 hover:underline"
            >
                {isLogin ? 'Create One' : 'Log In'}
            </Link>
          </p>

        </div>
      </motion.div>
    </main>
  );
}

