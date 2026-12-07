import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = { title: 'Halaman tidak ditemukan — jast.brand' };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-display text-[13px] font-bold uppercase tracking-[0.24em] text-accent">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Barangnya belum ada di sini.
        </h1>
        <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-zinc-500">
          Halaman yang kamu cari tidak ditemukan. Tapi tenang — apapun bisa dititipkan, tinggal tanya
          admin.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/#katalog"
            className="rounded-full bg-accent px-6 py-3 text-[14.5px] font-semibold text-ink transition hover:brightness-105"
          >
            Kembali ke katalog
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[#26262b] px-6 py-3 text-[14.5px] text-zinc-200 transition hover:border-zinc-500 hover:bg-white/5"
          >
            Ke beranda
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
