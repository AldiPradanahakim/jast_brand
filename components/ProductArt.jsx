// Placeholder produk: dipakai kalau belum ada foto asli
// (gambar: silhouette sneaker generik + nama brand)
export default function ProductArt({ brand, product, className = '' }) {
  const accent = brand?.accent || '#D4D4D8';
  const label = brand?.letter || brand?.name?.slice(0, 2)?.toUpperCase() || 'JB';

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 50% 0%, ${accent}22 0%, #101014 55%, #0d0d10 100%)`,
      }}
    >
      <div className="grain absolute inset-0 opacity-40" />
      {/* grid lines */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.13]" aria-hidden>
        <defs>
          <pattern id="g" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="#ffffff" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#g)" />
      </svg>

      <div className="relative flex flex-col items-center gap-3">
        <span
          className="font-display text-[52px] font-black leading-none tracking-tighter"
          style={{ color: accent, opacity: 0.9 }}
        >
          {label}
        </span>
        {product?.name && (
          <span className="max-w-[80%] text-center text-[11px] uppercase tracking-[0.18em] text-zinc-500">
            {product.name}
          </span>
        )}
      </div>

      <span className="absolute bottom-3 right-3 rounded-full border border-white/10 bg-black/40 px-2 py-0.5 text-[10px] tracking-wider text-zinc-500">
        FOTO MENYUSUL
      </span>
    </div>
  );
}
