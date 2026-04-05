export type Screen = 'splash' | 'login' | 'home' | 'maps' | 'activity' | 'profile' | 'split-bill' | 'restaurant-detail' | 'restaurant-list';

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  images?: string[];
  isMember?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviews: number;
  distance: string;
  category: string;
  waitingTime: string;
  status: 'sepi' | 'normal' | 'ramai';
  trending?: boolean;
  reviewStats?: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  featuredReviews?: Review[];
  coordinates: [number, number];
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  level: number;
  exp: number;
  maxExp: number;
  membership: string;
  reservations: number;
  reviews: number;
}
