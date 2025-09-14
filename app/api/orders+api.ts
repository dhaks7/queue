import { mongoService } from '@/services/mongodb';
import { notificationService } from '@/services/notifications';

export async function GET(request: Request) {
  try {
    await mongoService.connect();

    const url = new URL(request.url);
    const status = url.searchParams.get('status');
    const userId = url.searchParams.get('userId');

    let orders;

    if (userId) {
      orders = await mongoService.getUserOrders(userId);
    } else if (status) {
      orders = await mongoService.getOrdersByStatus(status as any);
    } else {
      // Return all pending, preparing, and ready orders for staff dashboard
      const pending = await mongoService.getOrdersByStatus('pending');
      const preparing = await mongoService.getOrdersByStatus('preparing');
      const ready = await mongoService.getOrdersByStatus('ready');
      orders = { pending, preparing, ready };
    }

    return new Response(JSON.stringify(orders), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error fetching orders:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch orders' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function POST(request: Request) {
  try {
    await mongoService.connect();

    const orderData = await request.json();
    const {
      customerName,
      customerPhone,
      department,
      items,
      totalAmount,
      paymentId
    } = orderData;

    // Create user if doesn't exist
    let user = await mongoService.getUserByPhone(customerPhone);
    if (!user) {
      const userId = await mongoService.createUser({
        name: customerName,
        email: '', // Can be added later
        phone: customerPhone,
        department
      });
      user = {
        _id: userId,
        name: customerName,
        phone: customerPhone,
        department
      } as any;
    }

    // Create order
    const { orderId, tokenNumber } = await mongoService.createOrder({
      userId: user._id!,
      customerName,
      customerPhone,
      department,
      items,
      totalAmount,
      status: 'pending',
      paymentStatus: 'completed', // Assuming payment is completed
      paymentId
    });

    // Send confirmation notifications
    await notificationService.sendPaymentConfirmation(orderId, totalAmount, customerPhone);

    return new Response(JSON.stringify({
      success: true,
      orderId,
      tokenNumber,
      message: 'Order placed successfully!'
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error creating order:', error);
    return new Response(JSON.stringify({ error: 'Failed to create order' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function PUT(request: Request) {
  try {
    await mongoService.connect();

    const { orderId, status } = await request.json();

    const success = await mongoService.updateOrderStatus(orderId, status);

    if (success && status === 'ready') {
      // Get order details to send notification
      const order = await mongoService.getOrderByTokenNumber(parseInt(orderId, 10));
      if (order) {
        await notificationService.sendOrderReadyNotification(order.tokenNumber, order.customerPhone);
      }
    }

    return new Response(JSON.stringify({
      success,
      message: success ? 'Order status updated' : 'Failed to update order'
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error updating order:', error);
    return new Response(JSON.stringify({ error: 'Failed to update order' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
