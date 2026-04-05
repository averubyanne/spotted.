import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Star, MapPin, Clock, Users, Calendar, Share2, Heart, MessageSquare } from 'lucide-react';
import { Restaurant } from '../types';
import { cn } from '../lib/utils';
import { ReviewSection } from './ReviewSection';

interface RestaurantDetailProps {
  restaurant: Restaurant;
  onBack: () => void;
}

export function RestaurantDetail({ restaurant, onBack }: RestaurantDetailProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedDate, setSelectedDate] = useState('Today');
  const [selectedTime, setSelectedTime] = useState('19:00');
  const reviewsRef = useRef<HTMLDivElement>(null);

  const dates = ['Today', 'Tomorrow', '3 Apr', '4 Apr'];
  const times = ['18:00', '18:30', '19:00', '19:30', '20:00'];

  const scrollToReviews = () => {
    reviewsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="h-full flex flex-col bg-brand-dark">
      {/* Hero Image */}
      <div className="relative h-[40vh]">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-black/30" />
        
        <div className="absolute top-8 left-6 right-6 flex items-center justify-between">
          <button onClick={onBack} className="p-3 bg-brand-dark/50 backdrop-blur-md rounded-2xl border border-white/10">
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            <button className="p-3 bg-brand-dark/50 backdrop-blur-md rounded-2xl border border-white/10">
              <Share2 size={20} />
            </button>
            <button 
              onClick={() => setIsFavorite(!isFavorite)}
              className="p-3 bg-brand-dark/50 backdrop-blur-md rounded-2xl border border-white/10"
            >
              <Heart size={20} className={cn(isFavorite && "text-red-500 fill-red-500")} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-brand-orange px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">
              {restaurant.category}
            </div>
            <button 
              onClick={scrollToReviews}
              className="bg-white/10 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 hover:bg-white/20 transition-colors"
            >
              <Star size={10} className="text-yellow-400 fill-yellow-400" />
              <span className="text-[10px] font-bold">{restaurant.rating}</span>
            </button>
          </div>
          <h1 className="text-3xl font-display font-bold">{restaurant.name}</h1>
          <div className="flex items-center gap-4 mt-2 text-gray-300 text-sm">
            <span className="flex items-center gap-1"><MapPin size={14} /> {restaurant.distance}</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {restaurant.waitingTime} Wait</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 pt-8 overflow-y-auto hide-scrollbar pb-10">
        <div className="space-y-8">
          {/* Live Crowd Level */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">Live Crowd Level</h3>
              <div className={cn(
                "px-3 py-1 rounded-full text-[10px] font-bold uppercase",
                restaurant.status === 'ramai' ? "bg-red-500/20 text-red-400" : "bg-green-500/20 text-green-400"
              )}>
                {restaurant.status}
              </div>
            </div>
            <div className="flex gap-1 h-2">
              {[...Array(10)].map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "flex-1 rounded-full",
                    i < 7 ? "bg-brand-orange" : "bg-white/5"
                  )} 
                />
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3">
              Currently busy. Peak time expected at 20:00.
            </p>
          </div>

          {/* Smart Reservation */}
          <div className="space-y-6">
            <h3 className="text-xl font-display font-bold">Smart Reservation</h3>
            
            {/* Date Selection */}
            <div className="space-y-3">
              <p className="text-sm text-gray-400">Select Date</p>
              <div className="flex gap-3 overflow-x-auto hide-scrollbar">
                {dates.map((date) => (
                  <button
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={cn(
                      "px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all",
                      selectedDate === date ? "orange-gradient" : "glass-card text-gray-400"
                    )}
                  >
                    {date}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            <div className="space-y-3">
              <p className="text-sm text-gray-400">Select Time</p>
              <div className="flex gap-3 overflow-x-auto hide-scrollbar">
                {times.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      "px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all",
                      selectedTime === time ? "orange-gradient" : "glass-card text-gray-400"
                    )}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Guests */}
            <div className="glass-card p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-xl">
                  <Users size={20} className="text-brand-orange" />
                </div>
                <span className="font-bold">Number of Guests</span>
              </div>
              <div className="flex items-center gap-4">
                <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">-</button>
                <span className="font-bold">2</span>
                <button className="w-8 h-8 rounded-lg bg-brand-orange flex items-center justify-center font-bold">+</button>
              </div>
            </div>
          </div>

          <button className="w-full orange-gradient py-5 rounded-3xl font-bold text-lg flex items-center justify-center gap-3 shadow-xl shadow-brand-orange/20">
            <Calendar size={20} />
            Confirm Reservation
          </button>

          {/* Review Section */}
          <div ref={reviewsRef}>
            <ReviewSection restaurant={restaurant} />
          </div>
        </div>
      </div>
    </div>
  );
}
