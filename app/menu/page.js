import MenuClient from './MenuClient';

export default function MenuPage({ searchParams }) {
  const table = searchParams?.table ?? null;
  const tableNumber = table ? String(table) : null;

  return <MenuClient tableNumber={tableNumber} />;
}
