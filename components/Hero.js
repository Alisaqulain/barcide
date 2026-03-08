import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex flex-col justify-center items-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920"
          alt="Fine dining interior"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/60" />
      </div>
      <div className="relative z-10 max-w-2xl px-4">
        <h1 className="font-display text-4xl md:text-6xl font-semibold text-cream mb-4 tracking-wide">
          Welcome to La Maison
        </h1>
        <p className="text-cream/90 text-lg md:text-xl mb-8 font-light">
          An experience of refined flavours and impeccable service.
        </p>
        <Link
          href="/menu"
          className="inline-block px-8 py-3 bg-gold text-charcoal font-semibold rounded-sm hover:bg-gold/90 hover:shadow-lg transition-all duration-300"
        >
          View Menu
        </Link>
      </div>
    </section>
  );
}
