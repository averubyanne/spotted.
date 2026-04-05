import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Search, MapPin, Star, Filter, SlidersHorizontal, Navigation } from 'lucide-react';
import { RESTAURANTS } from '../constants';
import { Restaurant } from '../types';
import { cn } from '../lib/utils';
import { FilterModal } from './FilterModal';

interface RestaurantListScreenProps {
  onBack: () => void;
  onRestaurantClick: (restaurant: Restaurant) => void;
}

export function RestaurantListScreen({ onBack, onRestaurantClick }: RestaurantListScreenProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({ location: 'Near Us', category: 'All' });
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRestaurants = useMemo(() => {
    return RESTAURANTS.filter(res => {
      const matchesSearch = res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          res.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filters.category === 'All' || res.category === filters.category;
      
      // Location filtering simulation
      // In a real app, we'd check coordinates. Here we'll just simulate.
      // For 'Near Us', we show everything. For others, we'll just show a subset.
      const matchesLocation = filters.location === 'Near Us' || 
                             (filters.location === 'Jakarta Selatan' && res.id !== '3') ||
                             (filters.location === 'Jakarta Pusat' && res.id === '2') ||
                             (filters.location === 'Jakarta Barat' && res.id === '4') ||
                             (filters.location === 'Tangerang' && res.id === '1');

      return matchesSearch && matchesCategory && matchesLocation;
    });
  }, [searchQuery, filters]);

  return (
    <div className="h-full flex flex-col bg-brand-dark relative">
      {/* Header */}
      <div className="px-6 pt-8 pb-4 flex items-center justify-between bg-brand-dark/80 backdrop-blur-xl sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-3 glass-card rounded-2xl">
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl font-bold font-display">Discover Spots</h2>
        </div>
        <button 
          onClick={() => setIsFilterOpen(true)}
          className={cn(
            "p-3 glass-card rounded-2xl transition-all",
            (filters.category !== 'All' || filters.location !== 'Near Us') && "bg-brand-orange/20 border-brand-orange/30"
          )}
        >
          <SlidersHorizontal size={20} className={cn(
            (filters.category !== 'All' || filters.location !== 'Near Us') ? "text-brand-orange" : "text-white"
          )} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar pb-10">
        {/* Search & Location Info */}
        <div className="px-6 mt-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or category..."
              className="w-full bg-brand-gray border border-white/5 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-brand-orange/50 transition-colors"
            />
          </div>

          <div className="flex items-center justify-between p-4 glass-card bg-brand-orange/5 border-brand-orange/10">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-orange/20 rounded-xl">
                <Navigation size={18} className="text-brand-orange" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Current Location</p>
                <p className="text-sm font-bold">{filters.location === 'Near Us' ? 'Senopati, Jakarta Selatan' : filters.location}</p>
              </div>
            </div>
            <button onClick={() => setIsFilterOpen(true)} className="text-xs font-bold text-brand-orange">Change</button>
          </div>
        </div>

        {/* Restaurant List */}
        <div className="px-6 mt-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg font-display">
              {searchQuery ? `Search results for "${searchQuery}"` : `${filters.category === 'All' ? 'All' : filters.category} Spots`}
            </h3>
            <span className="text-xs text-gray-500 font-medium">{filteredRestaurants.length} found</span>
          </div>

          <div className="space-y-6">
            {filteredRestaurants.map((res, idx) => (
              <motion.div
                key={res.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onRestaurantClick(res)}
                className="group cursor-pointer"
              >
                <div className="relative h-52 rounded-[32px] overflow-hidden mb-4">
                  <img 
                    src={res.image} 
                    alt={res.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-white/10">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-bold">{res.rating}</span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 bg-brand-orange rounded-md text-[10px] font-bold uppercase tracking-wider">
                          {res.category}
                        </span>
                        {res.trending && (
                          <span className="px-2 py-0.5 bg-blue-500 rounded-md text-[10px] font-bold uppercase tracking-wider">
                            Trending
                          </span>
                        )}
                      </div>
                      <h4 className="text-xl font-bold font-display">{res.name}</h4>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-300 uppercase font-bold tracking-wider mb-1">Wait Time</p>
                      <p className="text-brand-orange font-bold text-lg">{res.waitingTime}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-4 text-gray-400 text-xs">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-brand-orange" /> {res.distance}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Filter size={14} /> {res.reviews} reviews
                    </span>
                  </div>
                  <div className={cn(
                    "text-[10px] font-bold uppercase px-3 py-1 rounded-full",
                    res.status === 'ramai' ? "bg-red-500/10 text-red-400" : 
                    res.status === 'normal' ? "bg-yellow-500/10 text-yellow-400" : 
                    "bg-green-500/10 text-green-400"
                  )}>
                    {res.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <FilterModal 
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={setFilters}
        currentFilters={filters}
      />
    </div>
  );
}
