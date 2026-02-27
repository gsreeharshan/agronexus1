import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, setCurrentView, startChat, userProfile, clearCart } = useAppContext();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleSendRequest = () => {
    if (cart.length === 0) return;
    
    // For each item in cart, start a chat request
    cart.forEach(item => {
      startChat(`Owner of ${item.name}`, '', item.equipmentId, true);
    });

    // Clear cart
    clearCart();
    onClose();
    setCurrentView('chat');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-forest/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md h-full bg-cream shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b border-forest/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-amber" />
                <h2 className="text-2xl font-display text-forest">Your Cart</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-forest/5 rounded-full transition-colors">
                <X className="w-6 h-6 text-forest/40" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-forest/5 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-forest/20" />
                  </div>
                  <p className="text-forest/40 font-medium">Your cart is empty</p>
                  <button 
                    onClick={onClose}
                    className="text-amber font-bold hover:underline"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-white p-4 rounded-2xl border border-forest/5 shadow-sm">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                    <div className="flex-grow">
                      <h3 className="font-bold text-forest">{item.name}</h3>
                      <p className="text-xs text-forest/40 uppercase tracking-widest mb-2">{item.type}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-amber">₹{item.price.toLocaleString('en-IN')}</span>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 bg-white border-t border-forest/10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-forest/60 font-medium">Total Amount</span>
                  <span className="text-2xl font-display text-forest">₹{total.toLocaleString('en-IN')}</span>
                </div>
                <button 
                  onClick={handleSendRequest}
                  className="w-full bg-forest text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-amber hover:text-forest transition-all duration-500 shadow-xl shadow-forest/10"
                >
                  Send Request <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
