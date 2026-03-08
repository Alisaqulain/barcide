'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getStoredOrders, updateOrderStatus } from '@/lib/orders';

export default function AdminPage() {
  const [orders, setOrders] = useState([]);

  const loadOrders = () => {
    setOrders(getStoredOrders());
  };

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = (orderId, status) => {
    updateOrderStatus(orderId, status);
    loadOrders();
  };

  return (
    <div className="min-h-screen bg-charcoal text-cream">
      <header className="border-b border-gold/30 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="font-display text-2xl font-semibold">Admin · Incoming Orders</h1>
          <div className="flex items-center gap-4">
            <button
              onClick={loadOrders}
              className="text-sm text-gold hover:underline"
            >
              Refresh
            </button>
            <Link href="/" className="text-sm text-cream/80 hover:text-gold">
              Back to site
            </Link>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8">
        {orders.length === 0 ? (
          <p className="text-cream/70 text-center py-12">No orders yet.</p>
        ) : (
          <ul className="space-y-6">
            {orders.map((order) => (
              <li
                key={order.id}
                className="bg-white/5 border border-gold/20 rounded-lg p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-gold font-semibold">Table {order.tableNumber}</span>
                  <span className="text-cream/80 text-sm">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="bg-charcoal border border-gold/40 text-cream rounded px-2 py-1 text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="preparing">Preparing</option>
                    <option value="ready">Ready</option>
                    <option value="served">Served</option>
                  </select>
                </div>
                <ul className="space-y-1 mb-3 text-cream/90 text-sm">
                  {order.items.map((item, i) => (
                    <li key={i}>
                      {item.name} × {item.quantity} — ₹{item.price * item.quantity}
                    </li>
                  ))}
                </ul>
                <p className="text-gold font-semibold">Total: ₹{order.total}</p>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
