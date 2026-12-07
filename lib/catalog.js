// ============================================================
//  KATALOG JAST.BRAND
//  Semua konten produk & brand diedit dari file ini saja.
//  - Foto produk: /public/products/<slug>.jpg
//  - Harga: priceMin = harga jastip (sudah termasuk fee jastip),
//    compareAt = harga normal di store (opsional, tampil dicoret).
// ============================================================

export const site = {
  name: 'jast.brand',
  handle: '@jast.brand',
  tagline: 'Jastip all brand. 100% original.',
  instagram: 'https://www.instagram.com/jast.brand/',
  whatsappChannel: 'https://whatsapp.com/channel/0029VbDgvDV4o7qLZfUbHy3P',
  // Ganti dengan nomor WA admin, format internasional tanpa "+" & spasi
  whatsappNumber: '6281234567890',
  location: 'Karawang | Jakarta | Bekasi',
  payment: ['BCA — a/n Fadhil RF', 'Mandiri — a/n Fadhil RF'],
  hours: 'Order dibuka setiap hari, 08.00 – 22.00 WIB',
};

export const categories = [
  { slug: 'all', label: 'Semua' },
  { slug: 'sneakers', label: 'Sneakers' },
  { slug: 'flats', label: 'Flats' },
  { slug: 'apparel', label: 'Apparel' },
  { slug: 'bags', label: 'Bags' },
  { slug: 'accessories', label: 'Accessories' },
  { slug: 'beauty', label: 'Beauty' },
  { slug: 'watches', label: 'Watches' },
  { slug: 'gadgets', label: 'Gadgets' },
];

export const brands = [
  { slug: 'adidas', name: 'Adidas', letter: 'A', accent: '#B6E3F4', note: 'Superstar, Samba, Gazelle' },
  { slug: 'puma', name: 'Puma', letter: 'P', accent: '#FFD9A0', note: 'Oracle, Speedcat, Suede' },
  { slug: 'new-balance', name: 'New Balance', letter: 'NB', accent: '#D1D5DB', note: '9060, 2002R, 530' },
  { slug: 'nike', name: 'Nike', letter: 'N', accent: '#F5F5F5', note: 'Air Force, Dunk, Jordan, Tech Fleece' },
  { slug: 'converse', name: 'Converse', letter: 'C', accent: '#F2C6C6', note: 'Chuck 70, Run Star' },
  { slug: 'vans', name: 'Vans', letter: 'V', accent: '#EDEDED', note: 'Old Skool, Knu Skool' },
  { slug: 'asics', name: 'Asics', letter: 'AS', accent: '#C7D2FE', note: 'Gel-Kayano, Gel-1130' },
  { slug: 'the-north-face', name: 'The North Face', letter: 'TNF', accent: '#FCA5A5', note: 'Nuptse, Denali, Fleece' },
  { slug: 'carhartt', name: 'Carhartt WIP', letter: 'CW', accent: '#FCD34D', note: 'Detroit Jacket, Hoodie' },
  { slug: 'stussy', name: 'Stüssy', letter: 'S', accent: '#A7F3D0', note: 'Tee 8 Ball, Big Ol Jean' },
  { slug: 'supreme', name: 'Supreme', letter: 'SUP', accent: '#F87171', note: 'Box Logo, Tee, Cap' },
  { slug: 'coach', name: 'Coach', letter: 'CO', accent: '#E5D5C0', note: 'Tabby, Swinger, Wallet' },
  { slug: 'skechers', name: 'Skechers', letter: 'SK', accent: '#BFDBFE', note: "D'Lites, Uno" },
  { slug: 'levis', name: "Levi's", letter: 'LV', accent: '#FCA5A5', note: '501, Trucker Jacket' },
  { slug: 'light-as-feet', name: 'Light As Feet', letter: 'LF', accent: '#E7D8C4', note: 'Flats, slip-on, sandal' },
  { slug: 'cerave', name: 'CeraVe', letter: 'CV', accent: '#BAE6FD', note: 'Cleanser, Moisturizer' },
  { slug: 'the-ordinary', name: 'The Ordinary', letter: 'TO', accent: '#E5E7EB', note: 'Niacinamide, Serum' },
  { slug: 'casio', name: 'Casio', letter: 'CA', accent: '#FDE68A', note: 'G-Shock, Vintage' },
  { slug: 'apple', name: 'Apple', letter: '', accent: '#D4D4D8', note: 'AirPods, Watch, iPhone' },
  { slug: 'sony', name: 'Sony', letter: 'SONY', accent: '#C4B5FD', note: 'WH-1000XM, PS5' },
  { slug: 'jbl', name: 'JBL', letter: 'JBL', accent: '#FDBA74', note: 'Tune, Go, Charge' },
];

// helper: harga tampil
export const rupiah = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

// Harga di bawah diambil dari postingan Instagram @jast.brand
// ("... sdh jastip" = sudah termasuk fee jastip, belum ongkir).
export const products = [
  {
    id: 'ad-superstar-white-brown',
    name: 'Superstar — White / Brown',
    brand: 'adidas',
    category: 'sneakers',
    priceMin: 865500,
    compareAt: 1900000,
    image: '/products/ad-superstar-white-brown.jpg',
    badge: 'Sale',
    colors: ['#F5F5F5', '#7C5B45'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    desc: 'Superstar kulit putih dengan stripe cokelat, shell toe klasik. Ready di store, harga sudah termasuk fee jastip.',
  },
  {
    id: 'ad-superstar-white-navy',
    name: 'Superstar — White / Navy',
    brand: 'adidas',
    category: 'sneakers',
    priceMin: 665500,
    compareAt: 1700000,
    image: '/products/ad-superstar-white-navy.jpg',
    badge: 'Termurah',
    colors: ['#F5F5F5', '#1E3A8A'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    desc: 'Colourway putih navy, paling gampang dipadukan. Stok terbatas per size.',
  },
  {
    id: 'ad-superstar-black-cream',
    name: 'Superstar — Black / Cream',
    brand: 'adidas',
    category: 'sneakers',
    priceMin: 765500,
    compareAt: 2000000,
    image: '/products/ad-superstar-black-cream.jpg',
    badge: 'Sale',
    colors: ['#1A1A1D', '#EFE6D2'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    desc: 'Upper kulit hitam dengan shell toe & midsole cream, lettering SUPERSTAR gold. Sudah termasuk fee jastip.',
  },
  {
    id: 'ad-superstar-olive',
    name: 'Superstar — Olive',
    brand: 'adidas',
    category: 'sneakers',
    priceMin: 865500,
    compareAt: 2000000,
    image: '/products/ad-superstar-olive.jpg',
    badge: 'Sale',
    colors: ['#6B7A4B', '#F5F5F5'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    desc: 'Olive suede dengan tiga stripe putih, edisi warna yang jarang masuk Indonesia.',
  },
  {
    id: 'ad-superstar-grey-neon',
    name: 'Superstar — Grey / Neon',
    brand: 'adidas',
    category: 'sneakers',
    priceMin: 955500,
    compareAt: 2000000,
    image: '/products/ad-superstar-grey-neon.jpg',
    badge: 'Hot',
    colors: ['#3F3F46', '#BEF264'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    desc: 'Abu gelap dengan aksen neon di stripe dan heel tab. Colourway paling dicari di feed.',
  },
  {
    id: 'pu-oracle-black-grey',
    name: 'Oracle — Black / Grey',
    brand: 'puma',
    category: 'sneakers',
    priceMin: 965500,
    compareAt: 1999000,
    image: '/products/pu-oracle-black-grey.jpg',
    badge: 'Sale',
    colors: ['#2B2F36', '#9CA3AF'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    desc: 'Chunky runner Puma dengan midsole NITRO, upper mesh hitam-abu dan formstrip putih. Nyaman buat harian.',
  },
  {
    id: 'pu-suede-dusty-pink',
    name: 'Suede — Mauve',
    brand: 'puma',
    category: 'sneakers',
    priceMin: 765500,
    compareAt: 1499000,
    image: '/products/pu-suede-dusty-pink.jpg',
    badge: 'Sale',
    colors: ['#9E8887', '#F5F5F5'],
    sizes: ['39', '40', '41', '42', '43'],
    desc: 'Suede mauve berpori dengan formstrip putih dan sol gum. Model final dikonfirmasi admin saat order.',
  },
  {
    id: 'nb-574-tan',
    name: '574 — Tan / Gum',
    brand: 'new-balance',
    category: 'sneakers',
    priceMin: 899500,
    compareAt: 1699000,
    image: '/products/nb-574-tan.jpg',
    badge: 'Sale',
    colors: ['#B9A38C', '#E8DCC8'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    desc: 'New Balance 574 (ML574EVG), upper suede-mesh tan dengan sol gum kuning. Box & tag lengkap.',
  },
  {
    id: 'laf-flats-leopard',
    name: 'Flats — Leopard',
    brand: 'light-as-feet',
    category: 'flats',
    priceMin: 199900,
    image: '/products/laf-flats-leopard.jpg',
    badge: 'Ready',
    colors: ['#8B6B4A', '#2B2118'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    desc: 'Flats motif leopard dengan strap, ringan dan empuk. Harga sudah termasuk fee jastip.',
  },
  {
    id: 'laf-flats-black-mesh',
    name: 'Flats — Black Mesh',
    brand: 'light-as-feet',
    category: 'flats',
    priceMin: 199900,
    image: '/products/laf-flats-black-mesh.jpg',
    badge: 'Ready',
    colors: ['#111111'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    desc: 'Flats hitam bahan mesh berpori, adem buat harian. Sudah termasuk fee jastip.',
  },
  {
    id: 'laf-flats-black',
    name: 'Flats — Black',
    brand: 'light-as-feet',
    category: 'flats',
    priceMin: 199900,
    image: '/products/laf-flats-black.jpg',
    badge: 'Ready',
    colors: ['#111111'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    desc: 'Flats hitam polos, model paling gampang dipadukan. Stok size terbatas.',
  },
];

// ---- helper query ----
export const brandsBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));

export function getBrand(slug) {
  return brandsBySlug[slug];
}

export function getProduct(id) {
  return products.find((p) => p.id === id);
}

export function productsByBrand(slug) {
  return products.filter((p) => p.brand === slug);
}

export function brandCounts() {
  const out = {};
  for (const p of products) out[p.brand] = (out[p.brand] || 0) + 1;
  return out;
}

export const waLink = (text) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
