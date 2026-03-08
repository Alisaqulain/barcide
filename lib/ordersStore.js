// Server-side order storage. In-memory for development.
// For production on Vercel, set KV_REST_API_URL and KV_REST_API_TOKEN (Vercel KV) for persistence.

let orders = [];

export function getAllOrders() {
  return [...orders];
}

export function addOrder(order) {
  const newOrder = {
    id: Date.now().toString(),
    tableNumber: String(order.tableNumber),
    items: order.items,
    total: order.total,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  orders.unshift(newOrder);
  return newOrder;
}

export function updateOrderStatus(orderId, status) {
  const index = orders.findIndex((o) => o.id === orderId);
  if (index === -1) return null;
  orders[index].status = status;
  orders[index].updatedAt = new Date().toISOString();
  return orders[index];
}

export function getOrderById(orderId) {
  return orders.find((o) => o.id === orderId) || null;
}
