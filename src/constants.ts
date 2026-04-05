import { Restaurant, User } from './types';

export const RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Oshiro Shabu',
    image: 'https://picsum.photos/seed/oshiro/800/600',
    rating: 4.8,
    reviews: 1240,
    distance: '0.8 km',
    category: 'Japanese',
    waitingTime: '15 min',
    status: 'ramai',
    trending: true,
    reviewStats: { 5: 850, 4: 280, 3: 80, 2: 20, 1: 10 },
    featuredReviews: [
      {
        id: 'r1',
        userName: 'Alethea Kenisha',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alethea',
        rating: 5,
        comment: 'Makanannya enak banget! Shabu-shabunya fresh dan kuahnya gurih. Suasananya juga oke buat kumpul bareng temen.',
        date: '2 days ago',
        isMember: true,
        images: ['https://picsum.photos/seed/food1/400/400', 'https://picsum.photos/seed/food2/400/400']
      },
      {
        id: 'r2',
        userName: 'Michelle Gianni',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michelle',
        rating: 4,
        comment: 'Dagingnya premium, pelayanannya cepet. Cuma antreannya lumayan panjang kalau weekend.',
        date: '1 week ago',
        isMember: true
      }
    ],
    coordinates: [-6.2349, 106.8011]
  },
  {
    id: '2',
    name: 'Zhang Liang Malatang',
    image: 'https://picsum.photos/seed/zhang/800/600',
    rating: 4.6,
    reviews: 850,
    distance: '1.2 km',
    category: 'Chinese',
    waitingTime: '5 min',
    status: 'sepi',
    trending: true,
    reviewStats: { 5: 520, 4: 210, 3: 90, 2: 20, 1: 10 },
    featuredReviews: [
      {
        id: 'r3',
        userName: 'Felisha Zefania',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felisha',
        rating: 5,
        comment: 'Malatang terenak di Jakarta! Bumbunya pas dan pilihannya banyak banget.',
        date: '3 days ago',
        isMember: true,
        images: ['https://picsum.photos/seed/food3/400/400']
      }
    ],
    coordinates: [-6.2382, 106.8045]
  },
  {
    id: '3',
    name: 'Winglok Dimsum',
    image: 'https://picsum.photos/seed/winglok/800/600',
    rating: 4.7,
    reviews: 2100,
    distance: '2.5 km',
    category: 'Chinese',
    waitingTime: '30 min',
    status: 'ramai',
    reviewStats: { 5: 1400, 4: 450, 3: 150, 2: 70, 1: 30 },
    featuredReviews: [
      {
        id: 'r4',
        userName: 'Nayla Aaliyah',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nayla',
        rating: 5,
        comment: 'Dimsumnya juara! Hakau sama Siumaynya bener-bener berasa udangnya. Wajib coba!',
        date: '5 days ago',
        isMember: true,
        images: ['https://picsum.photos/seed/food4/400/400', 'https://picsum.photos/seed/food5/400/400']
      }
    ],
    coordinates: [-6.2415, 106.8078]
  },
  {
    id: '4',
    name: 'The Social Pot',
    image: 'https://picsum.photos/seed/socialpot/800/600',
    rating: 4.5,
    reviews: 980,
    distance: '3.1 km',
    category: 'Shabu-shabu',
    waitingTime: '10 min',
    status: 'normal',
    reviewStats: { 5: 600, 4: 250, 3: 100, 2: 20, 1: 10 },
    coordinates: [-6.2316, 106.7978]
  },
  {
    id: '5',
    name: 'Haidilao Hotpot',
    image: 'https://picsum.photos/seed/hdl/800/600',
    rating: 4.9,
    reviews: 5400,
    distance: '1.5 km',
    category: 'Chinese',
    waitingTime: '45 min',
    status: 'ramai',
    trending: true,
    reviewStats: { 5: 4000, 4: 1000, 3: 300, 2: 70, 1: 30 },
    coordinates: [-6.2283, 106.8011]
  },
  {
    id: '6',
    name: 'Bakmi GM',
    image: 'https://picsum.photos/seed/bakmi/800/600',
    rating: 4.4,
    reviews: 3200,
    distance: '0.5 km',
    category: 'Indonesian',
    waitingTime: '5 min',
    status: 'sepi',
    reviewStats: { 5: 1800, 4: 900, 3: 400, 2: 70, 1: 30 },
    coordinates: [-6.2349, 106.8111]
  },
  {
    id: '7',
    name: 'Union Brasserie',
    image: 'https://picsum.photos/seed/union/800/600',
    rating: 4.7,
    reviews: 4100,
    distance: '2.1 km',
    category: 'Western',
    waitingTime: '20 min',
    status: 'normal',
    trending: true,
    reviewStats: { 5: 2800, 4: 900, 3: 300, 2: 70, 1: 30 },
    coordinates: [-6.2382, 106.7911]
  },
  {
    id: '8',
    name: 'Sate Khas Senayan',
    image: 'https://picsum.photos/seed/sate/800/600',
    rating: 4.6,
    reviews: 1800,
    distance: '1.8 km',
    category: 'Indonesian',
    waitingTime: '10 min',
    status: 'normal',
    reviewStats: { 5: 1100, 4: 500, 3: 150, 2: 30, 1: 20 },
    coordinates: [-6.2415, 106.7945]
  }
];

export const CURRENT_USER: User = {
  name: 'Varisha Wira',
  email: 'varisha@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Varisha',
  level: 12,
  exp: 2450,
  maxExp: 5000,
  membership: 'Gold Member',
  reservations: 48,
  reviews: 32,
};
