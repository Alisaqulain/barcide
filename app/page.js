import Header from '@/components/Header';
import Hero from '@/components/Hero';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
      </main>
      <footer className="bg-[#1a1a1a] text-[#F8F5F0] py-8 text-center border-t-2 border-[#C9A962]">
        <p className="font-display text-[#C9A962] text-lg mb-1">La Maison</p>
        <p className="text-[#F8F5F0]/90 text-sm">Refined flavours, impeccable service.</p>
      </footer>
    </>
  );
}
