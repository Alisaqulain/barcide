'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const TABLE_OPTIONS = Array.from({ length: 20 }, (_, i) => i + 1);

export default function TableSelector() {
  const router = useRouter();
  const [table, setTable] = useState('');

  const startOrdering = () => {
    if (table) router.push(`/menu?table=${table}`);
  };

  return (
    <div className="bg-[#1a1a1a] text-[#F8F5F0] rounded-xl p-6 mb-8 border-2 border-[#C9A962] shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-end gap-4">
        <div className="flex-1">
          <label className="block text-[#C9A962] font-semibold text-sm mb-2">
            Order now — select your table
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={table}
              onChange={(e) => setTable(e.target.value)}
              className="bg-[#F8F5F0] text-[#1a1a1a] border-2 border-[#C9A962]/50 rounded-lg px-4 py-2.5 font-medium min-w-[120px] focus:outline-none focus:ring-2 focus:ring-[#C9A962]"
            >
              <option value="">Table number</option>
              {TABLE_OPTIONS.map((n) => (
                <option key={n} value={n}>Table {n}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={startOrdering}
              disabled={!table}
              className="min-h-[44px] px-6 py-2.5 bg-[#C9A962] text-[#1a1a1a] font-semibold rounded-lg hover:bg-[#C9A962]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Order now
            </button>
          </div>
        </div>
        <p className="text-[#F8F5F0]/70 text-sm">
          Or scan your table&apos;s QR code to open the menu with your table set.
        </p>
      </div>
    </div>
  );
}
