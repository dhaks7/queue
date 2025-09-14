// API service for backend communication
const API_BASE_URL = 'http://localhost:3000/api'; // Change this to your backend URL

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface Order {
  _id: string;
  tokenNumber: string;
  customerName: string;
  department: string;
  phone: string;
  items: Array<{
    itemId: string;
    name: string;
    quantity: number;
    price: number;
    customizations?: string[];
  }>;
  totalAmount: number;
  paymentStatus: 'pending' | 'completed' | 'failed';
  orderStatus: 'pending' | 'preparing' | 'ready' | 'served';
  orderTime: Date;
  estimatedTime: number;
  receipt?: {
    paymentId: string;
    receiptUrl: string;
  };
}

export interface MenuItem {
  _id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  available: boolean;
  description?: string;
  customizations?: string[];
}

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();
      
      if (!response.ok) {
        return { success: false, error: data.message || 'Something went wrong' };
      }

      return { success: true, data };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Network error' 
      };
    }
  }

  // Menu APIs
  async getMenuItems(): Promise<ApiResponse<MenuItem[]>> {
    return this.request<MenuItem[]>('/menu');
  }

  async getMenuByCategory(category: string): Promise<ApiResponse<MenuItem[]>> {
    return this.request<MenuItem[]>(`/menu/category/${category}`);
  }

  async updateMenuItemAvailability(itemId: string, available: boolean): Promise<ApiResponse<MenuItem>> {
    return this.request<MenuItem>(`/menu/${itemId}/availability`, {
      method: 'PATCH',
      body: JSON.stringify({ available }),
    });
  }

  // Order APIs
  async createOrder(orderData: {
    customerName: string;
    department: string;
    phone: string;
    items: Array<{
      itemId: string;
      quantity: number;
      customizations?: string[];
    }>;
  }): Promise<ApiResponse<Order>> {
    return this.request<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrders(): Promise<ApiResponse<Order[]>> {
    return this.request<Order[]>('/orders');
  }

  async getOrdersByStatus(status: string): Promise<ApiResponse<Order[]>> {
    return this.request<Order[]>(`/orders/status/${status}`);
  }

  async updateOrderStatus(orderId: string, status: string): Promise<ApiResponse<Order>> {
    return this.request<Order>(`/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  async getOrderByToken(tokenNumber: string): Promise<ApiResponse<Order>> {
    return this.request<Order>(`/orders/token/${tokenNumber}`);
  }

  // Payment APIs
  async processPayment(orderId: string, paymentData: {
    amount: number;
    paymentMethod: string;
  }): Promise<ApiResponse<{ paymentId: string; receiptUrl: string }>> {
    return this.request(`/payments/process`, {
      method: 'POST',
      body: JSON.stringify({ orderId, ...paymentData }),
    });
  }

  async getPaymentStatus(paymentId: string): Promise<ApiResponse<{ status: string }>> {
    return this.request(`/payments/${paymentId}/status`);
  }

  // Analytics APIs
  async getAnalytics(period: 'today' | 'week' | 'month' = 'today'): Promise<ApiResponse<{
    totalOrders: number;
    totalRevenue: number;
    averageWaitTime: number;
    popularItems: Array<{ name: string; count: number }>;
    peakHours: Array<{ hour: string; orders: number }>;
  }>> {
    return this.request(`/analytics?period=${period}`);
  }

  // Queue APIs
  async getQueueStatus(): Promise<ApiResponse<{
    currentServing: string;
    totalInQueue: number;
    estimatedWaitTime: number;
    queue: Order[];
  }>> {
    return this.request('/queue/status');
  }

  async callNextToken(): Promise<ApiResponse<{ nextToken: string }>> {
    return this.request('/queue/next', { method: 'POST' });
  }

  // Notification APIs
  async sendNotification(orderId: string, message: string): Promise<ApiResponse<{ sent: boolean }>> {
    return this.request('/notifications/send', {
      method: 'POST',
      body: JSON.stringify({ orderId, message }),
    });
  }
}

export const apiService = new ApiService();

// Helper functions for real-time updates
export const subscribeToOrderUpdates = (callback: (order: Order) => void) => {
  // This would typically use WebSocket or Server-Sent Events
  // For now, we'll simulate with polling
  const interval = setInterval(async () => {
    const response = await apiService.getOrders();
    if (response.success && response.data) {
      response.data.forEach(callback);
    }
  }, 5000); // Poll every 5 seconds

  return () => clearInterval(interval);
};

export const subscribeToQueueUpdates = (callback: (queue: any) => void) => {
  const interval = setInterval(async () => {
    const response = await apiService.getQueueStatus();
    if (response.success && response.data) {
      callback(response.data);
    }
  }, 3000); // Poll every 3 seconds

  return () => clearInterval(interval);
};