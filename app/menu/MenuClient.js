'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import MenuCard from '@/components/MenuCard';
import CartDrawer from '@/components/CartDrawer';
import CartButton from '@/components/CartButton';
import OrderSuccessModal from '@/components/OrderSuccessModal';
import { CartProvider, useCart } from '@/context/CartContext';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/lib/menuData';

function MenuContent({ tableNumber }) {
  const [cartOpen, setCartOpen] = useState(false);
  const { tableNumber: ctxTable } = useCart();
  const itemsByCategory = MENU_CATEGORIES.map((cat) => ({
    category: cat,
    items: MENU_ITEMS.filter((i) => i.category === cat),
  }));

  return (
    <>
      <Header showTable={!!ctxTable} tableNumber={ctxTable} />
      <main className="max-w-6xl mx-auto px-4 py-6 pb-28 safe-area-padding">
        {itemsByCategory.map(({ category, items }) => (
          <section key={category} className="mb-14">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-charcoal mb-6 border-b-2 border-gold/40 pb-2">
              {category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </main>
      <CartButton onClick={() => setCartOpen(true)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <OrderSuccessModal />
    </>
  );
}

export default function MenuClient({ tableNumber }) {
  return (
    <CartProvider tableNumber={tableNumber}>
      <MenuContent tableNumber={tableNumber} />
    </CartProvider>
  );
}
