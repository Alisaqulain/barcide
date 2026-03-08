'use client';

import Link from 'next/link';

export default function Header({ restaurantName = 'La Maison', showTable, tableNumber }) {
  return (
    <header className="sticky top-0 z-40 bg-charcoal/95 backdrop-blur border-b border-gold/20">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-display text-xl md:text-2xl font-semibold text-cream tracking-wide hover:text-gold transition-colors">
          {restaurantName}
        </Link>
        <div className="flex items-center gap-4">
          {showTable && tableNumber && (
            <span className="text-gold font-medium text-sm md:text-base">
              Table No: {tableNumber}
            </span>
          )}
          <Link
            href="/admin"
            className="text-cream/80 text-sm hover:text-gold transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
