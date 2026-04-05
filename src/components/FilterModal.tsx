import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Utensils, Check } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: { location: string; category: string }) => void;
  currentFilters: { location: string; category: string };
}

export function FilterModal({ isOpen, onClose, onApply, currentFilters }: FilterModalProps) {
  const [selectedLocation, setSelectedLocation] = useState(currentFilters.location);
  const [selectedCategory, setSelectedCategory] = useState(currentFilters.category);

  const locations = ['Near Us', 'Jakarta Selatan', 'Jakarta Pusat', 'Jakarta Barat', 'Tangerang'];
  const categories = ['All', 'Japanese', 'Chinese', 'Indonesian', 'Western', 'Shabu-shabu'];

  const handleApply = () => {
    onApply({ location: selectedLocation, category: selectedCategory });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute bottom-0 left-0 right-0 bg-brand-dark rounded-t-[40px] border-t border-white/10 z-50 px-6 pt-8 pb-10"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold font-display">Filters</h2>
              <button onClick={onClose} className="p-2 glass-card rounded-full">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-8">
              {/* Location Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin size={18} />
                  <span className="text-sm font-bold uppercase tracking-wider">Location</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setSelectedLocation(loc)}
                      className={cn(
                        "px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2",
                        selectedLocation === loc ? "orange-gradient shadow-lg shadow-brand-orange/20" : "glass-card text-gray-400"
                      )}
                    >
                      {selectedLocation === loc && <Check size={14} />}
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gray-400">
                  <Utensils size={18} />
                  <span className="text-sm font-bold uppercase tracking-wider">Category</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={cn(
                        "px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2",
                        selectedCategory === cat ? "orange-gradient shadow-lg shadow-brand-orange/20" : "glass-card text-gray-400"
                      )}
                    >
                      {selectedCategory === cat && <Check size={14} />}
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={handleApply}
              className="w-full orange-gradient py-5 rounded-3xl font-bold text-lg mt-10 shadow-xl shadow-brand-orange/20"
            >
              Apply Filters
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
