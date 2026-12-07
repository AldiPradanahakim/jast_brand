import Link from 'next/link';
import { products } from '@/lib/catalog';
import ProductCard from './ProductCard';

export default function Featured() {
  // satu produk per brand supaya grid tidak isi satu model yang sama
  const list = [];
  const seen = new Set();
  for (const p of products) {
    if (!p.badge || seen.has(p.brand)) continue;
    seen.add(p.brand);
    list.push(p);
    if (list.length === 4) break;
  }

  return (
    <section className="container-x py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Paling dicari</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Lagi ramai di jast.brand
          </h2>
        </div>
        <Link
          href="#katalog"
          className="rounded-full border border-[#26262b] px-5 py-2.5 text-[13.5px] text-zinc-300 transition hover:border-zinc-500 hover:text-white"
        >
          Lihat semua →
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
