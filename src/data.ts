import { Product } from './types';

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Serena Floral Midi Dress',
    price: 350000,
    image: 'https://images.unsplash.com/photo-1572804013309-84a8f14445e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Dress',
    isNew: true,
  },
  {
    id: 'p2',
    name: 'Aria Knit Crop Top',
    price: 185000,
    image: 'https://images.unsplash.com/photo-1434389678369-13e45cb4016b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Top',
  },
  {
    id: 'p3',
    name: 'Luna Oversized Blazer',
    price: 450000,
    originalPrice: 550000,
    image: 'https://images.unsplash.com/photo-1591047139829-19ffff0b0e5bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Outerwear',
  },
  {
    id: 'p4',
    name: 'Chloe Pleated Skirt',
    price: 220000,
    image: 'https://images.unsplash.com/photo-1583496661160-c588c443c982?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Bottoms',
  },
  {
    id: 'p5',
    name: 'Bella Silk Camisole',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Top',
    isNew: true,
  },
  {
    id: 'p6',
    name: 'Freya Wide Leg Pants',
    price: 280000,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Bottoms',
  },
  {
    id: 'p7',
    name: 'Stella Denim Jacket',
    price: 395000,
    image: 'https://images.unsplash.com/photo-1523205565259-22a30bbdc658?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Outerwear',
  },
  {
    id: 'p8',
    name: 'Maya Wrap Dress',
    price: 310000,
    originalPrice: 400000,
    image: 'https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Dress',
  }
];

export const formatIDR = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
};
