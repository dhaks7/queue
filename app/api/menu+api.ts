import { mongoService } from '@/services/mongodb';

export async function GET(request: Request) {
  try {
    await mongoService.connect();
    
    const url = new URL(request.url);
    const category = url.searchParams.get('category');
    
    const menuItems = await mongoService.getMenuItems(category || undefined);
    
    return new Response(JSON.stringify(menuItems), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error fetching menu:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch menu' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function POST(request: Request) {
  try {
    await mongoService.connect();
    
    const menuItem = await request.json();
    const itemId = await mongoService.addMenuItem(menuItem);
    
    return new Response(JSON.stringify({
      success: true,
      itemId,
      message: 'Menu item added successfully!'
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error adding menu item:', error);
    return new Response(JSON.stringify({ error: 'Failed to add menu item' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function PUT(request: Request) {
  try {
    await mongoService.connect();
    
    const { itemId, inStock } = await request.json();
    const success = await mongoService.updateMenuItemStock(itemId, inStock);
    
    return new Response(JSON.stringify({
      success,
      message: success ? 'Stock updated successfully' : 'Failed to update stock'
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error updating stock:', error);
    return new Response(JSON.stringify({ error: 'Failed to update stock' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}