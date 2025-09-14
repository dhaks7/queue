export interface MenuItem {
  id: string;
  name: string;
  category: 'South Indian' | 'North Indian' | 'Snacks' | 'Juices' | 'Ice Creams' | 'Desserts';
  price: number;
  image: string;
  description: string;
  availability: {
    startTime: string;
    endTime: string;
  };
  inStock: boolean;
  prepTime: number; // in minutes
}

export interface CartItem extends MenuItem {
  quantity: number;
  customization?: string;
}

export interface Student {
  name: string;
  department: string;
  rollNumber?: string;
}

export interface Order {
  id: string;
  tokenNumber: number;
  student: Student;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'served';
  paymentStatus: 'pending' | 'completed' | 'failed';
  createdAt: Date;
  estimatedTime?: number;
  receipt?: Receipt;
}

export interface Receipt {
  orderId: string;
  tokenNumber: number;
  studentName: string;
  department: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  timestamp: Date;
}