
import { Restaurant } from '../types';

export const CATEGORIES = ['All', 'Burgers', 'Sushi', 'Pizza', 'Salads', 'Desserts', 'Italian'];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'r1',
    name: 'Burger Haven',
    rating: 4.8,
    deliveryTime: '20-30 min',
    cuisine: 'American • Burgers',
    image: 'https://picsum.photos/seed/burger/800/600',
    menu: [
      { id: 'm1', name: 'Signature Truffle Burger', description: 'Wagyu beef, black truffle aioli, swiss cheese', price: 16.99, image: 'https://picsum.photos/seed/m1/400/300', category: 'Burgers', calories: 850 },
      { id: 'm2', name: 'Classic Cheeseburger', description: 'Angus beef, cheddar, secret sauce', price: 12.99, image: 'https://picsum.photos/seed/m2/400/300', category: 'Burgers', calories: 650 },
      { id: 'm3', name: 'Sweet Potato Fries', description: 'Crispy and seasoned with sea salt', price: 5.99, image: 'https://picsum.photos/seed/m3/400/300', category: 'Sides', calories: 300 },
    ]
  },
  {
    id: 'r2',
    name: 'Sushi Zen',
    rating: 4.9,
    deliveryTime: '30-45 min',
    cuisine: 'Japanese • Sushi',
    image: 'https://picsum.photos/seed/sushi/800/600',
    menu: [
      { id: 'm4', name: 'Dragon Roll', description: 'Eel, cucumber, topped with avocado', price: 18.50, image: 'https://picsum.photos/seed/m4/400/300', category: 'Sushi', calories: 420 },
      { id: 'm5', name: 'Salmon Nigiri Set', description: '6 pieces of fresh Atlantic salmon', price: 14.00, image: 'https://picsum.photos/seed/m5/400/300', category: 'Sushi', calories: 350 },
      { id: 'm6', name: 'Miso Soup', description: 'Traditional dashi broth with tofu', price: 4.50, image: 'https://picsum.photos/seed/m6/400/300', category: 'Sides', calories: 80 },
    ]
  },
  {
    id: 'r3',
    name: 'Pasta Bella',
    rating: 4.7,
    deliveryTime: '25-40 min',
    cuisine: 'Italian • Pasta',
    image: 'https://picsum.photos/seed/pasta/800/600',
    menu: [
      { id: 'm7', name: 'Truffle Carbonara', description: 'Fresh fettuccine, guanciale, pecorino', price: 21.00, image: 'https://picsum.photos/seed/m7/400/300', category: 'Italian', calories: 920 },
      { id: 'm8', name: 'Margherita Pizza', description: 'San Marzano tomatoes, fresh mozzarella', price: 15.50, image: 'https://picsum.photos/seed/m8/400/300', category: 'Pizza', calories: 1100 },
    ]
  },
  {
    id: 'r4',
    name: 'Green Leaf',
    rating: 4.6,
    deliveryTime: '15-25 min',
    cuisine: 'Healthy • Salads',
    image: 'https://picsum.photos/seed/salad/800/600',
    menu: [
      { id: 'm9', name: 'Quinoa Power Bowl', description: 'Kale, roasted chickpeas, tahini dressing', price: 13.50, image: 'https://picsum.photos/seed/m9/400/300', category: 'Salads', calories: 480 },
      { id: 'm10', name: 'Avocado Toast', description: 'Sourdough, radish, chili flakes', price: 11.00, image: 'https://picsum.photos/seed/m10/400/300', category: 'Healthy', calories: 550 },
    ]
  }
];
