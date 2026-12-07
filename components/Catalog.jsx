'use client';

import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from './ProductCard';
import { products, categories, brandsBySlug } from '@/lib/catalog';

const sorts = [
  { id: 'featured', label: 'Rekomendasi' },
  { id: 'price-asc', label: 'Harga terendah' },
  { id: 'price-desc', label: 'Harga tertinggi' },
  { id: 'name', label: 'Nama A–Z' },
];

export default function Catalog() {
  const params = useSearchParams();
  const [category, setCategory] = useState('all');
  const [brand, setBrand] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [visible, setVisible] = useState(8);

  // baca ?kategori= & ?brand= dari URL
  useEffect(() => {
    const c = params.get('kategori');
    const b = params.get('brand');
    if (c && categories.some((x) => x.slug === c)) setCategory(c);
    if (b && brandsBySlug[b]) setBrand(b);
  }, [params]);

  const categoryOptions = useMemo(() => {
    const used = new Set(products.map((p) => p.category));
    return categories.filter((c) => c.slug === 'all' || used.has(c.slug));
  }, []);

  const brandOptions = useMemo(() => {
    const used = new Set(products.map((p) => p.brand));
    return Object.values(brandsBySlug).filter((b) => used.has(b.slug));
  }, []);

  const filtered = useMemo(() => {
    let out = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (brand !== 'all' && p.brand !== brand) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const b = brandsBySlug[p.brand]?.name?.toLowerCase() || '';
        if (!p.name.toLowerCase().includes(q) && !b.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') out = [...out].sort((a, b) => a.priceMin - b.priceMin);
    if (sort === 'price-desc') out = [...out].sort((a, b) => b.priceMin - a.priceMin);
    if (sort === 'name') out = [...out].sort((a, b) => a.name.localeCompare(b.name));

    return out;
  }, [category, brand, query, sort]);

  const reset = () => {
    setCategory('all');
    setBrand('all');
    setQuery('');
    setSort('featured');
    setVisible(8);
  };

  return (
    <section id="katalog" className="container-x scroll-mt-24 py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Katalog</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Pilih barangnya, kami titipin.
          </h2>
          <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-zinc-500">
            Harga sudah termasuk fee jastip, belum ongkir. Chat admin untuk
            quote harga real-time & ketersediaan size.
          </p>
        </div>

        <div className="flex w-full gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <svg
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(8);
              }}
              placeholder="Cari produk / brand…"
              className="w-full rounded-full border border-[#26262b] bg-[#131316] py-2.5 pl-9 pr-4 text-[14px] text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-zinc-500"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-[#26262b] bg-[#131316] px-3 py-2.5 text-[13.5px] text-zinc-300 outline-none focus:border-zinc-500"
          >
            {sorts.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* filter kategori */}
      <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1">
        {categoryOptions.map((c) => (
          <button
            key={c.slug}
            onClick={() => {
              setCategory(c.slug);
              setVisible(8);
            }}
            className={`shrink-0 rounded-full border px-4 py-2 text-[13.5px] transition ${
              category === c.slug
                ? 'border-accent bg-accent font-semibold text-ink'
                : 'border-[#26262b] text-zinc-400 hover:border-zinc-600 hover:text-white'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* filter brand */}
      <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto pb-1">
        <span className="shrink-0 text-[12px] uppercase tracking-wider text-zinc-600">Brand</span>
        <button
          onClick={() => setBrand('all')}
          className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] transition ${
            brand === 'all' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-200'
          }`}
        >
          Semua
        </button>
        {brandOptions.map((b) => (
          <button
            key={b.slug}
            onClick={() => {
              setBrand(b.slug);
              setVisible(8);
            }}
            className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] transition ${
              brand === b.slug ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-200'
            }`}
          >
            {b.name}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between text-[13px] text-zinc-500">
        <span>
          Menampilkan <span className="text-zinc-200">{Math.min(visible, filtered.length)}</span> dari{' '}
          {filtered.length} produk
        </span>
        {(category !== 'all' || brand !== 'all' || query) && (
          <button onClick={reset} className="text-accent hover:underline">
            Reset filter
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[#26262b] py-20 text-center">
          <p className="text-[15px] text-zinc-400">Produk tidak ditemukan.</p>
          <p className="mt-1 text-[13.5px] text-zinc-600">
            Apapun bisa dititipkan — tanya langsung ke admin.
          </p>
          <button onClick={reset} className="mt-5 rounded-full bg-accent px-5 py-2 text-[13.5px] font-semibold text-ink">
            Reset filter
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {filtered.slice(0, visible).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {visible < filtered.length && (
            <div className="mt-10 flex justify-center">
              <button
                onClick={() => setVisible((v) => v + 8)}
                className="rounded-full border border-[#26262b] px-6 py-3 text-[14px] text-zinc-200 transition hover:border-zinc-500 hover:bg-white/5"
              >
                Tampilkan lebih banyak ({filtered.length - visible})
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
