import { mongoService } from '@/services/mongodb';

export async function GET(request: Request) {
  try {
    await mongoService.connect();
    
    const queueStatus = await mongoService.getCurrentQueueStatus();
    
    if (!queueStatus) {
      // Initialize queue if doesn't exist
      await mongoService.updateQueueStatus();
      const newStatus = await mongoService.getCurrentQueueStatus();
      return new Response(JSON.stringify(newStatus), {
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    return new Response(JSON.stringify(queueStatus), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error fetching queue status:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch queue status' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function POST(request: Request) {
  try {
    await mongoService.connect();
    
    await mongoService.updateQueueStatus();
    const queueStatus = await mongoService.getCurrentQueueStatus();
    
    return new Response(JSON.stringify({
      success: true,
      queueStatus,
      message: 'Queue status updated'
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error updating queue status:', error);
    return new Response(JSON.stringify({ error: 'Failed to update queue status' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}