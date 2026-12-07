import Link from 'next/link';
import { site, categories, products } from '@/lib/catalog';

const usedCategories = new Set(products.map((p) => p.category));

export default function Footer() {
  return (
    <footer className="border-t border-[#26262b] bg-[#0b0b0c]">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-lockup.png" alt="jast.brand — Jasa Titip Barang Branded" className="h-24 w-auto" />
          <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-zinc-500">
            {site.tagline} Titip apapun — sneakers, apparel, bag, beauty, gadget. Semua dikurasi dan
            dicek original sebelum dikirim.
          </p>
          <p className="mt-4 text-[13px] text-zinc-600">📍 {site.location}</p>
        </div>

        <div>
          <h4 className="text-[12px] uppercase tracking-[0.16em] text-zinc-500">Kategori</h4>
          <ul className="mt-4 space-y-2.5">
            {categories
              .filter((c) => c.slug !== 'all' && usedCategories.has(c.slug))
              .map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/?kategori=${c.slug}#katalog`}
                    className="text-[14px] text-zinc-400 transition hover:text-white"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[12px] uppercase tracking-[0.16em] text-zinc-500">Kontak</h4>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-[14px] text-zinc-400 transition hover:text-white"
              >
                Instagram {site.handle}
              </a>
            </li>
            <li>
              <a
                href={site.whatsappChannel}
                target="_blank"
                rel="noreferrer"
                className="text-[14px] text-zinc-400 transition hover:text-white"
              >
                Channel WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${site.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="text-[14px] text-zinc-400 transition hover:text-white"
              >
                Chat Admin
              </a>
            </li>
          </ul>
          <p className="mt-4 text-[12.5px] leading-relaxed text-zinc-600">{site.hours}</p>
        </div>
      </div>

      <div className="border-t border-[#26262b]">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-[12.5px] text-zinc-600 sm:flex-row">
          <p>© {new Date().getFullYear()} jast.brand. All rights reserved.</p>
          <p>Bukan toko resmi brand. Kami jasa titip pembelian.</p>
        </div>
      </div>
    </footer>
  );
}
