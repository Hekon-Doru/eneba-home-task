import type { Product } from '../types/product';
import { formatPrice, formatDiscount, formatCashback } from '../utils/formatPrice';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="bg-eneba-card border-2 border-eneba-border rounded-md overflow-hidden">
      {/* Cover Image */}
      <div className="relative aspect-[3/4] w-full">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-eneba-purple/50 flex items-center justify-center text-white/50">
            No image
          </div>
        )}
        {/* Cashback Badge */}
        {product.cashback_percent > 0 && (
          <div className="absolute left-3 bottom-3 rounded-full px-3 py-1 bg-teal-300">
            <span className="text-[11px] font-bold tracking-wide text-[#053B3B]">
              {formatCashback(product.cashback_percent)}
            </span>
          </div>
        )}
      </div>

      {/* Platform Strip */}
      <div className="bg-black/35 h-8 flex items-center justify-center">
        <span className="text-xs text-white/80">{product.platform}</span>
      </div>

      {/* Details Block */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="text-sm font-semibold text-white line-clamp-2">
          {product.title}
        </h3>

        {/* Region Tag */}
        <div className="text-xs font-bold tracking-widest text-emerald-400">
          {product.region}
        </div>

        {/* Pricing Block */}
        <div className="space-y-1">
          {/* From row */}
          {product.discount_percent > 0 && (
            <div className="text-xs text-white/70">
              From{' '}
              <span className="line-through text-white/40">
                {formatPrice(product.price)}
              </span>{' '}
              <span className="text-emerald-400 font-bold">
                {formatDiscount(product.discount_percent)}
              </span>
            </div>
          )}

          {/* Big price */}
          <div className="text-2xl font-extrabold text-white leading-none">
            {formatPrice(product.final_price)}
          </div>

          {/* Cashback line (repeated) */}
          {product.cashback_percent > 0 && (
            <div className="text-xs text-emerald-400 font-semibold">
              {formatCashback(product.cashback_percent)}
            </div>
          )}
        </div>

        {/* Footer Row */}
        <div className="flex items-center gap-2 text-white/70 text-xs pt-2">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <span>{product.wishlist_count}</span>
        </div>
      </div>
    </article>
  );
}
