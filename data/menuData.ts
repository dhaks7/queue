import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  // South Indian
  {
    id: '1',
    name: 'Masala Dosa',
    category: 'South Indian',
    price: 80,
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Crispy golden dosa with spicy potato filling, served with sambar and chutney',
    availability: { startTime: '08:00', endTime: '22:00' },
    stock: 25,
    isAvailable: true,
    rating: 4.5,
    prepTime: 8
  },
  {
    id: '2',
    name: 'Idli Sambhar',
    category: 'South Indian',
    price: 60,
    image: 'https://images.pexels.com/photos/7625134/pexels-photo-7625134.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Soft steamed idlis served with hot sambhar and coconut chutney',
    availability: { startTime: '08:00', endTime: '11:00' },
    stock: 30,
    isAvailable: true,
    rating: 4.3,
    prepTime: 5
  },
  {
    id: '3',
    name: 'Rava Upma',
    category: 'South Indian',
    price: 45,
    image: 'https://images.pexels.com/photos/8969206/pexels-photo-8969206.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Traditional semolina upma with vegetables and aromatic spices',
    availability: { startTime: '08:00', endTime: '11:00' },
    stock: 20,
    isAvailable: true,
    rating: 4.1,
    prepTime: 6
  },

  // North Indian
  {
    id: '4',
    name: 'Paneer Butter Masala',
    category: 'North Indian',
    price: 120,
    image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Rich and creamy paneer curry with naan or rice',
    availability: { startTime: '12:00', endTime: '22:00' },
    stock: 15,
    isAvailable: true,
    rating: 4.6,
    prepTime: 12
  },
  {
    id: '5',
    name: 'Chicken Biryani',
    category: 'North Indian',
    price: 160,
    image: 'https://images.pexels.com/photos/11786715/pexels-photo-11786715.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Aromatic basmati rice with tender chicken and authentic spices',
    availability: { startTime: '12:00', endTime: '22:00' },
    stock: 20,
    isAvailable: true,
    rating: 4.8,
    prepTime: 15
  },

  // Snacks
  {
    id: '6',
    name: 'Samosa',
    category: 'Snacks',
    price: 25,
    image: 'https://images.pexels.com/photos/15798885/pexels-photo-15798885.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Crispy triangular pastry filled with spiced potatoes',
    availability: { startTime: '15:00', endTime: '22:00' },
    stock: 40,
    isAvailable: true,
    rating: 4.2,
    prepTime: 3
  },
  {
    id: '7',
    name: 'Pav Bhaji',
    category: 'Snacks',
    price: 70,
    image: 'https://images.pexels.com/photos/4449068/pexels-photo-4449068.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Spicy mixed vegetable curry served with buttered bread rolls',
    availability: { startTime: '15:00', endTime: '22:00' },
    stock: 18,
    isAvailable: true,
    rating: 4.4,
    prepTime: 8
  },

  // Juices
  {
    id: '8',
    name: 'Fresh Orange Juice',
    category: 'Juices',
    price: 35,
    image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Freshly squeezed orange juice packed with vitamin C',
    availability: { startTime: '08:00', endTime: '22:00' },
    stock: 25,
    isAvailable: true,
    rating: 4.3,
    prepTime: 2
  },
  {
    id: '9',
    name: 'Mango Lassi',
    category: 'Juices',
    price: 50,
    image: 'https://images.pexels.com/photos/1405843/pexels-photo-1405843.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Creamy yogurt-based drink with fresh mango pulp',
    availability: { startTime: '10:00', endTime: '22:00' },
    stock: 20,
    isAvailable: true,
    rating: 4.5,
    prepTime: 3
  },

  // Ice Creams
  {
    id: '10',
    name: 'Vanilla Ice Cream',
    category: 'Ice Creams',
    price: 40,
    image: 'https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Classic vanilla ice cream made with real vanilla beans',
    availability: { startTime: '12:00', endTime: '22:00' },
    stock: 30,
    isAvailable: true,
    rating: 4.1,
    prepTime: 1
  },

  // Desserts
  {
    id: '11',
    name: 'Gulab Jamun',
    category: 'Desserts',
    price: 45,
    image: 'https://images.pexels.com/photos/4449069/pexels-photo-4449069.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Soft milk dumplings soaked in aromatic sugar syrup',
    availability: { startTime: '12:00', endTime: '22:00' },
    stock: 25,
    isAvailable: true,
    rating: 4.4,
    prepTime: 2
  }
];