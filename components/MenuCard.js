'use client';

import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function MenuCard({ item }) {
  const { addItem, tableNumber } = useCart();
  const canOrder = !!tableNumber;

  return (
    <article className="bg-[#F8F5F0] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group border-2 border-[#C9A962]/20">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4 md:p-5">
        <h3 className="font-display text-lg md:text-xl font-semibold text-[#1a1a1a] mb-1">
          {item.name}
        </h3>
        <p className="text-[#1a1a1a]/70 text-sm mb-4 line-clamp-2">{item.description}</p>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#C9A962] font-semibold text-lg">₹{item.price}</span>
          {canOrder && (
            <button
              type="button"
              onClick={() => addItem(item)}
              className="min-h-[44px] px-5 py-2.5 bg-[#1a1a1a] text-[#F8F5F0] text-sm font-medium rounded-lg hover:bg-[#C9A962] hover:text-[#1a1a1a] active:scale-[0.98] transition-all duration-200 tap-target shrink-0"
            >
              Add to Order
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
