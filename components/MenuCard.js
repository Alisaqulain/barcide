'use client';

import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function MenuCard({ item }) {
  const { addItem, tableNumber } = useCart();
  const canOrder = !!tableNumber;

  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group">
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
        <h3 className="font-display text-lg md:text-xl font-semibold text-charcoal mb-1">
          {item.name}
        </h3>
        <p className="text-charcoal/70 text-sm mb-3 line-clamp-2">{item.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-gold font-semibold text-lg">₹{item.price}</span>
          {canOrder && (
            <button
              onClick={() => addItem(item)}
              className="px-4 py-2 bg-charcoal text-cream text-sm font-medium rounded-sm hover:bg-gold hover:text-charcoal transition-colors duration-200"
            >
              Add to Order
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
