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
  stock: number;
  isAvailable: boolean;
  rating: number;
  prepTime: number; // in minutes
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
  customization?: string;
  subtotal: number;
}

export interface Order {
  id: string;
  tokenNumber: number;
  customerName: string;
  department: string;
  email: string;
  phone: string;
  items: OrderItem[];
  total: number;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Served';
  paymentId: string;
  timestamp: Date;
  estimatedTime: number;
  queuePosition: number;
}

export interface QueueStats {
  totalInQueue: number;
  currentlyServing: number;
  averageWaitTime: number;
  efficiency: number;
}

export interface DashboardStats {
  totalOrders: number;
  revenue: number;
  avgWaitTime: number;
  satisfaction: number;
}

export interface UserProfile {
  name: string;
  email: string;
  studentId: string;
  department: string;
  totalOrders: number;
  avgRating: number;
  totalSpent: number;
  recentOrders: Order[];
}