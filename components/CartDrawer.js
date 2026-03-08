'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, updateQuantity, removeItem, getTotal, placeOrder, tableNumber } = useCart();
  const [placing, setPlacing] = useState(false);

  if (!isOpen) return null;

  const total = getTotal();

  return (
    <>
      <div
        className="fixed inset-0 bg-charcoal/60 z-50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#F8F5F0] shadow-2xl z-50 flex flex-col safe-area-padding border-l border-[#C9A962]/20">
        <div className="p-4 border-b border-[#1a1a1a]/10 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-[#1a1a1a]">
            Your Order · Table {tableNumber}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#1a1a1a]/70 hover:text-[#1a1a1a] hover:bg-[#1a1a1a]/5 rounded-lg tap-target"
            aria-label="Close cart"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto cart-scroll p-4">
          {cart.length === 0 ? (
            <p className="text-[#1a1a1a]/60 text-center py-10">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {cart.map((c) => (
                <li key={c.id} className="flex gap-3 pb-4 border-b border-[#1a1a1a]/10">
                  <div className="relative w-[72px] h-[72px] rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={c.image} alt={c.name} fill className="object-cover" sizes="72px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[#1a1a1a] truncate">{c.name}</h3>
                    <p className="text-[#C9A962] font-semibold text-sm">₹{c.price} each</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(c.id, -1)}
                        className="min-h-[40px] min-w-[40px] rounded-lg border-2 border-[#1a1a1a]/20 flex items-center justify-center text-lg hover:bg-[#F8F5F0] tap-target text-[#1a1a1a]"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-medium">{c.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(c.id, 1)}
                        className="min-h-[40px] min-w-[40px] rounded-lg border-2 border-[#1a1a1a]/20 flex items-center justify-center text-lg hover:bg-[#F8F5F0] tap-target text-[#1a1a1a]"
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
          <div className="p-4 border-t border-[#1a1a1a]/10 bg-[#F8F5F0]/50">
            <div className="space-y-2 mb-4 text-[#1a1a1a]">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax (5%)</span>
                <span>₹{Math.round(total * 0.05)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-2 border-t border-[#1a1a1a]/10">
                <span>Total</span>
                <span className="text-[#C9A962]">₹{total + Math.round(total * 0.05)}</span>
              </div>
            </div>
            <button
              type="button"
              disabled={placing}
              onClick={async () => {
                setPlacing(true);
                await placeOrder();
                setPlacing(false);
                onClose();
              }}
              className="w-full min-h-[48px] py-3 bg-[#C9A962] text-[#1a1a1a] font-semibold rounded-lg hover:bg-[#C9A962]/90 active:scale-[0.99] transition-all tap-target disabled:opacity-70"
            >
              {placing ? 'Placing…' : 'Place Order'}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
