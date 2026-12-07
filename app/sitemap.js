import { products } from '@/lib/catalog';
import { siteUrl } from '@/lib/seo';

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    ...products.map((p) => ({
      url: `${siteUrl}/produk/${p.id}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
  ];
}
