import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Navigation, Info, Star, Plus, Minus, X } from 'lucide-react';
import { RESTAURANTS } from '../constants';
import { Restaurant } from '../types';
import { cn } from '../lib/utils';

interface MapsScreenProps {
  onRestaurantClick: (restaurant: Restaurant) => void;
}

export function MapsScreen({ onRestaurantClick }: MapsScreenProps) {
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

  // Mock positions for the simulated map
  const mockPositions = [
    { top: '25%', left: '20%' },
    { top: '35%', left: '65%' },
    { top: '55%', left: '30%' },
    { top: '45%', left: '80%' },
    { top: '15%', left: '50%' },
    { top: '70%', left: '20%' },
    { top: '65%', left: '75%' },
    { top: '80%', left: '45%' },
  ];

  return (
    <div className="h-full relative bg-brand-dark overflow-hidden">
      {/* Simulated Map Background (High Performance) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:30px_30px]" />
        <svg className="w-full h-full">
          {/* Main Roads */}
          <path d="M-100,200 L1200,200" stroke="#444" fill="none" strokeWidth="4" />
          <path d="M-100,500 L1200,500" stroke="#444" fill="none" strokeWidth="4" />
          <path d="M200,-100 L200,1200" stroke="#444" fill="none" strokeWidth="4" />
          <path d="M800,-100 L800,1200" stroke="#444" fill="none" strokeWidth="4" />
          
          {/* Secondary Roads */}
          <path d="M0,0 Q300,300 600,0 T1200,0" stroke="#333" fill="none" strokeWidth="2" />
          <path d="M0,800 Q400,600 800,800 T1200,800" stroke="#333" fill="none" strokeWidth="2" />
          <path d="M400,0 C450,400 350,600 400,1200" stroke="#333" fill="none" strokeWidth="2" />
        </svg>
      </div>

      {/* Header Search */}
      <div className="absolute top-8 left-6 right-6 z-20">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <input 
            type="text" 
            placeholder="Search on map..."
            className="w-full bg-brand-dark/80 backdrop-blur-xl border border-white/10 rounded-2xl pl-12 pr-4 py-4 shadow-2xl text-sm"
          />
        </div>
      </div>

      {/* Map Markers */}
      <div className="absolute inset-0">
        {RESTAURANTS.map((res, idx) => (
          <motion.button
            key={res.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => setSelectedRestaurant(res)}
            className="absolute z-10 group"
            style={{ 
              top: mockPositions[idx]?.top || '50%', 
              left: mockPositions[idx]?.left || '50%' 
            }}
          >
            <div className="relative flex flex-col items-center">
              <div className={cn(
                "p-1 rounded-full shadow-lg transition-all transform group-hover:scale-110",
                selectedRestaurant?.id === res.id ? "bg-brand-orange scale-125" : "bg-white/20 backdrop-blur-md"
              )}>
                <div className="bg-brand-dark p-2 rounded-full">
                  <MapPin 
                    size={20} 
                    className={cn(
                      "transition-colors",
                      selectedRestaurant?.id === res.id ? "text-brand-orange fill-brand-orange" : "text-white"
                    )} 
                  />
                </div>
              </div>
              <div className="mt-2 bg-brand-dark/90 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 shadow-xl">
                <p className="text-[10px] font-bold whitespace-nowrap text-white">{res.name}</p>
              </div>
            </div>
          </motion.button>
        ))}

        {/* User Location */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-xl" />
            <div className="absolute inset-0 w-6 h-6 bg-blue-500 rounded-full animate-ping opacity-30" />
          </div>
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
        <button className="p-4 glass-card rounded-2xl shadow-xl hover:bg-white/10 transition-colors">
          <Plus size={20} />
        </button>
        <button className="p-4 glass-card rounded-2xl shadow-xl hover:bg-white/10 transition-colors">
          <Minus size={20} />
        </button>
        <button className="p-4 glass-card rounded-2xl shadow-xl hover:bg-white/10 transition-colors">
          <Navigation size={20} className="text-blue-400" />
        </button>
      </div>

      {/* Selected Restaurant Card */}
      <AnimatePresence>
        {selectedRestaurant && (
          <motion.div 
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 200, opacity: 0 }}
            className="absolute bottom-28 left-6 right-6 z-30"
          >
            <div className="glass-card p-5 bg-brand-dark/95 border-brand-orange/20 shadow-2xl relative overflow-hidden">
              <button 
                onClick={() => setSelectedRestaurant(null)}
                className="absolute top-4 right-4 p-1.5 glass-card rounded-full"
              >
                <X size={14} />
              </button>

              <div className="flex gap-4 mb-5">
                <img 
                  src={selectedRestaurant.image} 
                  className="w-24 h-24 rounded-2xl object-cover shadow-lg" 
                  alt={selectedRestaurant.name}
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-brand-orange/20 text-brand-orange rounded-md text-[10px] font-bold uppercase tracking-wider">
                      {selectedRestaurant.category}
                    </span>
                    <div className={cn(
                      "text-[10px] font-bold uppercase px-2 py-0.5 rounded-md",
                      selectedRestaurant.status === 'ramai' ? "bg-red-500/20 text-red-400" : 
                      selectedRestaurant.status === 'normal' ? "bg-yellow-500/20 text-yellow-400" : 
                      "bg-green-500/20 text-green-400"
                    )}>
                      {selectedRestaurant.status}
                    </div>
                  </div>
                  <h4 className="text-lg font-bold font-display mb-1">{selectedRestaurant.name}</h4>
                  <div className="flex items-center gap-1.5">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-bold">{selectedRestaurant.rating}</span>
                    <span className="text-xs text-gray-500 ml-1">({selectedRestaurant.reviews} reviews)</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <Navigation size={12} className="text-brand-orange" /> {selectedRestaurant.distance} from you
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => onRestaurantClick(selectedRestaurant)}
                  className="flex-1 orange-gradient py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-brand-orange/20 flex items-center justify-center gap-2"
                >
                  Book Now
                </button>
                <button className="p-3.5 glass-card rounded-2xl">
                  <Info size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
