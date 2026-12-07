import { site } from '@/lib/catalog';

export default function CTA() {
  const wa = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    'Halo jast.brand, saya mau titip barang. Ini link produknya: '
  )}`;

  return (
    <section className="container-x pb-20">
      <div className="relative overflow-hidden rounded-3xl border border-[#26262b] bg-[#131316] px-6 py-14 text-center sm:px-12">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[100px]"
          style={{ background: 'radial-gradient(circle, #d8b96c 0%, transparent 70%)' }}
        />
        <div className="relative">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-[40px]">
            Barang yang kamu mau, bukan yang ada di katalog.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[14.5px] leading-relaxed text-zinc-400">
            Kirim link produk apa saja ke admin. Kami hitung harga, kamu tinggal approve.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-accent px-6 py-3 text-[14.5px] font-semibold text-ink transition hover:brightness-105"
            >
              Chat admin sekarang
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#26262b] px-6 py-3 text-[14.5px] text-zinc-200 transition hover:border-zinc-500 hover:bg-white/5"
            >
              Ikuti Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
