const ORDERS_KEY = 'restaurant_qr_orders';

export function getStoredOrders() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order) {
  const orders = getStoredOrders();
  const newOrder = {
    id: Date.now().toString(),
    tableNumber: order.tableNumber,
    items: order.items,
    total: order.total,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  orders.unshift(newOrder);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  return newOrder;
}

export function updateOrderStatus(orderId, status) {
  const orders = getStoredOrders();
  const index = orders.findIndex((o) => o.id === orderId);
  if (index === -1) return null;
  orders[index].status = status;
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  return orders[index];
}
