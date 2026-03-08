// Client-side API for orders. Uses backend API when available, falls back to localStorage.

const API = '/api/orders';

export async function fetchOrders() {
  try {
    const res = await fetch(API);
    if (res.ok) return await res.json();
  } catch (_) {}
  return null;
}

export async function placeOrder(order) {
  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
    if (res.ok) return await res.json();
  } catch (_) {}
  return null;
}

export async function updateOrderStatus(orderId, status) {
  try {
    const res = await fetch(`${API}/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) return await res.json();
  } catch (_) {}
  return null;
}
