import { brands } from '@/lib/catalog';

export default function BrandMarquee() {
  const items = [...brands, ...brands];

  return (
    <div className="overflow-hidden border-y border-[#26262b] bg-[#0e0e11] py-4">
      <div className="marquee-track flex w-max items-center gap-10">
        {items.map((b, i) => (
          <span
            key={`${b.slug}-${i}`}
            className="font-display whitespace-nowrap text-[15px] font-extrabold uppercase tracking-[0.14em] text-zinc-600 transition hover:text-zinc-200"
          >
            {b.name}
            <span className="ml-10 text-accent/40">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
