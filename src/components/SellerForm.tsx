import React from 'react';
import { motion } from 'motion/react';
import { X, Upload, IndianRupee, MapPin, Tag, Info, Users, User, Tractor } from 'lucide-react';

interface SellerFormProps {
  isOpen: boolean;
  onClose: () => void;
  forcedCategory?: 'land' | 'labor' | 'machinery' | null;
}

export const SellerForm: React.FC<SellerFormProps> = ({ isOpen, onClose, forcedCategory }) => {
  const [category, setCategory] = React.useState<'land' | 'labor' | 'machinery'>(forcedCategory || 'land');

  React.useEffect(() => {
    if (forcedCategory) setCategory(forcedCategory);
  }, [forcedCategory]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-forest/80 backdrop-blur-md"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-8 border-b border-black/5 flex justify-between items-center bg-cream/30">
          <div>
            <h2 className="text-3xl font-display text-forest">Create a <span className="italic text-amber text-pop">{category.charAt(0).toUpperCase() + category.slice(1)}</span> <span className="italic text-amber text-pop">Listing</span></h2>
            <p className="text-forest/60 text-sm mt-1">Reach thousands of farmers and seekers across India</p>
          </div>
          <button 
            onClick={onClose}
            className="p-3 hover:bg-forest/5 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-forest" />
          </button>
        </div>

        {/* Form Content */}
        <div className="flex-grow overflow-y-auto p-8">
          <form className="grid md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
            {/* Left Column: Category & Basic Info */}
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                  <Tag className="w-3 h-3" /> Type of Listing
                </label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  disabled={!!forcedCategory}
                  className="w-full px-6 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium disabled:opacity-70"
                >
                  <option value="land">Land</option>
                  <option value="labor">Labour Recruitment</option>
                  <option value="machinery">Machinery</option>
                </select>
              </div>

              {category === 'labor' && (
                <>
                </>
              )}

              {category === 'machinery' && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                      <User className="w-3 h-3" /> Machine Owner Name
                    </label>
                    <input 
                      type="text" 
                      placeholder="Enter owner name"
                      className="w-full px-6 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                      <Tractor className="w-3 h-3" /> Machine Name
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. Mahindra Arjun Novo"
                      className="w-full px-6 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium"
                    />
                  </div>
                </>
              )}

              {category === 'land' && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                      <MapPin className="w-3 h-3" /> Size of Land
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. 25 Acres"
                      className="w-full px-6 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                      <User className="w-3 h-3" /> Owner Name
                    </label>
                    <input 
                      type="text" 
                      placeholder="Enter owner name"
                      className="w-full px-6 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Right Column: Specific Info & Images */}
            <div className="space-y-6">
              {category === 'labor' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                    <Info className="w-3 h-3" /> Specification
                  </label>
                  <select className="w-full px-6 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium">
                    <option value="planters">Crop Planters</option>
                    <option value="harvesters">Harvesters</option>
                    <option value="sprayers">Pesticide Sprayers</option>
                    <option value="weeders">Weed Pluckers</option>
                  </select>
                </div>
              )}

              {category === 'machinery' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                    <IndianRupee className="w-3 h-3" /> Price per Hour/Day
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. ₹ 800 / hour"
                    className="w-full px-6 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium"
                  />
                </div>
              )}

              {category === 'land' && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                      <Info className="w-3 h-3" /> Type of Soil
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. Black Cotton Soil"
                      className="w-full px-6 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                      <Info className="w-3 h-3" /> Water Source
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. Borewell, Canal"
                      className="w-full px-6 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                      <IndianRupee className="w-3 h-3" /> Price for Leasing per Year
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. ₹ 1,50,000"
                      className="w-full px-6 py-4 bg-cream/50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber/50 transition-all text-forest font-medium"
                    />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <label className="text-xs font-bold text-forest/40 uppercase tracking-widest flex items-center gap-2">
                  <Upload className="w-3 h-3" /> Listing Images
                </label>
                <div className="border-2 border-dashed border-black/5 rounded-[2rem] p-12 text-center bg-cream/20 hover:bg-cream/40 transition-all cursor-pointer group">
                  <Upload className="w-10 h-10 text-forest/20 mx-auto mb-4 group-hover:text-amber transition-colors" />
                  <p className="text-sm text-forest/60 font-medium">Click or drag to upload images</p>
                  <p className="text-[10px] text-forest/40 mt-2 uppercase tracking-widest">JPG, PNG up to 10MB</p>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-black/5 bg-cream/30 flex justify-end gap-4">
          <button 
            onClick={onClose}
            className="px-8 py-4 text-forest font-bold hover:bg-forest/5 rounded-full transition-all"
          >
            Cancel
          </button>
          <button className="px-10 py-4 bg-amber text-forest font-bold rounded-full shadow-lg hover:shadow-amber/20 hover:scale-105 active:scale-95 transition-all">
            Create Listing
          </button>
        </div>
      </motion.div>
    </div>
  );
};
