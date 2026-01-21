import type { Product } from '../types/product';
import { formatPrice, formatDiscount, formatCashbackAmount } from '../utils/formatPrice';
import steamLogo from '../assets/Steam-Logo.svg';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const hasCashback = product.cashback_percent > 0;
  const hasDiscount = product.discount_percent > 0;
  const wishlistCount = product.wishlist_count.toLocaleString();

  return (
    <article className="bg-eneba-card border-2 border-eneba-border rounded-sm overflow-hidden flex flex-col">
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

        <div className="absolute inset-x-0 bottom-0 bg-black/35 backdrop-blur-sm h-8 flex items-center justify-center gap-2 px-3">
          {product.platform.toLowerCase() === 'steam' && (
            <img src={steamLogo} alt="Steam" className="h-4 w-auto" />
          )}
          <span className="text-xs text-white/80">{product.platform}</span>
        </div>

        {hasCashback && (
          <div className="absolute left-0 bottom-11 px-3 py-1 bg-teal-300 flex items-center gap-2">
            <svg
              className="w-4 h-4 text-[#053B3B]"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6.55768 14.5095C8.12445 14.8566 9.76387 14.6269 11.1749 13.8626C12.586 13.0983 13.674 11.8506 14.2392 10.3487C14.8044 8.84672 14.8088 7.1913 14.2517 5.68633C13.6946 4.18137 12.6134 2.92785 11.2065 2.15593C9.79954 1.384 8.1614 1.14548 6.59277 1.48414C5.02415 1.8228 3.6303 2.71594 2.66718 3.99953C1.70407 5.28313 1.23625 6.87109 1.34969 8.47182C1.46308 10.0726 2.15012 11.5787 3.28463 12.7137L4.37371 13.8028M1.47198 13.8013H4.37233V10.901"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M8 5.25v5.5M5.25 8h5.5"
              />
            </svg>
            <span className="text-[11px] font-bold tracking-wide text-[#053B3B] uppercase">
              Cashback
            </span>
          </div>
        )}
      </div>

      <div className="p-4 space-y-3 flex-1">
        <h3 className="text-sm font-semibold text-white line-clamp-2">
          {product.title}
        </h3>

        <div className="text-xs font-bold tracking-widest text-emerald-400">
          {product.region?.toUpperCase()}
        </div>

        <div className="space-y-2">
          <div className="text-xs text-white/70 flex items-center gap-2 flex-wrap">
            <span>From</span>
            {hasDiscount ? (
              <>
                <span className="line-through text-white/40">{formatPrice(product.price)}</span>
                <span className="text-emerald-400 font-bold">{formatDiscount(product.discount_percent)}</span>
              </>
            ) : (
              <span className="text-white/80">{formatPrice(product.price)}</span>
            )}
          </div>

          <div className="text-2xl font-extrabold text-white leading-none">
            {formatPrice(product.final_price)}
          </div>

          {hasCashback && (
            <div className="text-xs text-emerald-400 font-semibold">
              Cashback: {formatCashbackAmount(product.final_price, product.cashback_percent)}
            </div>
          )}
        </div>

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
          <span>{wishlistCount}</span>
        </div>
      </div>
    </article>
  );
}
