import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductArt from '@/components/ProductArt';
import ProductCard from '@/components/ProductCard';
import {
  products,
  getProduct,
  brandsBySlug,
  rupiah,
  waLink,
  site,
} from '@/lib/catalog';

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }) {
  const product = getProduct(params.id);
  if (!product) return { title: 'Produk tidak ditemukan — jast.brand' };

  const brand = brandsBySlug[product.brand];
  return {
    title: `${product.name} — ${brand?.name} | jast.brand`,
    description: `${product.name} original dari ${brand?.name}. ${product.desc}`,
    alternates: { canonical: `/produk/${product.id}` },
    openGraph: {
      title: `${product.name} — jast.brand`,
      description: product.desc,
      type: 'website',
      url: `/produk/${product.id}`,
      images: [{ url: product.image, alt: `${product.name} — ${brand?.name}` }],
    },
  };
}

export default function ProductPage({ params }) {
  const product = getProduct(params.id);
  if (!product) notFound();

  const brand = brandsBySlug[product.brand];
  const related = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
    .slice(0, 4);

  const wa = waLink(
    `Halo jast.brand, saya mau order ${product.name} (${brand?.name}). Masih ready?`
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.desc,
    brand: { '@type': 'Brand', name: brand?.name },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'IDR',
      price: product.priceMin,
      availability:
        product.badge === 'Ready'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/PreOrder',
    },
  };

  return (
    <>
      <Navbar />
      <main className="container-x py-8 md:py-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <nav className="flex flex-wrap items-center gap-2 text-[12.5px] text-zinc-500">
          <Link href="/" className="transition hover:text-white">
            Beranda
          </Link>
          <span>/</span>
          <Link href={`/?brand=${brand?.slug}#katalog`} className="transition hover:text-white">
            {brand?.name}
          </Link>
          <span>/</span>
          <span className="text-zinc-300">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          {/* gambar */}
          <div className="relative overflow-hidden rounded-3xl border border-[#26262b]">
            <div className="aspect-[4/5]">
              {product.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              ) : (
                <ProductArt brand={brand} product={product} />
              )}
            </div>
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">
                {product.badge}
              </span>
            )}
          </div>

          {/* info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span
                className="rounded-full border border-[#26262b] px-2.5 py-1 font-display text-[12px] font-bold tracking-wider"
                style={{ color: brand?.accent }}
              >
                {brand?.name}
              </span>
              <span className="text-[12px] uppercase tracking-[0.14em] text-zinc-600">
                {product.category}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-[40px]">
              {product.name}
            </h1>

            <p className="mt-4 text-[14.5px] leading-relaxed text-zinc-400">{product.desc}</p>

            <div className="mt-6 rounded-2xl border border-[#26262b] bg-[#131316] p-5">
              <p className="text-[11.5px] uppercase tracking-[0.16em] text-zinc-500">
                Harga jastip
              </p>
              <p className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-accent">
                {rupiah(product.priceMin)}
                {product.compareAt > product.priceMin && (
                  <span className="ml-3 align-middle text-[16px] font-semibold text-zinc-600 line-through">
                    {rupiah(product.compareAt)}
                  </span>
                )}
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-zinc-600">
                Sudah termasuk fee jastip, belum ongkir. Harga final & ketersediaan size dikonfirmasi
                admin sebelum bayar.
              </p>
            </div>

            {product.colors?.length > 0 && (
              <div className="mt-6">
                <p className="text-[12px] uppercase tracking-[0.16em] text-zinc-500">Warna</p>
                <div className="mt-2.5 flex items-center gap-2">
                  {product.colors.map((c, i) => (
                    <span
                      key={i}
                      className="h-7 w-7 rounded-full ring-1 ring-inset ring-white/20"
                      style={{ background: c }}
                      title={c}
                    />
                  ))}
                  <span className="ml-1 text-[12.5px] text-zinc-600">
                    konfirmasi varian ke admin
                  </span>
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div className="mt-5">
                <p className="text-[12px] uppercase tracking-[0.16em] text-zinc-500">Size</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-[#26262b] bg-[#131316] px-3 py-1.5 text-[13px] text-zinc-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-[12px] text-zinc-600">
                  Size tidak selalu tersedia — cek stok dulu via WhatsApp.
                </p>
              </div>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-accent px-6 py-3 text-[14.5px] font-semibold text-ink transition hover:brightness-105"
              >
                Order via WhatsApp
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#26262b] px-6 py-3 text-[14.5px] text-zinc-200 transition hover:border-zinc-500 hover:bg-white/5"
              >
                Tanya di Instagram
              </a>
            </div>

            <ul className="mt-7 grid gap-2.5 border-t border-[#26262b] pt-6 text-[13px] text-zinc-400 sm:grid-cols-3">
              {[
                '100% original',
                product.badge === 'Ready' ? 'Ready stock' : 'PO 7–14 hari',
                'DP 50%',
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16 md:mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Mirip yang ini
              </h2>
              <Link
                href="/#katalog"
                className="rounded-full border border-[#26262b] px-5 py-2.5 text-[13.5px] text-zinc-300 transition hover:border-zinc-500 hover:text-white"
              >
                Lihat semua →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
