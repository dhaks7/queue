import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  // South Indian
  {
    id: 'si-1',
    name: 'Masala Dosa',
    category: 'South Indian',
    price: 45,
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Crispy dosa with spiced potato filling',
    availability: { startTime: '08:00', endTime: '11:00' },
    inStock: true,
    prepTime: 8
  },
  {
    id: 'si-2',
    name: 'Idli Sambar',
    category: 'South Indian',
    price: 35,
    image: 'https://images.pexels.com/photos/12737581/pexels-photo-12737581.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Steamed rice cakes with sambar and chutney',
    availability: { startTime: '08:00', endTime: '11:00' },
    inStock: true,
    prepTime: 5
  },
  {
    id: 'si-3',
    name: 'Vada Sambar',
    category: 'South Indian',
    price: 40,
    image: 'https://images.pexels.com/photos/6419736/pexels-photo-6419736.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Fried lentil donuts with sambar',
    availability: { startTime: '08:00', endTime: '11:00' },
    inStock: false,
    prepTime: 6
  },

  // North Indian
  {
    id: 'ni-1',
    name: 'Paneer Butter Masala',
    category: 'North Indian',
    price: 85,
    image: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Rich paneer curry with butter and cream',
    availability: { startTime: '12:00', endTime: '15:00' },
    inStock: true,
    prepTime: 12
  },
  {
    id: 'ni-2',
    name: 'Dal Tadka',
    category: 'North Indian',
    price: 50,
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Yellow lentils with aromatic tempering',
    availability: { startTime: '12:00', endTime: '15:00' },
    inStock: true,
    prepTime: 8
  },
  {
    id: 'ni-3',
    name: 'Butter Naan',
    category: 'North Indian',
    price: 25,
    image: 'https://images.pexels.com/photos/5639239/pexels-photo-5639239.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Soft bread with butter',
    availability: { startTime: '12:00', endTime: '15:00' },
    inStock: true,
    prepTime: 4
  },

  // Snacks
  {
    id: 's-1',
    name: 'Samosa',
    category: 'Snacks',
    price: 20,
    image: 'https://images.pexels.com/photos/6419716/pexels-photo-6419716.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Crispy fried pastry with spiced filling',
    availability: { startTime: '15:00', endTime: '18:00' },
    inStock: true,
    prepTime: 3
  },
  {
    id: 's-2',
    name: 'Pav Bhaji',
    category: 'Snacks',
    price: 55,
    image: 'https://images.pexels.com/photos/4449068/pexels-photo-4449068.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Spiced vegetable curry with bread rolls',
    availability: { startTime: '15:00', endTime: '18:00' },
    inStock: true,
    prepTime: 10
  },

  // Juices
  {
    id: 'j-1',
    name: 'Fresh Orange Juice',
    category: 'Juices',
    price: 30,
    image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Freshly squeezed orange juice',
    availability: { startTime: '09:00', endTime: '17:00' },
    inStock: true,
    prepTime: 2
  },
  {
    id: 'j-2',
    name: 'Mango Lassi',
    category: 'Juices',
    price: 35,
    image: 'https://images.pexels.com/photos/4019752/pexels-photo-4019752.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Sweet yogurt drink with mango',
    availability: { startTime: '09:00', endTime: '17:00' },
    inStock: true,
    prepTime: 3
  },

  // Ice Creams
  {
    id: 'ic-1',
    name: 'Vanilla Ice Cream',
    category: 'Ice Creams',
    price: 25,
    image: 'https://images.pexels.com/photos/1362534/pexels-photo-1362534.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Classic vanilla flavor',
    availability: { startTime: '11:00', endTime: '18:00' },
    inStock: true,
    prepTime: 1
  },
  {
    id: 'ic-2',
    name: 'Chocolate Sundae',
    category: 'Ice Creams',
    price: 45,
    image: 'https://images.pexels.com/photos/1362534/pexels-photo-1362534.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Chocolate ice cream with toppings',
    availability: { startTime: '11:00', endTime: '18:00' },
    inStock: true,
    prepTime: 2
  },

  // Desserts
  {
    id: 'd-1',
    name: 'Gulab Jamun',
    category: 'Desserts',
    price: 30,
    image: 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Sweet milk dumplings in sugar syrup',
    availability: { startTime: '12:00', endTime: '18:00' },
    inStock: true,
    prepTime: 2
  }
];