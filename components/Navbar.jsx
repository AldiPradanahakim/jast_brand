'use client';

import { useState } from 'react';
import Link from 'next/link';
import { site } from '@/lib/catalog';

const links = [
  { href: '/#katalog', label: 'Katalog' },
  { href: '/#brand', label: 'Brand' },
  { href: '/#cara-order', label: 'Cara Order' },
  { href: '/#faq', label: 'FAQ' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#26262b]/80 bg-[#0b0b0c]/85 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-2" aria-label="jast.brand — beranda">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mark.png" alt="" className="h-8 w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-wordmark.png" alt="jast.brand" className="h-[18px] w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-[14px] text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-[#26262b] px-4 py-2 text-[13.5px] text-zinc-300 transition hover:border-zinc-600 hover:text-white sm:block"
          >
            Instagram
          </a>
          <a
            href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent('Halo jast.brand, saya mau order 🙏')}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-accent px-4 py-2 text-[13.5px] font-semibold text-ink transition hover:brightness-105"
          >
            Chat Admin
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg border border-[#26262b] text-zinc-300 md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#26262b] bg-[#0b0b0c] md:hidden">
          <div className="container-x flex flex-col py-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] text-zinc-300"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="py-3 text-[15px] text-zinc-300"
            >
              Instagram
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
