import Link from 'next/link';

const HOURS = [
  { days: 'Monday – Thursday', time: '12:00 – 22:00' },
  { days: 'Friday – Saturday', time: '12:00 – 23:00' },
  { days: 'Sunday', time: '11:00 – 21:00' },
];

export default function HomeHours() {
  return (
    <section className="py-16 md:py-24 bg-[#1a1a1a] text-[#F8F5F0]" id="hours">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#C9A962] font-semibold uppercase tracking-widest text-sm mb-3">Visit Us</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
              Hours & location
            </h2>
            <ul className="space-y-3 mb-8">
              {HOURS.map((h, i) => (
                <li key={i} className="flex justify-between max-w-sm">
                  <span className="text-[#F8F5F0]/90">{h.days}</span>
                  <span className="text-[#C9A962] font-medium">{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="text-[#F8F5F0]/70 text-sm">
              123 Fine Dining Avenue<br />
              City, State – 100001
            </p>
            <p className="text-[#F8F5F0]/70 text-sm mt-2">
              Reservations: +1 234 567 890
            </p>
          </div>
          <div className="bg-[#C9A962]/10 border-2 border-[#C9A962]/40 rounded-2xl p-8 text-center">
            <p className="text-[#C9A962] font-display text-2xl font-semibold mb-2">Ready to dine?</p>
            <p className="text-[#F8F5F0]/80 mb-6">Browse our menu and order from your table with a single scan.</p>
            <Link
              href="/menu"
              className="inline-block px-8 py-3 bg-[#C9A962] text-[#1a1a1a] font-semibold rounded-lg hover:bg-white transition-colors"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
