import { MenuItem } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  { id: 1, name: 'Classic Burger', price: 149, category: 'meals', description: 'Juicy beef patty with fresh veggies', image: '🍔', prepTime: 15, popular: true },
  { id: 2, name: 'Margherita Pizza', price: 249, category: 'meals', description: 'Fresh tomatoes, mozzarella & basil', image: '🍕', prepTime: 20, popular: true },
  { id: 3, name: 'Chicken Biryani', price: 199, category: 'meals', description: 'Aromatic basmati rice with tender chicken', image: '🍛', prepTime: 25, popular: true },
  { id: 4, name: 'Paneer Tikka', price: 179, category: 'meals', description: 'Grilled cottage cheese with spices', image: '🧀', prepTime: 18 },
  { id: 5, name: 'French Fries', price: 89, category: 'snacks', description: 'Crispy golden fries with seasoning', image: '🍟', prepTime: 10 },
  { id: 6, name: 'Samosa (2 pcs)', price: 49, category: 'snacks', description: 'Crispy pastry with spiced filling', image: '🥟', prepTime: 8 },
  { id: 7, name: 'Spring Rolls', price: 99, category: 'snacks', description: 'Crunchy rolls with veggie filling', image: '🌯', prepTime: 12 },
  { id: 8, name: 'Nachos Supreme', price: 129, category: 'snacks', description: 'Loaded nachos with cheese & salsa', image: '🌮', prepTime: 10 },
  { id: 9, name: 'Cold Coffee', price: 79, category: 'drinks', description: 'Refreshing iced coffee blend', image: '☕', prepTime: 5 },
  { id: 10, name: 'Mango Lassi', price: 69, category: 'drinks', description: 'Creamy yogurt mango smoothie', image: '🥭', prepTime: 5 },
  { id: 11, name: 'Fresh Lime Soda', price: 49, category: 'drinks', description: 'Tangy lime with soda water', image: '🍋', prepTime: 3 },
  { id: 12, name: 'Chocolate Shake', price: 99, category: 'drinks', description: 'Rich chocolate milkshake', image: '🍫', prepTime: 5 },
  { id: 13, name: 'Gulab Jamun', price: 59, category: 'desserts', description: 'Sweet milk dumplings in syrup', image: '🍩', prepTime: 5 },
  { id: 14, name: 'Ice Cream Sundae', price: 119, category: 'desserts', description: 'Vanilla ice cream with toppings', image: '🍨', prepTime: 5 },
  { id: 15, name: 'Brownie', price: 89, category: 'desserts', description: 'Warm chocolate brownie', image: '🍫', prepTime: 8 },
  { id: 16, name: 'Fruit Salad', price: 79, category: 'desserts', description: 'Fresh seasonal fruits', image: '🍇', prepTime: 5 }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Items', icon: '🍽️' },
  { id: 'meals', name: 'Meals', icon: '🍛' },
  { id: 'snacks', name: 'Snacks', icon: '🍟' },
  { id: 'drinks', name: 'Drinks', icon: '🥤' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' }
];

export const CANTEEN_DEFAULT_CONFIG = {
  name: 'Canteen Flow',
  welcomeMessage: 'Welcome! Scan QR to order delicious food',
  footerText: 'Made with ❤️ for a great dining experience'
};
