import Image from 'next/image';

const ITEMS = [
  {
    title: 'Curated cuisine',
    description: 'Seasonal menus crafted by our head chef with the finest local and international ingredients.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
  },
  {
    title: 'Impeccable service',
    description: 'Attentive, knowledgeable staff dedicated to making every visit memorable.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400',
  },
  {
    title: 'Elegant ambience',
    description: 'A refined setting designed for comfort and conversation, from intimate dinners to celebrations.',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=400',
  },
];

export default function HomeExperience() {
  return (
    <section className="py-16 md:py-24 bg-white" id="experience">
      <div className="max-w-6xl mx-auto px-4 text-center mb-12">
        <p className="text-[#C9A962] font-semibold uppercase tracking-widest text-sm mb-3">The Experience</p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#1a1a1a]">
          Why dine with us
        </h2>
      </div>
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {ITEMS.map((item, i) => (
          <div key={i} className="group">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 shadow-lg">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#1a1a1a] mb-2">{item.title}</h3>
            <p className="text-[#1a1a1a]/70 text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
