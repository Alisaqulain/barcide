'use client';

import Link from 'next/link';

export default function Header({ restaurantName = 'La Maison', showTable, tableNumber }) {
  return (
    <header className="sticky top-0 z-40 bg-[#1a1a1a] shadow-lg border-b-2 border-[#C9A962]">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-xl md:text-2xl font-semibold text-[#F8F5F0] tracking-wide hover:text-[#C9A962] transition-colors tap-target py-2"
        >
          {restaurantName}
        </Link>
        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/menu"
            className="text-[#F8F5F0] font-medium text-sm md:text-base hover:text-[#C9A962] transition-colors tap-target py-2"
          >
            Menu
          </Link>
          {showTable && tableNumber && (
            <span className="text-[#C9A962] font-semibold text-sm md:text-base bg-[#C9A962]/20 px-3 py-1.5 rounded border border-[#C9A962]/50">
              Table {tableNumber}
            </span>
          )}
          <Link
            href="/admin"
            className="text-[#F8F5F0]/80 text-sm hover:text-[#C9A962] transition-colors tap-target py-2"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
