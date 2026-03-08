'use client';

import { useCart } from '@/context/CartContext';

export default function OrderSuccessModal() {
  const { orderPlaced, dismissOrderSuccess } = useCart();

  if (!orderPlaced) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-sage/20 flex items-center justify-center">
          <svg className="w-9 h-9 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-2xl font-semibold text-charcoal mb-2">
          Order placed successfully
        </h3>
        <p className="text-charcoal/80 mb-6">
          for Table {orderPlaced.tableNumber}
        </p>
        <button
          type="button"
          onClick={dismissOrderSuccess}
          className="min-h-[48px] w-full px-6 py-3 bg-gold text-charcoal font-semibold rounded-lg hover:bg-gold/90 tap-target"
        >
          Done
        </button>
      </div>
    </div>
  );
}
