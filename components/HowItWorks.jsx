const steps = [
  {
    n: '01',
    title: 'Kirim link / foto barang',
    desc: 'Chat admin lewat WhatsApp atau IG DM, lampirkan link produk, ukuran, dan warna yang kamu mau.',
  },
  {
    n: '02',
    title: 'Admin hitung harga',
    desc: 'Kamu terima rincian: harga jastip (sudah termasuk fee), ongkir, dan estimasi kedatangan.',
  },
  {
    n: '03',
    title: 'Bayar DP 50%',
    desc: 'Pembayaran via BCA / Mandiri. Bukti transfer dikirim ulang ke admin untuk diproses.',
  },
  {
    n: '04',
    title: 'Barang dikirim',
    desc: 'Setelah barang sampai, sisa pelunasan dibayar. Paket dikirim dengan packing aman + tracking.',
  },
];

export default function HowItWorks() {
  return (
    <section id="cara-order" className="scroll-mt-24 border-y border-[#26262b] bg-[#0e0e11]">
      <div className="container-x py-16 md:py-24">
        <div className="max-w-xl">
          <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Cara order</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Empat langkah, barang sampai.
          </h2>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className="group relative rounded-2xl border border-[#26262b] bg-[#131316] p-5 transition hover:border-zinc-600"
            >
              <span className="font-display text-[13px] font-bold tracking-widest text-accent">
                {s.n}
              </span>
              <h3 className="mt-6 text-[15.5px] font-semibold text-zinc-100">{s.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
