import { motion } from 'motion/react';
import { Settings, ChevronRight, Star, History, Bookmark, Receipt, Award, Zap } from 'lucide-react';
import { CURRENT_USER } from '../constants';
import { Screen } from '../types';

interface ProfileScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const stats = [
    { label: 'Reservations', value: CURRENT_USER.reservations, icon: History },
    { label: 'Reviews', value: CURRENT_USER.reviews, icon: Star },
    { label: 'Saved', value: 12, icon: Bookmark },
  ];

  const menuItems = [
    { label: 'Reservation History', icon: History, color: 'text-blue-400' },
    { label: 'Saved Restaurants', icon: Bookmark, color: 'text-yellow-400' },
    { label: 'Split Bill History', icon: Receipt, color: 'text-green-400' },
    { label: 'Membership Perks', icon: Award, color: 'text-purple-400' },
    { label: 'Settings', icon: Settings, color: 'text-gray-400' },
  ];

  return (
    <div className="h-full overflow-y-auto hide-scrollbar pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-8 text-center">
        <div className="relative inline-block">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-32 h-32 rounded-full p-1 orange-gradient"
          >
            <img 
              src={CURRENT_USER.avatar} 
              alt={CURRENT_USER.name} 
              className="w-full h-full rounded-full border-4 border-brand-dark object-cover"
            />
          </motion.div>
          <div className="absolute bottom-1 right-1 w-8 h-8 bg-brand-orange rounded-full flex items-center justify-center border-4 border-brand-dark">
            <Zap size={14} className="text-white fill-white" />
          </div>
        </div>
        <h2 className="mt-4 text-2xl font-bold font-display">{CURRENT_USER.name}</h2>
        <p className="text-brand-orange font-bold text-sm tracking-widest uppercase mt-1">{CURRENT_USER.membership}</p>
      </div>

      {/* Level & EXP */}
      <div className="px-6 mb-8">
        <div className="glass-card p-6 relative overflow-hidden">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Current Level</p>
              <h3 className="text-3xl font-display font-bold">Lvl {CURRENT_USER.level}</h3>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 mb-1">{CURRENT_USER.exp} / {CURRENT_USER.maxExp} EXP</p>
            </div>
          </div>
          <div className="h-3 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(CURRENT_USER.exp / CURRENT_USER.maxExp) * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full orange-gradient rounded-full shadow-[0_0_15px_rgba(255,92,0,0.4)]"
            />
          </div>
          <p className="mt-4 text-[10px] text-gray-500 text-center italic">
            Earn 2,550 more EXP to reach Platinum Level!
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 grid grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="glass-card p-4 text-center">
            <stat.icon size={18} className="mx-auto mb-2 text-brand-orange" />
            <p className="text-xl font-bold">{stat.value}</p>
            <p className="text-[10px] text-gray-400 uppercase font-bold">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Menu Items */}
      <div className="px-6 space-y-3">
        {menuItems.map((item) => (
          <motion.button
            key={item.label}
            whileTap={{ scale: 0.98 }}
            className="w-full glass-card p-5 flex items-center justify-between group hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-xl bg-white/5 ${item.color}`}>
                <item.icon size={20} />
              </div>
              <span className="font-bold">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-gray-600 group-hover:text-brand-orange transition-colors" />
          </motion.button>
        ))}
      </div>

      {/* Logout */}
      <div className="px-6 mt-8">
        <button 
          onClick={() => onNavigate('login')}
          className="w-full py-4 rounded-2xl border border-red-500/20 text-red-500 font-bold hover:bg-red-500/10 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
