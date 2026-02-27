import React from 'react';
import { Sprout, ShoppingCart, MessageSquare, Package, LogIn, LogOut, User, LayoutDashboard } from 'lucide-react';
import { ViewType } from '../types';
import { useAppContext } from '../context/AppContext';
import { auth } from '../lib/firebase';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';

interface NavbarProps {
  scrolled: boolean;
  currentView: ViewType;
  setView: (view: ViewType) => void;
  onGetStarted: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ scrolled, currentView, setView, onGetStarted }) => {
  const { cart, setIsCartOpen, user, logout, userProfile } = useAppContext();

  return (
    <>
      {/* Shadow Bar / Backdrop for Navbar */}
      <div className={`fixed top-0 w-full z-[49] h-40 pointer-events-none transition-opacity duration-700 ${scrolled ? 'opacity-0' : 'opacity-100'}`}>
        <div className="absolute inset-0 bg-gradient-to-b from-forest/60 via-forest/20 to-transparent"></div>
      </div>

      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-forest/95 backdrop-blur-md py-4 shadow-xl border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
          <div className="w-10 h-10 bg-amber rounded-full flex items-center justify-center">
            <Sprout className="text-forest w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold text-white tracking-tight">AgroNexus</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-white/80 font-medium text-sm uppercase tracking-widest">
          <button onClick={() => setView('home')} className={`hover:text-amber transition-colors ${currentView === 'home' ? 'text-amber' : ''}`}>Home</button>
          <button onClick={() => setView('marketplace')} className={`hover:text-amber transition-colors ${currentView === 'marketplace' ? 'text-amber' : ''}`}>Marketplace</button>
          
          {user && (
            <button onClick={() => setView('dashboard')} className={`hover:text-amber transition-colors flex items-center gap-2 ${currentView === 'dashboard' ? 'text-amber' : ''}`}>
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </button>
          )}

          <button onClick={() => setView('chat')} className={`hover:text-amber transition-colors flex items-center gap-2 ${currentView === 'chat' ? 'text-amber' : ''}`}>
            <MessageSquare className="w-4 h-4" />
            Chat
          </button>
          <button onClick={() => setView('orders')} className={`hover:text-amber transition-colors flex items-center gap-2 ${currentView === 'orders' ? 'text-amber' : ''}`}>
            <Package className="w-4 h-4" />
            Orders
          </button>
          <button onClick={() => setView('about')} className={`hover:text-amber transition-colors ${currentView === 'about' ? 'text-amber' : ''}`}>About</button>
          
          <div className="flex items-center gap-4 ml-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white hover:text-amber transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber text-forest text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg">
                  {cart.length}
                </span>
              )}
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setView('profile')}
                  className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/10 hover:bg-white/20 transition-all group"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || ''} className="w-6 h-6 rounded-full" />
                  ) : (
                    <div className="w-6 h-6 bg-amber text-forest rounded-full flex items-center justify-center text-[10px] font-bold group-hover:scale-110 transition-transform">
                      {userProfile?.name?.[0] || user.email?.[0].toUpperCase() || 'U'}
                    </div>
                  )}
                  <span className="text-[10px] font-bold text-white truncate max-w-[80px] group-hover:text-amber transition-colors">{userProfile?.name || user.displayName || user.email}</span>
                </button>
                <button 
                  onClick={logout}
                  className="p-2 text-white hover:text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setView('login')}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full font-bold text-xs transition-all border border-white/20"
              >
                <LogIn className="w-4 h-4" />
                Login
              </button>
            )}

            <button 
              onClick={onGetStarted}
              className="bg-amber text-forest px-6 py-2 rounded-full font-bold hover:bg-white transition-all transform hover:scale-105 active:scale-95"
            >
              Join Now
            </button>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
};
