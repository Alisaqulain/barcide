import Header from '@/components/Header';
import Hero from '@/components/Hero';
import HomeAbout from '@/components/HomeAbout';
import HomeExperience from '@/components/HomeExperience';
import HomeHours from '@/components/HomeHours';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HomeAbout />
        <HomeExperience />
        <HomeHours />
      </main>
      <footer className="bg-[#1a1a1a] text-[#F8F5F0] py-12 border-t-2 border-[#C9A962]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left mb-8">
            <div>
              <p className="font-display text-[#C9A962] text-xl font-semibold mb-2">La Maison</p>
              <p className="text-[#F8F5F0]/90 text-sm">Refined flavours, impeccable service.</p>
            </div>
            <div>
              <p className="text-[#C9A962] font-semibold text-sm mb-2">Visit</p>
              <p className="text-[#F8F5F0]/80 text-sm">123 Fine Dining Avenue</p>
              <p className="text-[#F8F5F0]/80 text-sm">City, State – 100001</p>
              <p className="text-[#F8F5F0]/80 text-sm mt-1">+1 234 567 890</p>
            </div>
            <div>
              <p className="text-[#C9A962] font-semibold text-sm mb-2">Hours</p>
              <p className="text-[#F8F5F0]/80 text-sm">Mon–Thu 12:00 – 22:00</p>
              <p className="text-[#F8F5F0]/80 text-sm">Fri–Sat 12:00 – 23:00</p>
              <p className="text-[#F8F5F0]/80 text-sm">Sun 11:00 – 21:00</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-[#F8F5F0]/70 border-t border-[#C9A962]/30 pt-6">
            <a href="#about" className="hover:text-[#C9A962] transition-colors">About</a>
            <a href="#experience" className="hover:text-[#C9A962] transition-colors">Experience</a>
            <a href="#hours" className="hover:text-[#C9A962] transition-colors">Hours</a>
            <a href="/menu" className="hover:text-[#C9A962] transition-colors">Menu</a>
            <a href="/admin" className="hover:text-[#C9A962] transition-colors">Admin</a>
          </div>
        </div>
      </footer>
    </>
  );
}
