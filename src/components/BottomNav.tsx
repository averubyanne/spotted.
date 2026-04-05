import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Map as MapIcon, Activity, User, Plus, Calendar, Receipt, Sparkles, X } from 'lucide-react';
import { Screen } from '../types';
import { cn } from '../lib/utils';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const [showQuickActions, setShowQuickActions] = useState(false);

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'maps', icon: MapIcon, label: 'Maps' },
    { id: 'activity', icon: Activity, label: 'Activity' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  const quickActions = [
    { id: 'reservation', icon: Calendar, label: 'New Reservation', color: 'bg-blue-500', screen: 'restaurant-list' },
    { id: 'split-bill', icon: Receipt, label: 'New Split Bill', color: 'bg-brand-orange', screen: 'split-bill' },
    { id: 'explore', icon: Sparkles, label: 'Explore Nearby', color: 'bg-purple-500', screen: 'maps' },
  ];

  const handleAction = (screen: string) => {
    onNavigate(screen as Screen);
    setShowQuickActions(false);
  };

  return (
    <>
      <AnimatePresence>
        {showQuickActions && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQuickActions(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md z-40"
            />
            <motion.div 
              initial={{ y: 100, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 100, opacity: 0, scale: 0.9 }}
              className="absolute bottom-32 left-6 right-6 z-50 flex flex-col gap-3"
            >
              {quickActions.map((action, idx) => (
                <motion.button
                  key={action.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleAction(action.screen)}
                  className="glass-card p-4 flex items-center gap-4 hover:bg-white/10 transition-colors group"
                >
                  <div className={cn("p-3 rounded-2xl shadow-lg", action.color)}>
                    <action.icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-bold text-white">{action.label}</p>
                    <p className="text-xs text-gray-400">Quickly start a {action.id}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-orange/20 transition-colors">
                    <Plus size={16} className="text-gray-500 group-hover:text-brand-orange" />
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 pt-4 bg-brand-dark/80 backdrop-blur-xl border-t border-white/5 z-50">
        <div className="flex items-center justify-between relative">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id as Screen);
                setShowQuickActions(false);
              }}
              className={cn(
                "flex flex-col items-center gap-1 transition-all duration-300",
                currentScreen === item.id ? "text-brand-orange" : "text-gray-500"
              )}
            >
              <motion.div
                whileTap={{ scale: 0.8 }}
                className={cn(
                  "p-2 rounded-2xl transition-colors",
                  currentScreen === item.id && "bg-brand-orange/10"
                )}
              >
                <item.icon size={24} strokeWidth={currentScreen === item.id ? 2.5 : 2} />
              </motion.div>
              <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
          
          <motion.button
            animate={{ rotate: showQuickActions ? 45 : 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowQuickActions(!showQuickActions)}
            className={cn(
              "absolute left-1/2 -top-12 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center shadow-xl border-4 border-brand-dark transition-all duration-300",
              showQuickActions ? "bg-red-500 shadow-red-500/40" : "orange-gradient shadow-brand-orange/40"
            )}
          >
            {showQuickActions ? <X size={28} className="text-white" /> : <Plus size={28} className="text-white" />}
          </motion.button>
        </div>
      </div>
    </>
  );
}
