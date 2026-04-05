import { motion } from 'motion/react';
import { Search, MapPin, TrendingUp, Receipt, Ticket, Bell, ChevronRight, Star } from 'lucide-react';
import { Restaurant } from '../types';
import { RESTAURANTS, CURRENT_USER } from '../constants';
import { cn } from '../lib/utils';

interface HomeScreenProps {
  onRestaurantClick: (restaurant: Restaurant) => void;
  onSplitBillClick: () => void;
  onSeeAllClick: () => void;
  onNotificationClick: () => void;
}

export function HomeScreen({ onRestaurantClick, onSplitBillClick, onSeeAllClick, onNotificationClick }: HomeScreenProps) {
  return (
    <div className="h-full overflow-y-auto hide-scrollbar pb-24">
      {/* Header */}
      <div className="px-6 pt-8 flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">Hello,</p>
          <h2 className="text-xl font-bold font-display">{CURRENT_USER.name} 👋</h2>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={onNotificationClick}
            className="p-3 glass-card rounded-2xl relative hover:bg-white/10 transition-colors"
          >
            <Bell size={20} />
            <span className="absolute top-3 right-3 w-2 h-2 bg-brand-orange rounded-full border-2 border-brand-dark" />
          </button>
          <button 
            onClick={() => onSplitBillClick()}
            className="p-3 glass-card rounded-2xl"
          >
            <Receipt size={20} className="text-brand-orange" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-6 mt-8">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-orange transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search restaurants, foods..."
            className="w-full bg-brand-gray border border-white/5 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-brand-orange/50 transition-all"
          />
        </div>
      </div>

      {/* Places to Go (Horizontal Scroll) */}
      <div className="mt-8">
        <div className="px-6 flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold font-display">Places to go</h3>
          <button 
            onClick={onSeeAllClick}
            className="text-brand-orange text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
          >
            See all <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto px-6 hide-scrollbar">
          {RESTAURANTS.map((res) => (
            <motion.div
              key={res.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => onRestaurantClick(res)}
              className="min-w-[280px] glass-card overflow-hidden group cursor-pointer"
            >
              <div className="relative h-40">
                <img 
                  src={res.image} 
                  alt={res.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1">
                  <Star size={12} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-bold">{res.rating}</span>
                </div>
                {res.trending && (
                  <div className="absolute top-3 left-3 orange-gradient px-2 py-1 rounded-lg flex items-center gap-1">
                    <TrendingUp size={12} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Trending</span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-lg">{res.name}</h4>
                  <div className="flex items-center gap-1 bg-brand-orange/10 px-2 py-0.5 rounded-lg">
                    <Star size={10} className="text-brand-orange fill-brand-orange" />
                    <span className="text-xs font-bold text-brand-orange">{res.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-gray-400 text-xs">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} /> {res.distance}
                  </span>
                  <span>•</span>
                  <span>{res.category}</span>
                  <span>•</span>
                  <span className="text-gray-500">{res.reviews} reviews</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mt-8 grid grid-cols-2 gap-4">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onSplitBillClick}
          className="glass-card p-6 flex flex-col items-center gap-3 hover:bg-white/10 transition-colors"
        >
          <div className="w-12 h-12 rounded-2xl orange-gradient flex items-center justify-center shadow-lg shadow-brand-orange/20">
            <Receipt size={24} />
          </div>
          <span className="font-bold">Split Bill</span>
          <p className="text-[10px] text-gray-400 text-center">Share costs with friends instantly</p>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          className="glass-card p-6 flex flex-col items-center gap-3 hover:bg-white/10 transition-colors"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Ticket size={24} />
          </div>
          <span className="font-bold">Vouchers</span>
          <p className="text-[10px] text-gray-400 text-center">Exclusive deals for members</p>
        </motion.button>
      </div>

      {/* Waiting List Section */}
      <div className="px-6 mt-8">
        <h3 className="text-lg font-bold font-display mb-4">Live Waiting List</h3>
        <div className="space-y-4">
          {RESTAURANTS.slice(0, 3).map((res) => (
            <motion.div
              key={res.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onRestaurantClick(res)}
              className="glass-card p-4 flex items-center gap-4 cursor-pointer"
            >
              <img 
                src={res.image} 
                alt={res.name} 
                className="w-16 h-16 rounded-2xl object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1">
                <h4 className="font-bold">{res.name}</h4>
                <div className={cn(
                  "text-[10px] font-bold uppercase mt-1 px-2 py-0.5 rounded-full w-fit",
                  res.status === 'ramai' ? "bg-red-500/20 text-red-400" : 
                  res.status === 'normal' ? "bg-yellow-500/20 text-yellow-400" : 
                  "bg-green-500/20 text-green-400"
                )}>
                  {res.status}
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Est. Wait</p>
                <p className="text-brand-orange font-bold">{res.waitingTime}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
