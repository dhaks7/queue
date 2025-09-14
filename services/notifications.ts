interface NotificationService {
  sendOrderReadyNotification(tokenNumber: number, customerPhone: string): Promise<void>;
  sendQueueUpdateNotification(tokenNumber: number, position: number, estimatedTime: number): Promise<void>;
  sendPaymentConfirmation(orderId: string, amount: number, customerPhone: string): Promise<void>;
}

class LocalNotificationService implements NotificationService {
  async sendOrderReadyNotification(tokenNumber: number, customerPhone: string): Promise<void> {
    console.log(`📱 Notification sent to ${customerPhone}: Your order #${tokenNumber} is ready for pickup!`);
    
    // In a real app, you would integrate with:
    // - Firebase Cloud Messaging (FCM) for push notifications
    // - SMS service like Twilio for SMS notifications
    // - Email service for email notifications
    
    // Example implementation would look like:
    /*
    await fcm.send({
      token: userFCMToken,
      notification: {
        title: 'Order Ready!',
        body: `Your order #${tokenNumber} is ready for pickup at the canteen.`
      },
      data: {
        type: 'order_ready',
        tokenNumber: tokenNumber.toString(),
      }
    });
    
    await smsService.send({
      to: customerPhone,
      message: `🍽️ Your order #${tokenNumber} is ready! Please collect it from the canteen counter.`
    });
    */
  }

  async sendQueueUpdateNotification(tokenNumber: number, position: number, estimatedTime: number): Promise<void> {
    console.log(`📱 Queue update for token #${tokenNumber}: Position ${position}, estimated ${estimatedTime} minutes`);
    
    // Similar implementation as above for queue updates
  }

  async sendPaymentConfirmation(orderId: string, amount: number, customerPhone: string): Promise<void> {
    console.log(`💳 Payment confirmation sent to ${customerPhone}: ₹${amount} paid for order ${orderId}`);
    
    // Payment confirmation notification
  }
}

// Real-world notification service would integrate with external services
class ProductionNotificationService implements NotificationService {
  private fcmToken: string;
  private twilioClient: any; // Twilio SMS client
  private emailService: any; // Email service client

  constructor(fcmToken: string) {
    this.fcmToken = fcmToken;
    // Initialize Twilio, SendGrid, etc.
  }

  async sendOrderReadyNotification(tokenNumber: number, customerPhone: string): Promise<void> {
    try {
      // Send push notification
      await this.sendPushNotification({
        title: '🍽️ Order Ready!',
        body: `Your order #${tokenNumber} is ready for pickup at the canteen.`,
        data: {
          type: 'order_ready',
          tokenNumber: tokenNumber.toString(),
        }
      });

      // Send SMS notification
      await this.sendSMS(
        customerPhone,
        `🍽️ Your order #${tokenNumber} is ready! Please collect it from the canteen counter.`
      );
    } catch (error) {
      console.error('Failed to send order ready notification:', error);
    }
  }

  async sendQueueUpdateNotification(tokenNumber: number, position: number, estimatedTime: number): Promise<void> {
    try {
      await this.sendPushNotification({
        title: '📍 Queue Update',
        body: `Token #${tokenNumber}: You are #${position} in queue. Estimated wait: ${estimatedTime} minutes.`,
        data: {
          type: 'queue_update',
          tokenNumber: tokenNumber.toString(),
          position: position.toString(),
          estimatedTime: estimatedTime.toString(),
        }
      });
    } catch (error) {
      console.error('Failed to send queue update notification:', error);
    }
  }

  async sendPaymentConfirmation(orderId: string, amount: number, customerPhone: string): Promise<void> {
    try {
      await this.sendPushNotification({
        title: '💳 Payment Confirmed',
        body: `Payment of ₹${amount} confirmed. Your order is being prepared.`,
        data: {
          type: 'payment_confirmed',
          orderId,
          amount: amount.toString(),
        }
      });

      await this.sendSMS(
        customerPhone,
        `💳 Payment confirmed! ₹${amount} paid for your canteen order. You'll be notified when it's ready.`
      );
    } catch (error) {
      console.error('Failed to send payment confirmation:', error);
    }
  }

  private async sendPushNotification(notification: {
    title: string;
    body: string;
    data: Record<string, string>;
  }): Promise<void> {
    // Implementation would use FCM or similar service
    console.log('Push notification sent:', notification);
  }

  private async sendSMS(phoneNumber: string, message: string): Promise<void> {
    // Implementation would use Twilio or similar SMS service
    console.log(`SMS sent to ${phoneNumber}: ${message}`);
  }
}

// Export appropriate service based on environment
export const notificationService: NotificationService = 
  process.env.NODE_ENV === 'production' 
    ? new ProductionNotificationService(process.env.FCM_SERVER_KEY || '')
    : new LocalNotificationService();