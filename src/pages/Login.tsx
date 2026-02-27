import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, ArrowRight, Shield, ArrowLeft, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const Login: React.FC = () => {
  const { signIn, setCurrentView } = useAppContext();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signIn(email, password);
      setCurrentView('dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen grain-overlay flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-forest/5 border border-forest/5 relative overflow-hidden"
      >
        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        
        <div className="relative z-10">
          <button 
            onClick={() => setCurrentView('home')}
            className="flex items-center gap-2 text-forest/40 hover:text-forest transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold text-[10px] uppercase tracking-widest">Back to Home</span>
          </button>

          <div className="mb-8">
            <Shield className="w-10 h-10 text-amber mb-4" />
            <h1 className="text-3xl font-display text-forest">Welcome <span className="italic text-amber">Back</span></h1>
            <p className="text-forest/60 text-sm mt-2">Sign in to access your AgroNexus portal</p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: -10 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: 0,
                  x: [0, -10, 10, -10, 10, 0] 
                }}
                transition={{ 
                  x: { duration: 0.4, ease: "easeInOut" },
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.2 }
                }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                className="mb-6 p-4 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100 flex items-center gap-3 shadow-lg shadow-red-500/5"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p>{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                <Mail className="w-3 h-3" /> Email Address
              </label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-6 py-4 bg-forest/5 border border-forest/10 rounded-2xl focus:outline-none focus:border-amber transition-all text-forest font-medium"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                  <Lock className="w-3 h-3" /> Password
                </label>
                <button 
                  type="button"
                  onClick={() => setCurrentView('reset-password')}
                  className="text-[10px] font-bold text-amber uppercase tracking-widest hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-6 py-4 bg-forest/5 border border-forest/10 rounded-2xl focus:outline-none focus:border-amber transition-all text-forest font-medium"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-forest text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl shadow-forest/10 hover:bg-amber hover:text-forest transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
              {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-forest/5 text-center">
            <p className="text-forest/40 text-[10px] font-bold uppercase tracking-widest">
              Don't have an account?
            </p>
            <button 
              onClick={() => setCurrentView('get-started')}
              className="mt-2 text-forest font-bold hover:text-amber transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
