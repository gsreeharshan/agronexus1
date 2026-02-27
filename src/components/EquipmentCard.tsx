import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, MessageCircle, ShoppingCart } from 'lucide-react';
import { Equipment } from '../types';
import { useAppContext } from '../context/AppContext';

interface EquipmentCardProps {
  equipment: Equipment;
}

export const EquipmentCard: React.FC<EquipmentCardProps> = ({ equipment }) => {
  const { addToCart, startChat } = useAppContext();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-black/5 group flex flex-col h-full"
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={equipment.images[0]}
          alt={equipment.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-4 left-4">
          <span className="bg-amber text-forest text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
            {equipment.condition}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-bold text-amber uppercase tracking-widest">{equipment.category}</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-amber text-amber" />
            <span className="text-xs font-bold text-forest">{equipment.rating}</span>
            <span className="text-[10px] text-forest/40">({equipment.reviewsCount})</span>
          </div>
        </div>

        <h3 className="text-lg font-display text-forest mb-1 line-clamp-1 group-hover:text-amber transition-colors">
          {equipment.name}
        </h3>
        
        <div className="flex items-center gap-1 text-forest/60 text-xs mb-3">
          <MapPin className="w-3 h-3" />
          <span>{equipment.location.district}, {equipment.location.state}</span>
        </div>

        <p className="text-xs text-forest/60 line-clamp-2 mb-4 flex-grow">
          {equipment.description}
        </p>

        <div className="space-y-3 mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-display text-forest">₹{equipment.price.toLocaleString('en-IN')}</span>
            {equipment.rentOption && (
              <span className="text-xs text-forest/40">
                or ₹{equipment.rentOption.price.toLocaleString('en-IN')} / {equipment.rentOption.type}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => startChat(`Seller ${equipment.sellerId}`, '', equipment.id, true)}
              className="flex items-center justify-center gap-2 bg-forest text-white py-2.5 rounded-xl text-xs font-bold hover:bg-forest/90 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat
            </button>
            <button 
              onClick={() => addToCart(equipment, equipment.rentOption ? 'rent' : 'buy')}
              className="flex items-center justify-center gap-2 bg-amber text-forest py-2.5 rounded-xl text-xs font-bold hover:bg-amber/90 transition-colors shadow-sm hover:shadow-amber/20"
            >
              <ShoppingCart className="w-4 h-4" />
              {equipment.rentOption ? 'Rent' : 'Buy'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
