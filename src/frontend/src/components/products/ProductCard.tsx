import { Badge } from "@/components/ui/badge";
import { useNavigate } from "@tanstack/react-router";
import { Bookmark, BookmarkCheck, Flame, Package } from "lucide-react";
import type { Product } from "../../backend";

interface ProductCardProps {
  product: Product;
  onToggleShortlist?: (id: bigint) => void;
  isShortlistPending?: boolean;
  showTrendingBadge?: boolean;
}

export default function ProductCard({
  product,
  onToggleShortlist,
  isShortlistPending,
  showTrendingBadge = true,
}: ProductCardProps) {
  const navigate = useNavigate();
  const isLowStock = Number(product.stock) < 10;
  const hasDiscount = Number(product.discountPercent) > 0;

  return (
    <button
      type="button"
      className="bg-card rounded-2xl card-glow overflow-hidden card-hover cursor-pointer text-left w-full relative group"
      onClick={() =>
        navigate({
          to: "/products/$productId",
          params: { productId: product.id.toString() },
        })
      }
    >
      {/* Product Image */}
      <div className="relative h-36 bg-muted overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-saffron/10 to-maroon/10">
            <Package size={32} className="text-muted-foreground/40" />
          </div>
        )}

        {/* Top-left: Trending takes priority over low stock */}
        {showTrendingBadge && product.isTrending ? (
          <div className="absolute top-2 left-2">
            <span className="flex items-center gap-0.5 gradient-saffron text-ivory text-[10px] font-bold px-2 py-0.5 rounded-full shadow-saffron-glow animate-pulse-soft">
              <Flame size={9} className="animate-flame" />
              Hot
            </span>
          </div>
        ) : isLowStock ? (
          <div className="absolute top-2 left-2">
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              Low Stock
            </span>
          </div>
        ) : null}

        {/* Top-right: shortlist button only — discount shown in price row */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleShortlist?.(product.id);
          }}
          disabled={isShortlistPending}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 shadow-sm flex items-center justify-center transition-all hover:scale-110 active:scale-95 disabled:opacity-50"
        >
          {product.isShortlisted ? (
            <BookmarkCheck size={13} className="text-maroon" />
          ) : (
            <Bookmark size={13} className="text-muted-foreground" />
          )}
        </button>
      </div>

      {/* Product Info */}
      <div className="p-3">
        {/* Category label — small, muted, purposeful */}
        <p className="text-[9px] font-body font-bold text-saffron-dark uppercase tracking-widest mb-1 truncate">
          {product.category}
        </p>
        <h3 className="font-display font-bold text-sm text-foreground leading-tight line-clamp-1 mb-2">
          {product.name}
        </h3>

        {/* Price row */}
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-baseline gap-1 min-w-0">
            <span className="font-display font-bold text-base text-maroon leading-none">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>
            {hasDiscount && Number(product.mrp) > 0 && (
              <span className="font-body text-[11px] text-muted-foreground line-through truncate">
                ₹{Number(product.mrp).toLocaleString("en-IN")}
              </span>
            )}
          </div>
          {hasDiscount ? (
            <span className="flex-shrink-0 text-[9px] font-body font-bold gradient-saffron text-ivory px-1.5 py-0.5 rounded-full">
              {Number(product.discountPercent)}% OFF
            </span>
          ) : (
            <Badge
              variant={isLowStock ? "destructive" : "secondary"}
              className="flex-shrink-0 text-[9px] px-1.5 py-0 rounded-full font-body font-semibold"
            >
              {Number(product.stock)}
            </Badge>
          )}
        </div>
        {product.unit?.trim() && (
          <p className="text-[10px] text-muted-foreground font-body mt-0.5">
            {product.unit}
          </p>
        )}
      </div>
    </button>
  );
}
