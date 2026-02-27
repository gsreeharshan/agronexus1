import React from 'react';
import { Search, Filter, ChevronDown } from 'lucide-react';

export const EquipmentFilters: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-black/5 mb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {/* Search */}
        <div className="lg:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-forest/40 w-5 h-5" />
          <input
            type="text"
            placeholder="Search tractors, harvesters, pumps..."
            className="w-full pl-12 pr-4 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium"
          />
        </div>

        {/* Equipment Type */}
        <div className="relative">
          <select className="w-full appearance-none pl-4 pr-10 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium cursor-pointer">
            <option value="">Equipment Type</option>
            <option value="tractor">Tractors</option>
            <option value="harvester">Harvesters</option>
            <option value="rotavator">Rotavators</option>
            <option value="pump">Water Pumps</option>
            <option value="sprayer">Sprayers</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-forest/40 w-4 h-4 pointer-events-none" />
        </div>

        {/* State */}
        <div className="relative">
          <select className="w-full appearance-none pl-4 pr-10 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium cursor-pointer">
            <option value="">Select State</option>
            <option value="punjab">Punjab</option>
            <option value="haryana">Haryana</option>
            <option value="maharashtra">Maharashtra</option>
            <option value="gujarat">Gujarat</option>
            <option value="tamil-nadu">Tamil Nadu</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-forest/40 w-4 h-4 pointer-events-none" />
        </div>

        {/* Price Range */}
        <div className="relative">
          <select className="w-full appearance-none pl-4 pr-10 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium cursor-pointer">
            <option value="">Price Range</option>
            <option value="0-50000">Under ₹50,000</option>
            <option value="50000-200000">₹50,000 - ₹2,00,000</option>
            <option value="200000-500000">₹2,00,000 - ₹5,00,000</option>
            <option value="500000+">Above ₹5,00,000</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-forest/40 w-4 h-4 pointer-events-none" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/5 pt-6">
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-forest/40 uppercase tracking-widest">Quick Filters:</span>
          <div className="flex gap-2">
            {['Buy', 'Rent', 'New', 'Used'].map((tag) => (
              <button key={tag} className="px-4 py-1.5 bg-cream text-forest/60 rounded-full text-xs font-bold hover:bg-amber hover:text-forest transition-all">
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-forest/40 uppercase tracking-widest">Sort By:</span>
          <select className="bg-transparent text-xs font-bold text-forest focus:outline-none cursor-pointer">
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest Arrivals</option>
            <option>Top Rated</option>
          </select>
        </div>
      </div>
    </div>
  );
};
