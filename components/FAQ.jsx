const faqs = [
  {
    q: 'Barangnya original nggak?',
    a: 'Semua barang dibeli langsung dari official store / toko resmi di luar negeri. Kami cek kondisi dan kelengkapan (box, tag, invoice) sebelum dikirim. Kalau tidak sesuai, bisa diklaim.',
  },
  {
    q: 'Berapa lama prosesnya?',
    a: 'Rata-rata 7–14 hari kerja tergantung brand dan ketersediaan size. Untuk item pre-order atau limited release estimasi bisa lebih lama dan akan diinfokan di awal.',
  },
  {
    q: 'Bisa titip brand yang tidak ada di katalog?',
    a: 'Bisa. Apapun dari brand apa pun — tinggal kirim link produknya ke admin. Katalog ini cuma daftar yang sering diminta.',
  },
  {
    q: 'Sistem pembayarannya bagaimana?',
    a: 'DP 50% saat order dikonfirmasi, sisanya dilunasi saat barang siap dikirim. Pembayaran via BCA atau Mandiri atas nama pemilik toko.',
  },
  {
    q: 'Ongkir dan custom fee dihitung dari mana?',
    a: 'Harga di website sudah termasuk fee jastip, belum ongkir. Ongkir dihitung berdasarkan berat, ukuran, dan kota tujuan. Admin kirim rincian lengkap sebelum kamu bayar.',
  },
  {
    q: 'Ada garansi atau retur?',
    a: 'Untuk sepatu & apparel, retur hanya jika ukuran salah kirim atau barang cacat dari pabrik. Untuk elektronik, garansi mengikuti garansi resmi dari toko asal.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="container-x scroll-mt-24 py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[12px] uppercase tracking-[0.2em] text-accent">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Pertanyaan yang sering ditanya
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-zinc-500">
            Masih bingung? Tanya langsung ke admin, dibalas cepat.
          </p>
        </div>

        <div className="divide-y divide-[#26262b] border-y border-[#26262b]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                <span className="text-[15px] font-medium text-zinc-100">{f.q}</span>
                <span className="mt-0.5 shrink-0 text-zinc-500 transition group-open:rotate-45">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 pr-8 text-[14px] leading-relaxed text-zinc-500">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
