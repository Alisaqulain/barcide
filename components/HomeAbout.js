import Image from 'next/image';

export default function HomeAbout() {
  return (
    <section className="py-16 md:py-24 bg-[#F8F5F0]" id="about">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800"
              alt="La Maison interior"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-[#C9A962] font-semibold uppercase tracking-widest text-sm mb-3">Our Story</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#1a1a1a] mb-4">
              Where tradition meets excellence
            </h2>
            <p className="text-[#1a1a1a]/80 text-lg leading-relaxed mb-4">
              La Maison has been a destination for discerning guests since our doors opened. Our chefs blend classic techniques with seasonal ingredients to create dishes that honour both heritage and innovation.
            </p>
            <p className="text-[#1a1a1a]/70 leading-relaxed">
              Every plate tells a story. From our signature starters to our carefully curated wine list, we invite you to experience fine dining at its finest.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
