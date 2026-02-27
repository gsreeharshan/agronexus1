import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ShoppingBag, List, PlusCircle, MessageSquare, Filter, ArrowUpDown, ChevronDown } from 'lucide-react';
import { MOCK_LISTINGS, MOCK_EQUIPMENT } from '../constants';
import { EquipmentCard } from '../components/EquipmentCard';
import { SellerForm } from '../components/SellerForm';
import { useAppContext } from '../context/AppContext';

type SortOrder = 'asc' | 'desc' | 'none';

export const Marketplace: React.FC = () => {
  const { addToCart, startChat, userProfile } = useAppContext();
  const [filter, setFilter] = useState<'all' | 'land' | 'labor' | 'machinery'>('all');
  const [isSellerFormOpen, setIsSellerFormOpen] = useState(false);

  const canAddListing = useMemo(() => {
    if (!userProfile) return null;
    if (userProfile.role === 'recruiter') return 'labor';
    if (userProfile.role === 'machinery-owner') return 'machinery';
    if (userProfile.role === 'land-owner') return 'land';
    return null;
  }, [userProfile]);
  
  // Filtering and Sorting State
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000000]);
  const [sortOrder, setSortOrder] = useState<SortOrder>('none');
  const [showFilters, setShowFilters] = useState(false);

  const parsePrice = (priceStr: string) => {
    return parseInt(priceStr.replace(/[^0-9]/g, '')) || 0;
  };

  const allItems = useMemo(() => {
    const listings = MOCK_LISTINGS.map(l => ({ ...l, type: 'listing' as const }));
    const equipment = MOCK_EQUIPMENT.map(e => ({
      id: e.id,
      category: 'machinery' as const,
      title: e.name,
      location: `${e.location.district}, ${e.location.state}`,
      price: `₹ ${e.price.toLocaleString('en-IN')}`,
      image: e.images[0],
      details: e.description,
      type: 'equipment' as const,
      rawPrice: e.price,
      originalData: e
    }));
    return [...listings, ...equipment];
  }, []);

  const filteredAndSortedItems = useMemo(() => {
    let result = [...allItems];
    
    // Category Filter
    if (filter !== 'all') {
      result = result.filter(l => l.category === filter);
    }

    // Price Range Filter
    result = result.filter(l => {
      const price = l.type === 'equipment' ? l.rawPrice : parsePrice(l.price);
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Sorting
    if (sortOrder !== 'none') {
      result.sort((a, b) => {
        const priceA = a.type === 'equipment' ? a.rawPrice : parsePrice(a.price);
        const priceB = b.type === 'equipment' ? b.rawPrice : parsePrice(b.price);
        return sortOrder === 'asc' ? priceA - priceB : priceB - priceA;
      });
    }

    return result;
  }, [filter, priceRange, sortOrder, allItems]);

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen grain-overlay">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8">
          <div className="space-y-4">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-amber font-bold tracking-[0.3em] uppercase text-xs block text-pop"
            >
              AgroNexus Marketplace
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl text-forest font-display leading-tight"
            >
              The <span className="italic text-amber">Harvest</span> Hub
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-forest/60 max-w-xl text-lg text-pop"
            >
              The ultimate destination for agricultural resources. Buy, rent, and hire with confidence.
            </motion.p>
          </div>
        </div>

        {/* Filters & Sorting Bar */}
        <div className="mb-12 space-y-6">
          {canAddListing && (
            <div className="flex justify-start">
              <button 
                onClick={() => setIsSellerFormOpen(true)}
                className="flex items-center gap-2 bg-forest text-white px-8 py-4 rounded-2xl font-bold uppercase tracking-widest text-sm shadow-xl hover:bg-amber hover:text-forest transition-all group"
              >
                <PlusCircle className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                List New Resource
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex gap-4 bg-white p-2 rounded-2xl shadow-sm border border-black/5">
              {(['all', 'land', 'labor', 'machinery'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-8 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${filter === cat ? 'bg-forest text-white shadow-lg' : 'text-forest/40 hover:text-forest'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all border ${showFilters ? 'bg-forest text-white border-forest' : 'bg-white text-forest border-forest/10 hover:border-forest/30'}`}
              >
                <Filter className="w-4 h-4" />
                Price Range
              </button>

              <div className="relative group">
                <button className="flex items-center gap-2 px-6 py-3 bg-white text-forest border border-forest/10 rounded-xl text-sm font-bold hover:border-forest/30 transition-all">
                  <ArrowUpDown className="w-4 h-4" />
                  Sort: {sortOrder === 'none' ? 'Default' : sortOrder === 'asc' ? 'Price Low-High' : 'Price High-Low'}
                  <ChevronDown className="w-4 h-4 opacity-40" />
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-forest/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
                  <button onClick={() => setSortOrder('none')} className="w-full px-6 py-4 text-left text-sm font-bold text-forest hover:bg-forest/5 transition-colors">Default</button>
                  <button onClick={() => setSortOrder('asc')} className="w-full px-6 py-4 text-left text-sm font-bold text-forest hover:bg-forest/5 transition-colors">Price: Low to High</button>
                  <button onClick={() => setSortOrder('desc')} className="w-full px-6 py-4 text-left text-sm font-bold text-forest hover:bg-forest/5 transition-colors">Price: High to Low</button>
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-white p-8 rounded-3xl border border-forest/5 shadow-sm space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-forest">Price Range (₹)</h3>
                    <span className="text-sm font-bold text-amber">₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest">Min Price</label>
                      <input 
                        type="range" 
                        min="0" 
                        max="1000000" 
                        step="1000"
                        value={priceRange[0]} 
                        onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                        className="w-full accent-amber"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest">Max Price</label>
                      <input 
                        type="range" 
                        min="0" 
                        max="5000000" 
                        step="10000"
                        value={priceRange[1]} 
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full accent-amber"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Content Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredAndSortedItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-black/5"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-amber text-forest px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                  {item.category}
                </div>
              </div>
              
              <div className="p-10 space-y-6">
                <div>
                  <h3 className="text-2xl text-forest font-display mb-2 group-hover:text-amber transition-colors">{item.title}</h3>
                  <div className="flex items-center gap-2 text-forest/40 text-sm">
                    <MapPin className="w-4 h-4" />
                    {item.location}
                  </div>
                </div>
                
                <p className="text-forest/60 leading-relaxed line-clamp-2 text-sm">
                  {item.details}
                </p>
                
                <div className="pt-6 border-t border-black/5 flex justify-between items-center gap-4">
                  <div className="text-xl font-bold text-forest">{item.price}</div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => startChat(`Owner of ${item.title}`, '', item.id, true)}
                      className="p-3 bg-forest/5 text-forest rounded-xl hover:bg-forest hover:text-white transition-all duration-300"
                    >
                      <MessageSquare className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => {
                        if (item.type === 'equipment') {
                          addToCart(item.originalData, item.originalData.rentOption ? 'rent' : 'buy');
                        } else {
                          addToCart({
                            id: item.id,
                            name: item.title,
                            images: [item.image],
                            price: parsePrice(item.price),
                            category: 'Tractor',
                            description: item.details,
                            location: { district: item.location, state: '' },
                            rating: 5,
                            reviewsCount: 10,
                            sellerId: '1',
                            brand: 'AgroNexus'
                          }, 'rent');
                        }
                      }}
                      className="px-6 py-3 bg-forest text-white rounded-xl font-bold text-sm hover:bg-amber hover:text-forest transition-all duration-300 shadow-lg shadow-forest/10"
                    >
                      {item.category === 'labor' ? 'Apply Now' : item.category === 'land' ? 'Lease Now' : 'Rent Now'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <SellerForm 
        isOpen={isSellerFormOpen} 
        onClose={() => setIsSellerFormOpen(false)} 
        forcedCategory={canAddListing}
      />
    </div>
  );
};
