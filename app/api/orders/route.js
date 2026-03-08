import { NextResponse } from 'next/server';
import { getAllOrders, addOrder } from '@/lib/ordersStore';

export async function GET() {
  try {
    const orders = getAllOrders();
    return NextResponse.json(orders);
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { tableNumber, items, total } = body;
    if (!tableNumber || !Array.isArray(items) || items.length === 0 || typeof total !== 'number') {
      return NextResponse.json(
        { error: 'Invalid order: tableNumber, items (non-empty), and total required' },
        { status: 400 }
      );
    }
    const order = addOrder({ tableNumber, items, total });
    return NextResponse.json(order);
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
