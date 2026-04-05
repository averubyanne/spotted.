import { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, Calendar, Receipt, Star, ChevronRight, Filter } from 'lucide-react';
import { cn } from '../lib/utils';
import { Screen, Restaurant } from '../types';
import { RESTAURANTS } from '../constants';

interface ActivityScreenProps {
  onNavigate: (screen: Screen) => void;
  onRestaurantClick: (restaurant: Restaurant) => void;
}

export function ActivityScreen({ onNavigate, onRestaurantClick }: ActivityScreenProps) {
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: 'reservation',
      title: 'Reservation Confirmed',
      desc: 'Oshiro Shabu - Tomorrow at 19:00',
      time: '2 mins ago',
      icon: Calendar,
      color: 'bg-blue-500',
      isRead: false,
      targetRestaurantId: '1'
    },
    {
      id: 2,
      type: 'split',
      title: 'Bill Split Request',
      desc: 'Cody requested $450.00 for Team Dinner',
      time: '1 hour ago',
      icon: Receipt,
      color: 'bg-purple-500',
      isRead: false,
      targetScreen: 'split-bill'
    },
    {
      id: 3,
      type: 'review',
      title: 'Review Rewarded',
      desc: 'You earned 50 EXP for reviewing Winglok',
      time: '5 hours ago',
      icon: Star,
      color: 'bg-yellow-500',
      isRead: true,
      targetScreen: 'profile'
    },
    {
      id: 4,
      type: 'promo',
      title: 'New Voucher!',
      desc: '20% Off at Zhang Liang Malatang',
      time: '1 day ago',
      icon: Bell,
      color: 'bg-brand-orange',
      isRead: true,
      targetRestaurantId: '2'
    }
  ]);

  const handleActivityClick = (activity: any) => {
    // Mark as read
    setActivities(prev => prev.map(a => a.id === activity.id ? { ...a, isRead: true } : a));

    // Navigate
    if (activity.targetRestaurantId) {
      const restaurant = RESTAURANTS.find(r => r.id === activity.targetRestaurantId);
      if (restaurant) onRestaurantClick(restaurant);
    } else if (activity.targetScreen) {
      onNavigate(activity.targetScreen as Screen);
    }
  };

  return (
    <div className="h-full flex flex-col bg-brand-dark">
      <div className="px-6 pt-12 pb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold font-display">Activity</h2>
        <button className="p-3 glass-card rounded-2xl">
          <Filter size={20} />
        </button>
      </div>

      <div className="flex-1 px-6 overflow-y-auto hide-scrollbar pb-24">
        <div className="space-y-4">
          {activities.map((activity, idx) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => handleActivityClick(activity)}
              className={cn(
                "glass-card p-5 flex items-start gap-4 group hover:bg-white/10 transition-all cursor-pointer relative overflow-hidden",
                !activity.isRead && "bg-white/10 border-brand-orange/30 shadow-lg shadow-brand-orange/5"
              )}
            >
              {!activity.isRead && (
                <div className="absolute top-0 left-0 w-1 h-full bg-brand-orange" />
              )}
              
              <div className={cn(
                "p-3 rounded-2xl shadow-lg shrink-0 transition-all duration-300", 
                activity.isRead ? "bg-white/5 text-gray-600" : activity.color, 
                !activity.isRead && "shadow-" + activity.color.split('-')[1] + "-500/20"
              )}>
                <activity.icon size={20} className={cn(activity.isRead ? "text-gray-600" : "text-white")} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <h4 className={cn("text-sm transition-colors", activity.isRead ? "font-medium text-gray-500" : "font-bold text-white")}>
                      {activity.title}
                    </h4>
                    {!activity.isRead && (
                      <span className="w-2 h-2 bg-brand-orange rounded-full shadow-[0_0_8px_rgba(255,107,0,0.5)]" />
                    )}
                  </div>
                  <span className="text-[10px] text-gray-600">{activity.time}</span>
                </div>
                <p className={cn("text-xs leading-relaxed transition-colors", activity.isRead ? "text-gray-600" : "text-gray-400")}>
                  {activity.desc}
                </p>
              </div>
              
              <ChevronRight size={16} className={cn(
                "mt-1 transition-colors",
                activity.isRead ? "text-gray-800" : "text-brand-orange"
              )} />
            </motion.div>
          ))}
        </div>

        {/* Empty State Simulation */}
        <div className="mt-12 text-center opacity-20">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell size={32} />
          </div>
          <p className="text-sm">No more activities to show</p>
        </div>
      </div>
    </div>
  );
}
