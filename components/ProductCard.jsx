import Link from 'next/link';
import ProductArt from './ProductArt';
import { brandsBySlug, rupiah } from '@/lib/catalog';

export default function ProductCard({ product }) {
  const brand = brandsBySlug[product.brand];

  return (
    <Link
      href={`/produk/${product.id}`}
      className="group card-surface overflow-hidden transition duration-300 hover:border-zinc-600 hover:shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            className="zoom-img h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <ProductArt brand={brand} product={product} className="zoom-img" />
        )}

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-ink">
            {product.badge}
          </span>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-center pb-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold text-ink">
            Lihat detail
          </span>
        </div>
      </div>

      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.14em] text-zinc-500">{brand?.name}</span>
          {product.colors?.length > 0 && (
            <span className="flex items-center gap-1">
              {product.colors.slice(0, 3).map((c, i) => (
                <span
                  key={i}
                  className="h-2.5 w-2.5 rounded-full ring-1 ring-inset ring-white/20"
                  style={{ background: c }}
                />
              ))}
            </span>
          )}
        </div>
        <h3 className="line-clamp-1 text-[14.5px] font-medium text-zinc-100">{product.name}</h3>
        <p className="flex flex-wrap items-baseline gap-x-2 text-[14px] font-semibold text-accent">
          {rupiah(product.priceMin)}
          {product.compareAt > product.priceMin && (
            <span className="text-[12px] font-normal text-zinc-600 line-through">
              {rupiah(product.compareAt)}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
