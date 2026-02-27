import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CreditCard, Smartphone, Landmark, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

type PaymentMethod = 'upi' | 'netbanking' | 'card';

export const CheckoutView: React.FC = () => {
  const { cart, checkout, setCurrentView } = useAppContext();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.05; // 5% GST
  const total = subtotal + tax;

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setIsSuccess(true);
    // Wait a bit before finalizing order
    setTimeout(() => {
      checkout();
    }, 2000);
  };

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="pt-32 pb-24 bg-cream min-h-screen flex items-center justify-center">
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-display text-forest">Your cart is empty</h2>
          <button 
            onClick={() => setCurrentView('marketplace')}
            className="bg-forest text-white px-8 py-3 rounded-xl font-bold hover:bg-amber hover:text-forest transition-all"
          >
            Back to Marketplace
          </button>
        </div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="pt-32 pb-24 bg-cream min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[3rem] shadow-2xl text-center space-y-6 max-w-md border border-forest/5"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-4xl font-display text-forest">Payment Successful!</h2>
          <p className="text-forest/60">Your order has been placed successfully. Redirecting to your orders...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen grain-overlay">
      <div className="max-w-6xl mx-auto px-6">
        <button 
          onClick={() => setCurrentView('marketplace')}
          className="flex items-center gap-2 text-forest/60 hover:text-forest font-bold mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shopping
        </button>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-forest/5">
              <h2 className="text-2xl font-display text-forest mb-8">Shipping Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-forest/40 uppercase tracking-widest">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-forest/5 border border-forest/10 rounded-xl py-4 px-6 focus:outline-none focus:border-amber transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-forest/40 uppercase tracking-widest">Phone Number</label>
                  <input type="text" placeholder="+91 98765 43210" className="w-full bg-forest/5 border border-forest/10 rounded-xl py-4 px-6 focus:outline-none focus:border-amber transition-all" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-forest/40 uppercase tracking-widest">Delivery Address</label>
                  <textarea rows={3} placeholder="123 Farm Lane, Rural District, State" className="w-full bg-forest/5 border border-forest/10 rounded-xl py-4 px-6 focus:outline-none focus:border-amber transition-all resize-none" />
                </div>
              </div>
            </section>

            <section className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-forest/5">
              <h2 className="text-2xl font-display text-forest mb-8">Payment Method</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <button 
                  onClick={() => setPaymentMethod('upi')}
                  className={`flex flex-col items-center gap-4 p-6 rounded-2xl border-2 transition-all ${paymentMethod === 'upi' ? 'border-amber bg-amber/5' : 'border-forest/5 hover:border-forest/20'}`}
                >
                  <Smartphone className={`w-8 h-8 ${paymentMethod === 'upi' ? 'text-amber' : 'text-forest/40'}`} />
                  <span className="font-bold text-forest">UPI</span>
                </button>
                <button 
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`flex flex-col items-center gap-4 p-6 rounded-2xl border-2 transition-all ${paymentMethod === 'netbanking' ? 'border-amber bg-amber/5' : 'border-forest/5 hover:border-forest/20'}`}
                >
                  <Landmark className={`w-8 h-8 ${paymentMethod === 'netbanking' ? 'text-amber' : 'text-forest/40'}`} />
                  <span className="font-bold text-forest">Net Banking</span>
                </button>
                <button 
                  onClick={() => setPaymentMethod('card')}
                  className={`flex flex-col items-center gap-4 p-6 rounded-2xl border-2 transition-all ${paymentMethod === 'card' ? 'border-amber bg-amber/5' : 'border-forest/5 hover:border-forest/20'}`}
                >
                  <CreditCard className={`w-8 h-8 ${paymentMethod === 'card' ? 'text-amber' : 'text-forest/40'}`} />
                  <span className="font-bold text-forest">Card</span>
                </button>
              </div>

              <div className="mt-8 p-6 bg-forest/5 rounded-2xl border border-forest/10">
                {paymentMethod === 'upi' && (
                  <div className="space-y-4">
                    <p className="text-sm text-forest/60">Pay using any UPI app like Google Pay, PhonePe, or Paytm.</p>
                    <input type="text" placeholder="yourname@upi" className="w-full bg-white border border-forest/10 rounded-xl py-4 px-6 focus:outline-none focus:border-amber transition-all" />
                  </div>
                )}
                {paymentMethod === 'netbanking' && (
                  <div className="space-y-4">
                    <p className="text-sm text-forest/60">Select your bank to proceed with secure net banking.</p>
                    <select className="w-full bg-white border border-forest/10 rounded-xl py-4 px-6 focus:outline-none focus:border-amber transition-all">
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                    </select>
                  </div>
                )}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <input type="text" placeholder="Card Number" className="w-full bg-white border border-forest/10 rounded-xl py-4 px-6 focus:outline-none focus:border-amber transition-all" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="MM/YY" className="w-full bg-white border border-forest/10 rounded-xl py-4 px-6 focus:outline-none focus:border-amber transition-all" />
                      <input type="text" placeholder="CVV" className="w-full bg-white border border-forest/10 rounded-xl py-4 px-6 focus:outline-none focus:border-amber transition-all" />
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Right Column: Summary */}
          <div className="space-y-8">
            <section className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-forest/5 sticky top-32">
              <h2 className="text-2xl font-display text-forest mb-8">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <span className="text-forest/60 truncate max-w-[150px]">{item.name}</span>
                    <span className="font-bold text-forest">₹{item.price.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-forest/10">
                <div className="flex justify-between text-sm">
                  <span className="text-forest/60">Subtotal</span>
                  <span className="font-bold text-forest">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-forest/60">GST (5%)</span>
                  <span className="font-bold text-forest">₹{tax.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xl pt-4 border-t border-forest/10">
                  <span className="font-display text-forest">Total</span>
                  <span className="font-display text-amber">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className={`w-full mt-10 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-500 shadow-xl ${isProcessing ? 'bg-forest/40 text-white cursor-not-allowed' : 'bg-forest text-white hover:bg-amber hover:text-forest shadow-forest/10'}`}
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Pay Now <ShieldCheck className="w-5 h-5" />
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-forest/40 mt-6 uppercase tracking-widest">
                Secure SSL Encrypted Payment
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
