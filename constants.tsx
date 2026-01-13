
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sony WH-1000XM5 Headphones',
    category: 'Tech',
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/sony/800/600',
    summary: 'The industry-leading noise canceling headphones just got better.',
    pros: ['Superb noise cancellation', 'Great battery life', 'Lightweight design'],
    cons: ['High price point', 'Does not fold as compactly as XM4'],
    affiliateUrl: 'https://amazon.com/',
    reviewDate: '2024-03-20',
  },
  {
    id: '2',
    name: 'Logitech MX Master 3S',
    category: 'Tech',
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/mouse/800/600',
    summary: 'The ultimate productivity mouse for designers and coders.',
    pros: ['Ergonomic', 'Quiet clicks', 'Infinite scrolling'],
    cons: ['Right-handed only', 'Software can be heavy'],
    affiliateUrl: 'https://amazon.com/',
    reviewDate: '2024-03-15',
  },
  {
    id: '3',
    name: 'Ember Mug 2',
    category: 'Home',
    rating: 4.5,
    imageUrl: 'https://picsum.photos/seed/mug/800/600',
    summary: 'A smart mug that keeps your coffee at the perfect temperature.',
    pros: ['Precise heat control', 'Sleek design', 'App connectivity'],
    cons: ['Short battery life off-base', 'Hand-wash only'],
    affiliateUrl: 'https://amazon.com/',
    reviewDate: '2024-03-10',
  }
];
