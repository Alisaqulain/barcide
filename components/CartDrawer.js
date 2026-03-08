'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, updateQuantity, removeItem, getTotal, placeOrder, tableNumber } = useCart();

  if (!isOpen) return null;

  const total = getTotal();

  return (
    <>
      <div
        className="fixed inset-0 bg-charcoal/50 z-50 md:bg-transparent"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Your Order · Table {tableNumber}</h2>
          <button
            onClick={onClose}
            className="p-2 text-charcoal/70 hover:text-charcoal hover:bg-cream rounded"
            aria-label="Close cart"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto cart-scroll p-4">
          {cart.length === 0 ? (
            <p className="text-charcoal/60 text-center py-8">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {cart.map((c) => (
                <li key={c.id} className="flex gap-3 pb-4 border-b border-cream">
                  <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
                    <Image src={c.image} alt={c.name} fill className="object-cover" sizes="64px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-charcoal truncate">{c.name}</h3>
                    <p className="text-gold font-semibold text-sm">₹{c.price}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() => updateQuantity(c.id, -1)}
                        className="w-7 h-7 rounded border border-charcoal/30 flex items-center justify-center text-sm hover:bg-cream"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm">{c.quantity}</span>
                      <button
                        onClick={() => updateQuantity(c.id, 1)}
                        className="w-7 h-7 rounded border border-charcoal/30 flex items-center justify-center text-sm hover:bg-cream"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(c.id)}
                        className="ml-2 text-red-600 text-xs hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {cart.length > 0 && (
          <div className="p-4 border-t bg-cream/50">
            <div className="flex justify-between text-lg font-semibold mb-4">
              <span>Total</span>
              <span className="text-gold">₹{total}</span>
            </div>
            <button
              onClick={() => {
                placeOrder();
                onClose();
              }}
              className="w-full py-3 bg-gold text-charcoal font-semibold rounded-sm hover:bg-gold/90 transition-colors"
            >
              Place Order
            </button>
          </div>
        )}
      </div>
    </>
  );
}
