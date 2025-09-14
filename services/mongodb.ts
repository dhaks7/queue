import { MongoClient, Db, Collection } from 'mongodb';

interface User {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  rollNumber?: string;
  createdAt: Date;
}

interface MenuItem {
  _id?: string;
  name: string;
  price: number;
  category: string;
  availableFrom: string;
  availableTo: string;
  inStock: boolean;
  image?: string;
  description?: string;
}

interface Order {
  _id?: string;
  tokenNumber: number;
  userId: string;
  customerName: string;
  customerPhone: string;
  department: string;
  items: Array<{
    menuItemId: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  totalAmount: number;
  status: 'pending' | 'preparing' | 'ready' | 'completed';
  orderTime: Date;
  estimatedReady?: Date;
  paymentStatus: 'pending' | 'completed' | 'failed';
  paymentId?: string;
}

interface QueueStatus {
  _id?: string;
  currentToken: number;
  totalInQueue: number;
  averageWaitTime: number;
  lastUpdated: Date;
}

class MongoDBService {
  private client: MongoClient;
  private db: Db;
  private isConnected: boolean = false;

  constructor() {
    // In a real app, this would come from environment variables
    const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/canteen-queue';
    this.client = new MongoClient(connectionString);
    this.db = this.client.db('canteen-queue');
  }

  async connect(): Promise<void> {
    try {
      await this.client.connect();
      this.isConnected = true;
      console.log('Connected to MongoDB');
    } catch (error) {
      console.error('MongoDB connection error:', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (this.isConnected) {
      await this.client.close();
      this.isConnected = false;
      console.log('Disconnected from MongoDB');
    }
  }

  // User operations
  async createUser(userData: Omit<User, '_id' | 'createdAt'>): Promise<string> {
    const users: Collection<User> = this.db.collection('users');
    const user: User = {
      ...userData,
      createdAt: new Date(),
    };
    
    const result = await users.insertOne(user);
    return result.insertedId.toString();
  }

  async getUserByPhone(phone: string): Promise<User | null> {
    const users: Collection<User> = this.db.collection('users');
    return await users.findOne({ phone });
  }

  async updateUser(userId: string, updateData: Partial<User>): Promise<boolean> {
    const users: Collection<User> = this.db.collection('users');
    const result = await users.updateOne(
      { _id: userId },
      { $set: updateData }
    );
    return result.modifiedCount > 0;
  }

  // Menu operations
  async getMenuItems(category?: string): Promise<MenuItem[]> {
    const menu: Collection<MenuItem> = this.db.collection('menu');
    const filter = category && category !== 'All' ? { category } : {};
    
    return await menu.find(filter).toArray();
  }

  async addMenuItem(menuItem: Omit<MenuItem, '_id'>): Promise<string> {
    const menu: Collection<MenuItem> = this.db.collection('menu');
    const result = await menu.insertOne(menuItem);
    return result.insertedId.toString();
  }

  async updateMenuItemStock(itemId: string, inStock: boolean): Promise<boolean> {
    const menu: Collection<MenuItem> = this.db.collection('menu');
    const result = await menu.updateOne(
      { _id: itemId },
      { $set: { inStock } }
    );
    return result.modifiedCount > 0;
  }

  // Order operations
  async createOrder(orderData: Omit<Order, '_id' | 'tokenNumber' | 'orderTime'>): Promise<{ orderId: string; tokenNumber: number }> {
    const orders: Collection<Order> = this.db.collection('orders');
    
    // Generate token number
    const tokenNumber = await this.generateTokenNumber();
    
    const order: Order = {
      ...orderData,
      tokenNumber,
      orderTime: new Date(),
      estimatedReady: new Date(Date.now() + 15 * 60000), // 15 minutes from now
    };
    
    const result = await orders.insertOne(order);
    
    // Update queue status
    await this.updateQueueStatus();
    
    return {
      orderId: result.insertedId.toString(),
      tokenNumber,
    };
  }

  async getOrdersByStatus(status: Order['status']): Promise<Order[]> {
    const orders: Collection<Order> = this.db.collection('orders');
    return await orders.find({ status }).sort({ orderTime: 1 }).toArray();
  }

  async getOrderByTokenNumber(tokenNumber: number): Promise<Order | null> {
    const orders: Collection<Order> = this.db.collection('orders');
    return await orders.findOne({ tokenNumber });
  }

  async updateOrderStatus(orderId: string, status: Order['status']): Promise<boolean> {
    const orders: Collection<Order> = this.db.collection('orders');
    const result = await orders.updateOne(
      { _id: orderId },
      { $set: { status } }
    );
    
    if (result.modifiedCount > 0) {
      await this.updateQueueStatus();
    }
    
    return result.modifiedCount > 0;
  }

  async getUserOrders(userId: string, limit: number = 10): Promise<Order[]> {
    const orders: Collection<Order> = this.db.collection('orders');
    return await orders.find({ userId })
      .sort({ orderTime: -1 })
      .limit(limit)
      .toArray();
  }

  // Queue operations
  async getCurrentQueueStatus(): Promise<QueueStatus | null> {
    const queueStatus: Collection<QueueStatus> = this.db.collection('queueStatus');
    return await queueStatus.findOne({}, { sort: { lastUpdated: -1 } });
  }

  async updateQueueStatus(): Promise<void> {
    const orders: Collection<Order> = this.db.collection('orders');
    const queueStatus: Collection<QueueStatus> = this.db.collection('queueStatus');
    
    // Get current serving token (last completed order)
    const lastCompletedOrder = await orders.findOne(
      { status: 'completed' },
      { sort: { tokenNumber: -1 } }
    );
    
    const currentToken = lastCompletedOrder ? lastCompletedOrder.tokenNumber + 1 : 1;
    
    // Count pending and preparing orders
    const totalInQueue = await orders.countDocuments({
      status: { $in: ['pending', 'preparing'] }
    });
    
    // Calculate average wait time (simplified calculation)
    const averageWaitTime = Math.max(5, totalInQueue * 2); // 2 minutes per order, minimum 5 minutes
    
    const status: QueueStatus = {
      currentToken,
      totalInQueue,
      averageWaitTime,
      lastUpdated: new Date(),
    };
    
    await queueStatus.insertOne(status);
  }

  // Analytics operations
  async getDailyStats(date: Date): Promise<{
    totalOrders: number;
    totalRevenue: number;
    popularItems: Array<{ name: string; count: number }>;
    peakHour: string;
  }> {
    const orders: Collection<Order> = this.db.collection('orders');
    
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    // Total orders and revenue
    const dailyOrders = await orders.find({
      orderTime: { $gte: startOfDay, $lte: endOfDay },
      paymentStatus: 'completed'
    }).toArray();
    
    const totalOrders = dailyOrders.length;
    const totalRevenue = dailyOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    
    // Popular items
    const itemCounts: { [key: string]: number } = {};
    dailyOrders.forEach(order => {
      order.items.forEach(item => {
        itemCounts[item.name] = (itemCounts[item.name] || 0) + item.quantity;
      });
    });
    
    const popularItems = Object.entries(itemCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    
    // Peak hour (simplified)
    const hourCounts: { [key: number]: number } = {};
    dailyOrders.forEach(order => {
      const hour = order.orderTime.getHours();
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    });
    
    const peakHourNum = Object.entries(hourCounts)
      .reduce((max, [hour, count]) => count > max[1] ? [hour, count] : max, ['0', 0])[0];
    
    const peakHour = `${peakHourNum}:00 - ${parseInt(peakHourNum) + 1}:00`;
    
    return {
      totalOrders,
      totalRevenue,
      popularItems,
      peakHour,
    };
  }

  // Utility methods
  private async generateTokenNumber(): Promise<number> {
    const orders: Collection<Order> = this.db.collection('orders');
    
    // Get the highest token number from today's orders
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastOrder = await orders.findOne(
      { orderTime: { $gte: today } },
      { sort: { tokenNumber: -1 } }
    );
    
    return lastOrder ? lastOrder.tokenNumber + 1 : 1;
  }

  async updatePaymentStatus(orderId: string, paymentStatus: Order['paymentStatus'], paymentId?: string): Promise<boolean> {
    const orders: Collection<Order> = this.db.collection('orders');
    const updateData: Partial<Order> = { paymentStatus };
    
    if (paymentId) {
      updateData.paymentId = paymentId;
    }
    
    const result = await orders.updateOne(
      { _id: orderId },
      { $set: updateData }
    );
    
    return result.modifiedCount > 0;
  }
}

export const mongoService = new MongoDBService();
export type { User, MenuItem, Order, QueueStatus };