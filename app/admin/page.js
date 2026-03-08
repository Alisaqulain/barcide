'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getStoredOrders, updateOrderStatus } from '@/lib/orders';
import QRCodeCard from '@/components/QRCodeCard';

const DEFAULT_BASE_URL = typeof process !== 'undefined' && process.env.NEXT_PUBLIC_APP_URL
  ? process.env.NEXT_PUBLIC_APP_URL
  : 'https://barcide.vercel.app';
const MAX_TABLES = 20;

export default function AdminPage() {
  const [orders, setOrders] = useState([]);
  const [baseUrl, setBaseUrl] = useState(DEFAULT_BASE_URL);
  const [tableCount, setTableCount] = useState(10);
  const [activeTab, setActiveTab] = useState('orders');

  // Keep base URL as production so downloaded QR codes open correctly when scanned on mobile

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

  const menuUrl = (table) => {
    const url = new URL('/menu', baseUrl);
    if (table) url.searchParams.set('table', String(table));
    return url.toString();
  };

  return (
    <div className="min-h-screen bg-charcoal text-cream">
      <header className="border-b border-gold/30 px-4 py-4">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-display text-2xl font-semibold">Admin · La Maison</h1>
          <div className="flex items-center gap-4">
            <button
              onClick={loadOrders}
              className="text-sm text-gold hover:underline"
            >
              Refresh orders
            </button>
            <Link href="/" className="text-sm text-cream/80 hover:text-gold">
              Back to site
            </Link>
          </div>
        </div>
        <div className="max-w-4xl mx-auto mt-3 flex gap-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-1.5 rounded text-sm font-medium ${activeTab === 'orders' ? 'bg-gold text-charcoal' : 'bg-white/10 text-cream/80 hover:text-cream'}`}
          >
            Incoming Orders
          </button>
          <button
            onClick={() => setActiveTab('barcodes')}
            className={`px-3 py-1.5 rounded text-sm font-medium ${activeTab === 'barcodes' ? 'bg-gold text-charcoal' : 'bg-white/10 text-cream/80 hover:text-cream'}`}
          >
            Table QR Codes
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {activeTab === 'orders' && (
          <>
            {orders.length === 0 ? (
              <p className="text-cream/70 text-center py-12">No orders yet. Orders from /menu and /menu?table=X appear here.</p>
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
          </>
        )}

        {activeTab === 'barcodes' && (
          <div className="space-y-8">
            <p className="text-cream/80 text-sm">
              Scan the <strong className="text-gold">Main Menu</strong> QR to open the menu. Scan a <strong className="text-gold">Table</strong> QR so orders are sent as that table and show here.
            </p>
            <p className="text-gold/90 text-sm bg-gold/10 border border-gold/30 rounded-lg px-3 py-2">
              Use Base URL <strong>https://barcide.vercel.app</strong> so when guests scan with their phone the menu opens correctly. Download each QR and print for your tables.
            </p>
            <div className="flex flex-wrap gap-4 items-end">
              <label className="flex flex-col gap-1">
                <span className="text-cream/70 text-sm">Base URL</span>
                <input
                  type="url"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  className="bg-white/10 border border-gold/40 rounded px-3 py-2 text-cream w-64 max-w-full"
                  placeholder="https://barcide.vercel.app"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-cream/70 text-sm">Number of tables</span>
                <select
                  value={tableCount}
                  onChange={(e) => setTableCount(Number(e.target.value))}
                  className="bg-white/10 border border-gold/40 rounded px-3 py-2 text-cream"
                >
                  {Array.from({ length: MAX_TABLES }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} table{n !== 1 ? 's' : ''}</option>
                  ))}
                </select>
              </label>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-gold mb-4">Main Menu (no table)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <QRCodeCard label="Main Menu" url={menuUrl(null)} />
              </div>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-gold mb-4">Table QR codes</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: tableCount }, (_, i) => i + 1).map((t) => (
                  <QRCodeCard key={t} label={`Table ${t}`} url={menuUrl(t)} />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
