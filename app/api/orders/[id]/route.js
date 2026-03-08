import { NextResponse } from 'next/server';
import { updateOrderStatus, getOrderById } from '@/lib/ordersStore';

const VALID_STATUSES = ['pending', 'preparing', 'ready', 'served'];

export async function PATCH(request, { params }) {
  try {
    const id = params.id;
    const body = await request.json();
    const { status } = body;
    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: `Status must be one of: ${VALID_STATUSES.join(', ')}` },
        { status: 400 }
      );
    }
    const order = updateOrderStatus(id, status);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    return NextResponse.json(order);
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}

export async function GET(request, { params }) {
  try {
    const order = getOrderById(params.id);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    return NextResponse.json(order);
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch order' }, { status: 500 });
  }
}
