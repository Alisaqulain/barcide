'use client';

import { useCart } from '@/context/CartContext';

export default function OrderSuccessModal() {
  const { orderPlaced, dismissOrderSuccess } = useCart();

  if (!orderPlaced) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60">
      <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6 text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-sage/20 flex items-center justify-center">
          <svg className="w-8 h-8 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-semibold text-charcoal mb-2">
          Order placed successfully
        </h3>
        <p className="text-charcoal/80 mb-6">
          for Table {orderPlaced.tableNumber}
        </p>
        <button
          onClick={dismissOrderSuccess}
          className="px-6 py-2 bg-gold text-charcoal font-medium rounded-sm hover:bg-gold/90"
        >
          Done
        </button>
      </div>
    </div>
  );
}
