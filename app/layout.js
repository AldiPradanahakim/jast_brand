import './globals.css';
import { Inter, Archivo } from 'next/font/google';
import { siteUrl } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'jast.brand — Jasa Titip All Brand 100% Original',
  description:
    'Jastip brand original: Adidas, Puma, New Balance, Nike, dan apapun yang kamu mau. Harga sudah termasuk fee jastip. Karawang | Jakarta | Bekasi.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'jast.brand — Jastip All Brand',
    description: 'Titip apapun, brand apapun. 100% original.',
    type: 'website',
    url: '/',
    siteName: 'jast.brand',
    locale: 'id_ID',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'jast.brand — Jasa Titip Barang Branded' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'jast.brand — Jastip All Brand',
    description: 'Titip apapun, brand apapun. 100% original.',
    images: ['/og.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${inter.variable} ${archivo.variable}`}>
      <body className="font-sans bg-ink text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
