import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, ArrowRight, Shield, ArrowLeft, CheckCircle2, RefreshCw, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const ResetPassword: React.FC = () => {
  const { setCurrentView } = useAppContext();
  const [step, setStep] = React.useState<'email' | 'otp' | 'new-password' | 'success'>('email');
  const [email, setEmail] = React.useState('');
  const [otp, setOtp] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    // Simulate sending OTP to email
    setTimeout(() => {
      setStep('otp');
      setLoading(false);
    }, 1500);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    // Simulate OTP verification (e.g. 123456)
    setTimeout(() => {
      if (otp === '123456') {
        setStep('new-password');
      } else {
        setError('Invalid OTP. Please try 123456 for demo.');
      }
      setLoading(false);
    }, 1500);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError('');
    // Simulate password reset
    setTimeout(() => {
      setStep('success');
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen grain-overlay flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-forest/5 border border-forest/5 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        
        <div className="relative z-10">
          <button 
            onClick={() => setCurrentView('login')}
            className="flex items-center gap-2 text-forest/40 hover:text-forest transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold text-[10px] uppercase tracking-widest">Back to Login</span>
          </button>

          <div className="mb-8">
            <Shield className="w-10 h-10 text-amber mb-4" />
            <h1 className="text-3xl font-display text-forest">Reset <span className="italic text-amber">Password</span></h1>
            <p className="text-forest/60 text-sm mt-2">Follow the steps to recover your account</p>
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

          <AnimatePresence mode="wait">
            {step === 'email' && (
              <motion.form 
                key="email"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSendOtp} 
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                    <Mail className="w-3 h-3" /> Registered Email Address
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
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-forest text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl shadow-forest/10 hover:bg-amber hover:text-forest transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  {loading ? 'Sending OTP...' : 'Send OTP'}
                  {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </button>
              </motion.form>
            )}

            {step === 'otp' && (
              <motion.form 
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleVerifyOtp} 
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3" /> Enter OTP
                  </label>
                  <input 
                    type="text" 
                    required
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="123456"
                    className="w-full px-6 py-4 bg-forest/5 border border-forest/10 rounded-2xl focus:outline-none focus:border-amber transition-all text-forest font-medium text-center text-2xl tracking-[0.5em]"
                  />
                  <p className="text-[10px] text-forest/40 text-center font-bold uppercase tracking-widest mt-2">
                    OTP sent to {email}
                  </p>
                </div>
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-forest text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl shadow-forest/10 hover:bg-amber hover:text-forest transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  {loading ? 'Verifying...' : 'Verify OTP'}
                  {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </button>
                <button 
                  type="button"
                  onClick={() => setStep('email')}
                  className="w-full text-[10px] font-bold text-forest/40 uppercase tracking-widest hover:text-forest transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-3 h-3" /> Resend OTP
                </button>
              </motion.form>
            )}

            {step === 'new-password' && (
              <motion.form 
                key="new-password"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleResetPassword} 
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                    <Lock className="w-3 h-3" /> New Password
                  </label>
                  <input 
                    type="password" 
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-6 py-4 bg-forest/5 border border-forest/10 rounded-2xl focus:outline-none focus:border-amber transition-all text-forest font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                    <Lock className="w-3 h-3" /> Confirm Password
                  </label>
                  <input 
                    type="password" 
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-6 py-4 bg-forest/5 border border-forest/10 rounded-2xl focus:outline-none focus:border-amber transition-all text-forest font-medium"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-forest text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl shadow-forest/10 hover:bg-amber hover:text-forest transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  {loading ? 'Resetting...' : 'Reset Password'}
                  {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </button>
              </motion.form>
            )}

            {step === 'success' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-display text-forest">Password Reset <span className="italic text-amber">Successful</span></h2>
                <p className="text-forest/60 text-sm">You can now sign in with your new password</p>
                <button 
                  onClick={() => setCurrentView('login')}
                  className="w-full bg-forest text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl shadow-forest/10 hover:bg-amber hover:text-forest transition-all"
                >
                  Go to Login
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
