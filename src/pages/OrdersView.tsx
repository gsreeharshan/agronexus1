import React from 'react';
import { motion } from 'motion/react';
import { Package, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const OrdersView: React.FC = () => {
  const { orders } = useAppContext();

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen grain-overlay">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-12">
          <span className="text-amber font-bold tracking-[0.3em] uppercase text-xs block mb-4">Your Activity</span>
          <h1 className="text-5xl md:text-6xl text-forest font-display">My <span className="italic text-amber">Orders</span></h1>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] p-20 text-center border border-forest/5 shadow-sm">
            <div className="w-24 h-24 bg-forest/5 rounded-full flex items-center justify-center mx-auto mb-8">
              <Package className="w-12 h-12 text-forest/20" />
            </div>
            <h2 className="text-2xl font-display text-forest mb-4">No orders yet</h2>
            <p className="text-forest/60 max-w-md mx-auto">
              You haven't made any purchases or rentals yet. Explore our marketplace to find the best agricultural resources.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-forest/5 shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="p-8 bg-forest/5 flex flex-wrap items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-forest/40 uppercase tracking-widest">Order ID</p>
                      <p className="font-bold text-forest">{order.id}</p>
                    </div>
                    <div className="w-px h-10 bg-forest/10" />
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-forest/40 uppercase tracking-widest">Date</p>
                      <div className="flex items-center gap-2 text-forest font-medium">
                        <Calendar className="w-4 h-4 text-amber" />
                        {order.date}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-forest/10">
                    {order.status === 'pending' ? (
                      <Clock className="w-4 h-4 text-amber" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    )}
                    <span className="text-xs font-bold text-forest uppercase tracking-widest">{order.status}</span>
                  </div>
                </div>

                <div className="p-8 space-y-6">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-6">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-2xl" />
                      <div className="flex-grow">
                        <h3 className="text-lg font-bold text-forest">{item.name}</h3>
                        <p className="text-xs text-forest/40 uppercase tracking-widest">{item.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-forest text-lg">₹{item.price.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-8 border-t border-forest/5 bg-forest/5 flex justify-between items-center">
                  <span className="text-forest/60 font-medium">Total Paid</span>
                  <span className="text-2xl font-display text-forest">₹{order.total.toLocaleString('en-IN')}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
