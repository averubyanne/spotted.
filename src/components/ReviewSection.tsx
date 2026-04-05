import { motion } from 'motion/react';
import { Star, ThumbsUp, MessageSquare, Award } from 'lucide-react';
import { Restaurant } from '../types';
import { cn } from '../lib/utils';

interface ReviewSectionProps {
  restaurant: Restaurant;
}

export function ReviewSection({ restaurant }: ReviewSectionProps) {
  const stats = restaurant.reviewStats || { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  const total = Object.values(stats).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-8 mt-10">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-display font-bold">Ratings & Reviews</h3>
        <button className="text-brand-orange text-sm font-bold">Write a review</button>
      </div>

      {/* Rating Summary */}
      <div className="flex gap-8 items-center glass-card p-6">
        <div className="text-center">
          <h1 className="text-5xl font-display font-bold text-brand-orange">{restaurant.rating}</h1>
          <div className="flex gap-0.5 mt-2 justify-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={12} 
                className={cn(
                  i < Math.floor(restaurant.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-600"
                )} 
              />
            ))}
          </div>
          <p className="text-[10px] text-gray-500 mt-2 uppercase font-bold tracking-wider">
            {restaurant.reviews} Reviews
          </p>
        </div>

        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-gray-400 w-2">{star}</span>
              <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(stats[star as keyof typeof stats] / total) * 100}%` }}
                  className="h-full bg-brand-orange rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Reviews */}
      <div className="space-y-6">
        {restaurant.featuredReviews?.map((review, idx) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img src={review.userAvatar} className="w-10 h-10 rounded-full border border-white/10" alt={review.userName} />
                  {review.isMember && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 orange-gradient rounded-full flex items-center justify-center border-2 border-brand-dark">
                      <Award size={8} className="text-white" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm">{review.userName}</h4>
                    {review.isMember && (
                      <span className="text-[8px] font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-1.5 py-0.5 rounded">Member</span>
                    )}
                  </div>
                  <p className="text-[10px] text-gray-500">{review.date}</p>
                </div>
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={10} 
                    className={cn(
                      i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-700"
                    )} 
                  />
                ))}
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed">
              {review.comment}
            </p>

            {review.images && review.images.length > 0 && (
              <div className="flex gap-3 overflow-x-auto hide-scrollbar">
                {review.images.map((img, i) => (
                  <img 
                    key={i} 
                    src={img} 
                    className="w-24 h-24 rounded-2xl object-cover border border-white/10" 
                    alt="Food"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
            )}

            <div className="flex items-center gap-6 pt-2">
              <button className="flex items-center gap-2 text-xs text-gray-500 hover:text-brand-orange transition-colors">
                <ThumbsUp size={14} /> Helpful
              </button>
              <button className="flex items-center gap-2 text-xs text-gray-500 hover:text-brand-orange transition-colors">
                <MessageSquare size={14} /> Reply
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
