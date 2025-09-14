import { Alert, Platform } from 'react-native';
// Note: For production, you would use expo-notifications or react-native-push-notification

interface NotificationData {
  title: string;
  message: string;
  data?: any;
}

class NotificationService {
  private static instance: NotificationService;
  private notifications: NotificationData[] = [];

  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  // Initialize notification permissions and setup
  async initialize() {
    if (Platform.OS === 'web') {
      // Web notifications
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        return permission === 'granted';
      }
      return false;
    }
    
    // For mobile platforms, you would use expo-notifications
    return true;
  }

  // Send local notification
  async sendLocalNotification(data: NotificationData) {
    if (Platform.OS === 'web') {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(data.title, {
          body: data.message,
          icon: '/icon.png',
          badge: '/badge.png',
        });
      } else {
        // Fallback to alert for web
        Alert.alert(data.title, data.message);
      }
    } else {
      // For mobile platforms
      Alert.alert(data.title, data.message);
    }
    
    this.notifications.push(data);
  }

  // Send order status notification
  async notifyOrderStatusChange(tokenNumber: string, status: string, estimatedTime?: number) {
    const messages = {
      pending: 'Your order has been received and is in the queue.',
      preparing: 'Your order is now being prepared by our kitchen staff.',
      ready: 'Your order is ready for pickup! Please collect it from the counter.',
      served: 'Thank you for your order! We hope you enjoyed your meal.',
    };

    const message = messages[status as keyof typeof messages] || `Order status: ${status}`;
    const title = `Order ${tokenNumber} ${status.charAt(0).toUpperCase() + status.slice(1)}`;
    
    await this.sendLocalNotification({
      title,
      message: estimatedTime ? `${message} Estimated time: ${estimatedTime} minutes.` : message,
      data: { tokenNumber, status, estimatedTime },
    });
  }

  // Send queue update notification
  async notifyQueuePosition(tokenNumber: string, position: number, estimatedWait: number) {
    await this.sendLocalNotification({
      title: `Queue Update - ${tokenNumber}`,
      message: `You are #${position} in the queue. Estimated wait: ${estimatedWait} minutes.`,
      data: { tokenNumber, position, estimatedWait },
    });
  }

  // Send payment notification
  async notifyPaymentStatus(tokenNumber: string, amount: number, status: 'success' | 'failed') {
    const title = status === 'success' ? 'Payment Successful!' : 'Payment Failed';
    const message = status === 'success' 
      ? `Payment of ₹${amount} for order ${tokenNumber} completed successfully. Your digital receipt has been sent.`
      : `Payment of ₹${amount} for order ${tokenNumber} could not be processed. Please try again.`;

    await this.sendLocalNotification({
      title,
      message,
      data: { tokenNumber, amount, status },
    });
  }

  // Send promotional notification
  async sendPromoNotification(title: string, message: string) {
    await this.sendLocalNotification({
      title,
      message,
      data: { type: 'promotion' },
    });
  }

  // Get notification history
  getNotificationHistory(): NotificationData[] {
    return this.notifications;
  }

  // Clear notification history
  clearNotifications() {
    this.notifications = [];
  }
}

export const notificationService = NotificationService.getInstance();

// Helper functions for common notification scenarios
export const notifyOrderPlaced = (tokenNumber: string, amount: number) => {
  notificationService.sendLocalNotification({
    title: 'Order Placed Successfully!',
    message: `Order ${tokenNumber} placed for ₹${amount}. You will receive updates on your order status.`,
    data: { tokenNumber, amount, type: 'order_placed' },
  });
};

export const notifyPaymentSuccess = (tokenNumber: string, amount: number, receiptUrl?: string) => {
  notificationService.notifyPaymentStatus(tokenNumber, amount, 'success');
  
  // Send receipt via SMS/Email (simulated)
  if (receiptUrl) {
    setTimeout(() => {
      notificationService.sendLocalNotification({
        title: 'Digital Receipt',
        message: `Your digital receipt for order ${tokenNumber} is ready. Check your email or SMS.`,
        data: { tokenNumber, receiptUrl, type: 'receipt' },
      });
    }, 2000);
  }
};

export const notifyEstimatedTime = (tokenNumber: string, estimatedTime: number) => {
  notificationService.sendLocalNotification({
    title: 'Order Time Update',
    message: `Your order ${tokenNumber} will be ready in approximately ${estimatedTime} minutes.`,
    data: { tokenNumber, estimatedTime, type: 'time_update' },
  });
};

export const notifyPeakHours = () => {
  notificationService.sendLocalNotification({
    title: 'Peak Hours Alert',
    message: 'The canteen is experiencing high demand. Consider ordering for a later time to avoid long waits.',
    data: { type: 'peak_hours' },
  });
};

export const notifySpecialOffer = (offer: string) => {
  notificationService.sendPromoNotification(
    'Special Offer!',
    offer
  );
};