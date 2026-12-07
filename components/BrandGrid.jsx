import Link from 'next/link';
import { brands, brandCounts } from '@/lib/catalog';

export default function BrandGrid() {
  const counts = brandCounts();

  return (
    <section id="brand" className="container-x scroll-mt-24 py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Brand</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Brand yang bisa dititipkan
          </h2>
          <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-zinc-500">
            Daftar di bawah ini baru sebagian. Kalau brand kamu tidak ada, tetap bisa — tinggal kirim
            link produknya ke admin.
          </p>
        </div>
        <Link
          href="#katalog"
          className="rounded-full border border-[#26262b] px-5 py-2.5 text-[13.5px] text-zinc-300 transition hover:border-zinc-500 hover:text-white"
        >
          Semua produk →
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {brands.map((b) => (
          <Link
            key={b.slug}
            href={`/?brand=${b.slug}#katalog`}
            className="group relative overflow-hidden rounded-xl border border-[#26262b] bg-[#131316] p-4 transition hover:border-zinc-600"
          >
            <div
              className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-10 blur-xl transition group-hover:opacity-25"
              style={{ background: b.accent }}
            />
            <div className="relative">
              <span
                className="font-display text-[15px] font-black tracking-tight"
                style={{ color: b.accent }}
              >
                {b.letter || '◍'}
              </span>
              <p className="mt-3 text-[14px] font-semibold text-zinc-100">{b.name}</p>
              <p className="mt-0.5 line-clamp-1 text-[11.5px] text-zinc-600">{b.note}</p>
              <p className="mt-3 text-[11px] uppercase tracking-wider text-zinc-500">
                {counts[b.slug] ? `${counts[b.slug]} produk` : 'bisa request'}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
