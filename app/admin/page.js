'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { fetchOrders, updateOrderStatus } from '@/lib/ordersApi';
import { getStoredOrders, updateOrderStatus as updateLocalStatus } from '@/lib/orders';
import QRCodeCard from '@/components/QRCodeCard';

const DEFAULT_BASE_URL = typeof process !== 'undefined' && process.env.NEXT_PUBLIC_APP_URL
  ? process.env.NEXT_PUBLIC_APP_URL
  : 'https://barcide.vercel.app';
const MAX_TABLES = 20;
const STATUSES = ['pending', 'preparing', 'ready', 'served'];

export default function AdminPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [baseUrl, setBaseUrl] = useState(DEFAULT_BASE_URL);
  const [tableCount, setTableCount] = useState(10);
  const [restaurantName, setRestaurantName] = useState('La Maison');
  const [activeTab, setActiveTab] = useState('orders');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterTable, setFilterTable] = useState('all');
  const [expandedOrder, setExpandedOrder] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    const apiOrders = await fetchOrders();
    if (Array.isArray(apiOrders) && apiOrders.length >= 0) {
      setOrders(apiOrders);
    } else {
      setOrders(getStoredOrders());
    }
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = async (orderId, status) => {
    const updated = await updateOrderStatus(orderId, status);
    if (updated) {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    } else {
      updateLocalStatus(orderId, status);
      loadOrders();
    }
  };

  const menuUrl = (table) => {
    const url = new URL('/menu', baseUrl);
    if (table) url.searchParams.set('table', String(table));
    return url.toString();
  };

  const filteredOrders = orders.filter((o) => {
    if (filterStatus !== 'all' && o.status !== filterStatus) return false;
    if (filterTable !== 'all' && o.tableNumber !== filterTable) return false;
    return true;
  });

  const tables = [...new Set(orders.map((o) => o.tableNumber))].sort((a, b) => Number(a) - Number(b));
  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const preparingCount = orders.filter((o) => o.status === 'preparing').length;
  const todayTotal = orders
    .filter((o) => new Date(o.createdAt).toDateString() === new Date().toDateString())
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#F8F5F0]">
      <header className="border-b-2 border-[#C9A962]/40 bg-[#1a1a1a]/98 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="font-display text-2xl font-semibold text-[#C9A962]">
              Admin · {restaurantName}
            </h1>
            <div className="flex items-center gap-3">
              <button
                onClick={loadOrders}
                disabled={loading}
                className="text-sm text-[#C9A962] hover:underline disabled:opacity-50"
              >
                {loading ? 'Refreshing…' : 'Refresh'}
              </button>
              <Link href="/" className="text-sm text-[#F8F5F0]/80 hover:text-[#C9A962]">
                Back to site
              </Link>
            </div>
          </div>
          <nav className="flex flex-wrap gap-2 mt-4">
            {['orders', 'barcodes', 'settings'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${activeTab === tab ? 'bg-[#C9A962] text-[#1a1a1a]' : 'bg-white/10 text-[#F8F5F0]/80 hover:text-[#F8F5F0]'}`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {activeTab === 'orders' && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white/5 border border-[#C9A962]/30 rounded-xl p-4">
                <p className="text-[#F8F5F0]/70 text-xs uppercase">Total orders</p>
                <p className="text-2xl font-semibold text-[#C9A962]">{orders.length}</p>
              </div>
              <div className="bg-white/5 border border-[#C9A962]/30 rounded-xl p-4">
                <p className="text-[#F8F5F0]/70 text-xs uppercase">Pending</p>
                <p className="text-2xl font-semibold">{pendingCount}</p>
              </div>
              <div className="bg-white/5 border border-[#C9A962]/30 rounded-xl p-4">
                <p className="text-[#F8F5F0]/70 text-xs uppercase">Preparing</p>
                <p className="text-2xl font-semibold">{preparingCount}</p>
              </div>
              <div className="bg-white/5 border border-[#C9A962]/30 rounded-xl p-4">
                <p className="text-[#F8F5F0]/70 text-xs uppercase">Today revenue</p>
                <p className="text-2xl font-semibold text-[#C9A962]">₹{todayTotal}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-[#F8F5F0] text-[#1a1a1a] border-2 border-[#C9A962]/40 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#C9A962]"
              >
                <option value="all">All statuses</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={filterTable}
                onChange={(e) => setFilterTable(e.target.value)}
                className="bg-[#F8F5F0] text-[#1a1a1a] border-2 border-[#C9A962]/40 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#C9A962]"
              >
                <option value="all">All tables</option>
                {tables.map((t) => (
                  <option key={t} value={t}>Table {t}</option>
                ))}
              </select>
            </div>

            {loading && orders.length === 0 ? (
              <p className="text-center py-12 text-[#F8F5F0]/70">Loading orders…</p>
            ) : filteredOrders.length === 0 ? (
              <p className="text-center py-12 text-[#F8F5F0]/70">No orders match the filters.</p>
            ) : (
              <ul className="space-y-4">
                {filteredOrders.map((order) => (
                  <li
                    key={order.id}
                    className="bg-white/5 border border-[#C9A962]/20 rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                      className="w-full p-5 text-left flex flex-wrap items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-semibold text-[#C9A962]">Table {order.tableNumber}</span>
                        <span className="text-[#F8F5F0]/70 text-sm">
                          {new Date(order.createdAt).toLocaleString()}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          order.status === 'pending' ? 'bg-amber-500/20 text-amber-300' :
                          order.status === 'preparing' ? 'bg-blue-500/20 text-blue-300' :
                          order.status === 'ready' ? 'bg-green-500/20 text-green-300' :
                          'bg-[#C9A962]/20 text-[#C9A962]'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <span className="font-semibold text-[#C9A962]">₹{order.total}</span>
                    </button>
                    {expandedOrder === order.id && (
                      <div className="px-5 pb-5 border-t border-[#C9A962]/20 pt-4">
                        <ul className="space-y-2 mb-4 text-sm text-[#F8F5F0]/90">
                          {order.items.map((item, i) => (
                            <li key={i}>
                              {item.name} × {item.quantity} — ₹{item.price * item.quantity}
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {STATUSES.map((s) => (
                            <button
                              key={s}
                              onClick={() => handleStatusChange(order.id, s)}
                              className={`px-3 py-1.5 rounded text-sm ${order.status === s ? 'bg-[#C9A962] text-[#1a1a1a]' : 'bg-white/10 hover:bg-white/20'}`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {activeTab === 'barcodes' && (
          <div className="space-y-8">
            <p className="text-[#F8F5F0]/80 text-sm">
              Scan <strong className="text-[#C9A962]">Main Menu</strong> to open the menu. Scan a <strong className="text-[#C9A962]">Table</strong> QR so orders appear under that table.
            </p>
            <p className="text-[#C9A962]/90 text-sm bg-[#C9A962]/10 border border-[#C9A962]/30 rounded-lg px-3 py-2">
              Use Base URL <strong>https://barcide.vercel.app</strong> so scans on mobile open the menu. Download and print for tables.
            </p>
            <div className="flex flex-wrap gap-4 items-end">
              <label className="flex flex-col gap-1">
                <span className="text-[#F8F5F0]/70 text-sm">Base URL</span>
                <input
                  type="url"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  className="bg-[#F8F5F0] text-[#1a1a1a] border-2 border-[#C9A962]/40 rounded-lg px-3 py-2 w-64 max-w-full focus:outline-none focus:ring-2 focus:ring-[#C9A962]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[#F8F5F0]/70 text-sm">Number of tables</span>
                <select
                  value={tableCount}
                  onChange={(e) => setTableCount(Number(e.target.value))}
                  className="bg-[#F8F5F0] text-[#1a1a1a] border-2 border-[#C9A962]/40 rounded-lg px-3 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-[#C9A962]"
                >
                  {Array.from({ length: MAX_TABLES }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} table{n !== 1 ? 's' : ''}</option>
                  ))}
                </select>
              </label>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#C9A962] mb-4">Main Menu</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <QRCodeCard label="Main Menu" url={menuUrl(null)} />
              </div>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#C9A962] mb-4">Table QR codes</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: tableCount }, (_, i) => i + 1).map((t) => (
                  <QRCodeCard key={t} label={`Table ${t}`} url={menuUrl(t)} />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-md space-y-6">
            <h2 className="font-display text-xl font-semibold text-[#C9A962]">Restaurant settings</h2>
            <label className="block">
              <span className="text-[#F8F5F0]/80 text-sm block mb-1">Restaurant name</span>
              <input
                type="text"
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
                className="w-full bg-[#F8F5F0] text-[#1a1a1a] border-2 border-[#C9A962]/40 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#C9A962]"
                placeholder="La Maison"
              />
            </label>
            <p className="text-[#F8F5F0]/60 text-sm">
              Name appears in the header and admin title. For a full backend, connect a database (e.g. Vercel KV) in <code className="bg-white/10 px-1 rounded">lib/ordersStore.js</code>.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
