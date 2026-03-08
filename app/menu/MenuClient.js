'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import MenuCard from '@/components/MenuCard';
import CartDrawer from '@/components/CartDrawer';
import CartButton from '@/components/CartButton';
import OrderSuccessModal from '@/components/OrderSuccessModal';
import TableSelector from '@/components/TableSelector';
import { CartProvider, useCart } from '@/context/CartContext';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/lib/menuData';

const CATEGORY_DESCRIPTIONS = {
  'Starters': 'Light bites to begin your meal.',
  'Main Course': 'Hearty dishes with the finest ingredients.',
  'Chinese': 'Wok-fired and dim sum favourites.',
  'Desserts': 'Sweet finishes to your dining experience.',
  'Beverages': 'Wines, cocktails, and soft drinks.',
};

function MenuContent({ tableNumber }) {
  const [cartOpen, setCartOpen] = useState(false);
  const { tableNumber: ctxTable } = useCart();
  const itemsByCategory = MENU_CATEGORIES.map((cat) => ({
    category: cat,
    items: MENU_ITEMS.filter((i) => i.category === cat),
  }));
  const showTableSelector = !ctxTable;

  return (
    <>
      <Header showTable={!!ctxTable} tableNumber={ctxTable} />
      <main className="max-w-6xl mx-auto px-4 py-6 pb-28 safe-area-padding">
        <p className="text-[#1a1a1a]/80 text-center mb-8 max-w-xl mx-auto">
          All prices in ₹. 5% tax applies. Select your table above to place an order, or scan your table QR.
        </p>
        {showTableSelector && <TableSelector />}
        {itemsByCategory.map(({ category, items }) => (
          <section key={category} className="mb-14">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#1a1a1a] mb-1 border-b-2 border-[#C9A962]/40 pb-2">
              {category}
            </h2>
            <p className="text-[#1a1a1a]/60 text-sm mb-6">{CATEGORY_DESCRIPTIONS[category]}</p>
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
