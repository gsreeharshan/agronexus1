import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Loader2 } from 'lucide-react';
import { PortalConfig, UserProfile } from '../types';
import { useAppContext } from '../context/AppContext';

interface PortalModalProps {
  activePortal: PortalConfig | null;
  isRegister: boolean;
  setIsRegister: (val: boolean) => void;
  onClose: () => void;
}

export const PortalModal: React.FC<PortalModalProps> = ({ activePortal, isRegister, setIsRegister, onClose }) => {
  const { signIn, signUp, setCurrentView } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});

  if (!activePortal) return null;

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isRegister) {
        const { email, password, ...profileData } = formData;
        await signUp(email, password, {
          ...profileData,
          role: activePortal.id
        } as any);
      } else {
        await signIn(formData.email, formData.password);
      }
      onClose();
      setCurrentView('dashboard');
    } catch (err: any) {
      setError(err.message || 'An error occurred during authentication');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-forest/80 backdrop-blur-xl"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className={`relative w-full ${isRegister ? 'max-w-4xl' : 'max-w-xl'} bg-cream rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-500`}
        >
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 text-forest/40 hover:text-forest transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex flex-col min-h-[500px]">
            <div className="p-12 flex flex-col justify-center">
              <div className="mb-10 flex items-center gap-6">
                <div className="w-16 h-16 bg-forest text-amber rounded-2xl flex items-center justify-center shrink-0">
                  {activePortal.icon}
                </div>
                <div>
                  <h2 className="text-4xl text-forest font-display">
                    {isRegister ? 'Join AgroNexus' : 'Welcome Back'}
                  </h2>
                  <p className="text-forest/60">
                    {isRegister 
                      ? `Create your ${activePortal.title} account` 
                      : `Access your ${activePortal.title} dashboard`}
                  </p>
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm">
                  {error}
                </div>
              )}

              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className={`grid ${isRegister ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-x-8 gap-y-6`}>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-forest/50 ml-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-forest/30" />
                      <input 
                        type="email" 
                        required
                        placeholder="john@example.com"
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full bg-forest/5 border border-forest/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-amber transition-all"
                      />
                    </div>
                  </div>

                  {isRegister && activePortal.fields.map((field, i) => (
                    field.name !== 'email' && (
                      <div key={i} className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-forest/50 ml-1">{field.label}</label>
                        <div className="relative">
                          <input 
                            type={field.type} 
                            required
                            placeholder={field.placeholder}
                            onChange={(e) => handleInputChange(field.name, e.target.value)}
                            className="w-full bg-forest/5 border border-forest/10 rounded-2xl py-4 px-4 focus:outline-none focus:border-amber transition-all"
                          />
                        </div>
                      </div>
                    )
                  ))}

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-forest/50 ml-1">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-forest/30" />
                      <input 
                        type="password" 
                        required
                        placeholder="••••••••"
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className="w-full bg-forest/5 border border-forest/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-amber transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-6">
                  <button 
                    disabled={loading}
                    className="w-full max-w-md bg-forest text-white py-5 rounded-2xl font-bold text-lg hover:bg-amber hover:text-forest transition-all duration-500 shadow-xl shadow-forest/10 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                    {isRegister ? 'Create Account' : 'Sign In to Portal'}
                  </button>

                  <p className="text-forest/60 text-sm">
                    {isRegister ? 'Already have an account?' : 'New to the marketplace?'}
                    <button 
                      type="button"
                      onClick={() => setIsRegister(!isRegister)}
                      className="ml-2 text-amber font-bold hover:underline"
                    >
                      {isRegister ? 'Sign In' : 'Register Now'}
                    </button>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
