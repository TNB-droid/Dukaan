import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Bookmark, BookmarkX, Flame, IndianRupee, Package } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "../backend";
import {
  useShortlistedProducts,
  useToggleShortlist,
} from "../hooks/useQueries";

interface ShortlistCardProps {
  product: Product;
  onRemove: (id: bigint) => void;
  isRemoving: boolean;
}

function ShortlistCard({ product, onRemove, isRemoving }: ShortlistCardProps) {
  const navigate = useNavigate();
  const isLowStock = Number(product.stock) < 10;

  return (
    <div className="bg-card rounded-2xl card-glow overflow-hidden card-hover">
      <button
        type="button"
        className="cursor-pointer w-full text-left"
        onClick={() =>
          navigate({
            to: "/products/$productId",
            params: { productId: product.id.toString() },
          })
        }
      >
        {/* Image */}
        <div className="relative h-32 bg-muted overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-saffron/10 to-maroon/10">
              <Package size={28} className="text-muted-foreground/40" />
            </div>
          )}
          {/* Category overlay */}
          {product.category && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-2 pt-4 pb-1.5">
              <span className="text-[9px] font-body font-bold text-white/90 uppercase tracking-widest">
                {product.category}
              </span>
            </div>
          )}
          {product.isTrending && (
            <span className="absolute top-2 left-2 flex items-center gap-0.5 gradient-saffron text-ivory text-[10px] font-bold px-2 py-0.5 rounded-full shadow-saffron-glow animate-pulse-soft">
              <Flame size={9} /> Hot
            </span>
          )}
        </div>

        {/* Info */}
        <div className="p-3 pb-2">
          <h3 className="font-display font-bold text-sm text-foreground leading-tight line-clamp-1 mb-1.5">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-0.5">
              <IndianRupee size={12} className="text-maroon" />
              <span className="font-display font-bold text-base text-maroon leading-none">
                {Number(product.price).toLocaleString("en-IN")}
              </span>
            </div>
            <Badge
              variant={isLowStock ? "destructive" : "secondary"}
              className="text-[9px] px-1.5 py-0 rounded-full"
            >
              {Number(product.stock)}
            </Badge>
          </div>
        </div>
      </button>

      {/* Remove Button */}
      <div className="px-3 pb-3">
        <button
          type="button"
          onClick={() => onRemove(product.id)}
          disabled={isRemoving}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-maroon/10 text-maroon hover:bg-maroon hover:text-ivory transition-all duration-200 font-body font-semibold text-xs disabled:opacity-50"
        >
          <BookmarkX size={13} />
          Remove
        </button>
      </div>
    </div>
  );
}

export default function Shortlist() {
  const navigate = useNavigate();
  const { data: products = [], isLoading } = useShortlistedProducts();
  const toggleShortlist = useToggleShortlist();

  const handleRemove = async (id: bigint) => {
    try {
      await toggleShortlist.mutateAsync(id);
      toast.success("Removed from shortlist");
    } catch {
      toast.error("Failed to remove from shortlist");
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 flex items-center gap-3">
        <div className="w-10 h-10 gradient-maroon rounded-xl flex items-center justify-center shadow-maroon-glow flex-shrink-0">
          <Bookmark size={19} className="text-ivory" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-display text-xl font-bold text-foreground leading-none">
            My Shortlist
          </h2>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            {products.length} saved product{products.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 pt-4 pb-4">
        {isLoading ? (
          <div
            className="grid grid-cols-2 gap-3"
            data-ocid="shortlist.loading_state"
          >
            {["a", "b", "c", "d"].map((k) => (
              <div
                key={`skeleton-shortlist-${k}`}
                className="bg-card rounded-2xl overflow-hidden card-glow"
              >
                <Skeleton className="h-32 w-full" />
                <div className="p-3 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-8 w-full mt-2" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="shortlist.empty_state"
          >
            <div className="w-20 h-20 rounded-3xl gradient-maroon flex items-center justify-center mb-4 shadow-maroon-glow">
              <Bookmark size={32} className="text-ivory" />
            </div>
            <h3 className="font-display font-bold text-foreground mb-1 text-lg">
              No Shortlisted Products
            </h3>
            <p className="text-sm text-muted-foreground font-body mb-4">
              Save products you want to track quickly
            </p>
            <button
              type="button"
              data-ocid="shortlist.browse.button"
              onClick={() => navigate({ to: "/products" })}
              className="gradient-maroon text-ivory font-body font-semibold text-sm px-6 py-3 rounded-xl shadow-maroon-glow shimmer-hover"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {products.map((product, index) => (
              <div
                key={product.id.toString()}
                data-ocid={`shortlist.item.${index + 1}`}
              >
                <ShortlistCard
                  product={product}
                  onRemove={handleRemove}
                  isRemoving={toggleShortlist.isPending}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
