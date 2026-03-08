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
        className="fixed inset-0 bg-charcoal/60 z-50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col safe-area-padding">
        <div className="p-4 border-b border-cream flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-charcoal">
            Your Order · Table {tableNumber}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-charcoal/70 hover:text-charcoal hover:bg-cream rounded-lg tap-target"
            aria-label="Close cart"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto cart-scroll p-4">
          {cart.length === 0 ? (
            <p className="text-charcoal/60 text-center py-10">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {cart.map((c) => (
                <li key={c.id} className="flex gap-3 pb-4 border-b border-cream">
                  <div className="relative w-[72px] h-[72px] rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={c.image} alt={c.name} fill className="object-cover" sizes="72px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-charcoal truncate">{c.name}</h3>
                    <p className="text-gold font-semibold text-sm">₹{c.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(c.id, -1)}
                        className="min-h-[40px] min-w-[40px] rounded-lg border border-charcoal/30 flex items-center justify-center text-lg hover:bg-cream tap-target"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-medium">{c.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(c.id, 1)}
                        className="min-h-[40px] min-w-[40px] rounded-lg border border-charcoal/30 flex items-center justify-center text-lg hover:bg-cream tap-target"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(c.id)}
                        className="ml-2 text-red-600 text-sm hover:underline tap-target py-1"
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
          <div className="p-4 border-t border-cream bg-cream/30">
            <div className="flex justify-between text-lg font-semibold mb-4">
              <span className="text-charcoal">Total</span>
              <span className="text-gold">₹{total}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                placeOrder();
                onClose();
              }}
              className="w-full min-h-[48px] py-3 bg-gold text-charcoal font-semibold rounded-lg hover:bg-gold/90 active:scale-[0.99] transition-all tap-target"
            >
              Place Order
            </button>
          </div>
        )}
      </div>
    </>
  );
}
