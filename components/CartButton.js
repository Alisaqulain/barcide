'use client';

import { useCart } from '@/context/CartContext';

export default function CartButton({ onClick }) {
  const { cart } = useCart();
  const count = cart.reduce((sum, c) => sum + c.quantity, 0);

  if (count === 0) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 min-w-[56px] min-h-[56px] bg-gold text-charcoal rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform tap-target"
      style={{ bottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
      aria-label={`Open cart (${count} items)`}
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      <span className="absolute -top-0.5 -right-0.5 min-w-[22px] h-5 px-1 bg-charcoal text-cream text-xs font-bold rounded-full flex items-center justify-center">
        {count}
      </span>
    </button>
  );
}
