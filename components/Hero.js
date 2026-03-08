import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920"
          alt="Fine dining at La Maison"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/90 via-[#1a1a1a]/60 to-[#1a1a1a]/85" />
      </div>
      <div className="relative z-10 max-w-2xl px-5 py-8">
        <p className="text-[#C9A962] text-sm uppercase tracking-[0.3em] mb-3 font-body font-semibold">
          Fine Dining
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-4 tracking-tight leading-tight drop-shadow-sm">
          Welcome to La Maison
        </h1>
        <p className="text-white/95 text-base sm:text-lg md:text-xl mb-10 font-light max-w-md mx-auto">
          An experience of refined flavours and impeccable service.
        </p>
        <Link
          href="/menu"
          className="inline-block px-10 py-4 bg-[#C9A962] text-[#1a1a1a] font-semibold rounded-md border-2 border-[#C9A962] hover:bg-white hover:border-white hover:text-[#1a1a1a] transition-all duration-300 shadow-lg hover:shadow-xl tap-target"
        >
          View Menu
        </Link>
      </div>
    </section>
  );
}
