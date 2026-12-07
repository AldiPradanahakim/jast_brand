# jast.brand

Landing page + katalog untuk jasa titip (jastip) barang branded. Dibangun dengan Next.js 14 (App Router) dan Tailwind CSS, seluruh halaman di-prerender menjadi static HTML.

## Fitur

- **Landing page** — hero, marquee brand, produk unggulan, katalog, daftar brand, alur order, FAQ, dan CTA WhatsApp.
- **Katalog** — filter kategori & brand, pencarian, sortir, dan tombol "tampilkan lebih banyak". Filter kategori & brand dibaca dari URL (`?kategori=…&brand=…`) sehingga tautan bisa dibagikan dan tahan refresh.
- **Halaman produk** — `/produk/[id]` dengan metadata SEO per produk, harga jastip vs harga store, swatch warna, daftar size, produk serupa, dan tombol order ke WhatsApp dengan pesan yang sudah terisi nama produk.
- **SEO** — metadata Open Graph/Twitter, `sitemap.xml` dan `robots.txt` yang di-generate otomatis dari data katalog.
- **Dark theme** dengan token warna dan font (Inter + Archivo) lewat `next/font`.

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3100
npm run build
npm start       # http://localhost:3100
```

Butuh Node.js 18.17+.

## Struktur

```
app/
  layout.js          # root layout: font, metadata default, OG
  page.js            # landing page (komposisi section)
  globals.css        # token warna, utility Tailwind
  not-found.js       # halaman 404
  robots.js          # /robots.txt
  sitemap.js         # /sitemap.xml dari lib/catalog.js
  produk/[id]/page.js# detail produk
components/
  Navbar, Footer, Hero, BrandMarquee, Featured, Catalog,
  BrandGrid, HowItWorks, FAQ, CTA,
  ProductCard, ProductArt
lib/
  catalog.js         # SATU SUMBER DATA: brand, kategori, produk, kontak
  seo.js             # base URL untuk metadata & sitemap
public/
  logo-*.png, og.jpg, products/*.jpg
```

## Mengubah konten

Semua konten bisnis ada di [`lib/catalog.js`](lib/catalog.js) — tidak perlu menyentuh komponen.

- **Kontak & sosial** — objek `site`: nomor WhatsApp, channel WA, Instagram, area layanan, rekening, jam order.
- **Brand** — array `brands` (nama, huruf inisial, warna aksen, catatan produk).
- **Kategori** — array `categories` (slug + label filter).
- **Produk** — array `products`:

```js
{
  id: 'ad-superstar-white-brown',   // slug URL: /produk/<id>
  name: 'Superstar — White / Brown',
  brand: 'adidas',                  // harus cocok dengan slug di brands
  category: 'sneakers',             // harus cocok dengan slug di categories
  priceMin: 865500,                 // harga jastip, sudah termasuk fee
  compareAt: 1900000,               // harga store (opsional, tampil dicoret)
  image: '/products/ad-superstar-white-brown.jpg',
  badge: 'Sale',                    // opsional; produk ber-badge tampil di "Produk unggulan"
  colors: ['#F5F5F5', '#7C5B45'],   // swatch warna di kartu produk
  sizes: ['39', '40', '41', '42', '43', '44'],
  desc: 'Deskripsi singkat yang tampil di halaman produk.',
}
```

Menambah produk baru: taruh foto di `public/products/<id>.jpg`, lalu tambahkan entri di `products`. Sitemap dan halaman detail ikut ter-generate otomatis saat build. Section "Produk unggulan" mengambil satu produk ber-`badge` per brand, jadi cukup beri `badge` pada produk yang ingin ditonjolkan.

## Environment variable

| Variabel | Wajib | Keterangan |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | tidak | Domain produksi, mis. `https://jast.brand`. Jika kosong, dipakai `VERCEL_PROJECT_PRODUCTION_URL` (otomatis di Vercel), lalu fallback ke `http://localhost:3100`. |

## Deploy

Repo ini siap deploy ke Vercel: import repo, framework terdeteksi otomatis sebagai Next.js, lalu set `NEXT_PUBLIC_SITE_URL` bila memakai domain custom.
