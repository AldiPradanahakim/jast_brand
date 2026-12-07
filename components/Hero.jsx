import Link from 'next/link';
import { site, getProduct, brandsBySlug } from '@/lib/catalog';
import ProductArt from './ProductArt';

function Collage({ product }) {
  if (product?.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={product.image}
        alt={product.name}
        className="h-full w-full object-cover"
        loading="eager"
      />
    );
  }
  return <ProductArt brand={brandsBySlug[product.brand]} product={product} />;
}

export default function Hero() {
  const featured = ['ad-superstar-white-brown', 'laf-flats-leopard', 'pu-oracle-black-grey'].map(
    getProduct
  );

  return (
    <section className="relative overflow-hidden">
      {/* glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #d8b96c 0%, transparent 65%)' }}
      />
      <div className="pointer-events-none absolute inset-0 grain opacity-30" />

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-[1.05fr_1fr] md:items-center md:py-24">
        {/* kiri */}
        <div>
          <div className="rise inline-flex items-center gap-2 rounded-full border border-[#26262b] bg-[#131316] px-3 py-1.5 text-[12px] text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {site.location} · Open order
          </div>

          <h1 className="rise rise-1 mt-6 font-display text-[42px] font-black leading-[0.98] tracking-tight sm:text-[58px] lg:text-[66px]">
            Titip apapun,
            <br />
            brand apapun.
            <br />
            <span className="text-accent">100% original.</span>
          </h1>

          <p className="rise rise-2 mt-6 max-w-md text-[15px] leading-relaxed text-zinc-400">
            jast.brand bantu kamu beli barang brand dari Nike, Adidas, New Balance, Coach, sampai
            gadget dan skincare. Kamu pilih, kami belikan dan kirim ke tanganmu.
          </p>

          <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
            <Link
              href="#katalog"
              className="rounded-full bg-accent px-6 py-3 text-[14.5px] font-semibold text-ink transition hover:brightness-105"
            >
              Lihat katalog
            </Link>
            <a
              href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent('Halo jast.brand, mau titip barang 🙏')}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#26262b] px-6 py-3 text-[14.5px] text-zinc-200 transition hover:border-zinc-500 hover:bg-white/5"
            >
              Order via WhatsApp
            </a>
          </div>

          <dl className="rise rise-4 mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-[#26262b] pt-6">
            {[
              ['100%', 'Original'],
              ['7–14', 'Hari PO'],
              ['3', 'Kota layanan'],
            ].map(([v, k]) => (
              <div key={k}>
                <dt className="font-display text-2xl font-extrabold tracking-tight">{v}</dt>
                <dd className="mt-0.5 text-[12.5px] text-zinc-500">{k}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* kanan: kolase */}
        <div className="rise rise-2 relative">
          <div className="grid grid-cols-2 gap-3">
            <div className="translate-y-6 aspect-[3/4] overflow-hidden rounded-2xl border border-[#26262b]">
              <Collage product={featured[0]} />
            </div>
            <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-[#26262b]">
              <Collage product={featured[1]} />
            </div>
            <div className="col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border border-[#26262b]">
              <Collage product={featured[2]} />
            </div>
          </div>

          <div className="absolute -left-3 bottom-24 hidden rounded-xl border border-[#26262b] bg-[#131316]/95 px-4 py-3 backdrop-blur sm:block">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">Rating pembeli</p>
            <p className="mt-1 text-[14px] font-semibold">
              ★★★★★ <span className="text-zinc-400">4.9</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
