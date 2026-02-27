/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PortalModal } from './components/PortalModal';
import { Home } from './pages/Home';
import { Marketplace } from './pages/Marketplace';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { GetStarted } from './pages/GetStarted';
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';
import { ResetPassword } from './pages/ResetPassword';
import { OrdersView } from './pages/OrdersView';
import { ChatView } from './pages/ChatView';
import { CheckoutView } from './pages/CheckoutView';
import { CartModal } from './components/CartModal';
import { PortalType } from './types';
import { PORTALS } from './constants';
import { useAppContext } from './context/AppContext';

export default function App() {
  const { currentView, setCurrentView, isCartOpen, setIsCartOpen } = useAppContext();
  const [activePortal, setActivePortal] = useState<PortalType>(null);
  const [isRegister, setIsRegister] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handlePortalSelect = (id: PortalType) => {
    setActivePortal(id);
  };

  const activePortalConfig = PORTALS.find(p => p.id === activePortal) || null;

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onGetStarted={() => setCurrentView('get-started')} />;
      case 'marketplace':
        return <Marketplace />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'get-started':
        return <GetStarted onPortalSelect={handlePortalSelect} />;
      case 'orders':
        return <OrdersView />;
      case 'chat':
        return <ChatView />;
      case 'checkout':
        return <CheckoutView />;
      case 'dashboard':
        return <Dashboard />;
      case 'profile':
        return <Profile />;
      case 'login':
        return <Login />;
      case 'reset-password':
        return <ResetPassword />;
      default:
        return <Home onGetStarted={() => setCurrentView('get-started')} />;
    }
  };

  return (
    <div className="min-h-screen selection:bg-amber selection:text-white">
      <Navbar 
        scrolled={scrolled} 
        currentView={currentView} 
        setView={setCurrentView} 
        onGetStarted={() => setCurrentView('get-started')}
      />

      <main>
        {renderView()}
      </main>

      <Footer />

      <PortalModal 
        activePortal={activePortalConfig}
        isRegister={isRegister}
        setIsRegister={setIsRegister}
        onClose={() => {
          setActivePortal(null);
          setIsRegister(false);
        }}
      />

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
