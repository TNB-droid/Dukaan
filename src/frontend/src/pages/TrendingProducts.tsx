import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Flame, Package, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import ProductCard from "../components/products/ProductCard";
import { useToggleShortlist, useTrendingProducts } from "../hooks/useQueries";

export default function TrendingProducts() {
  const navigate = useNavigate();
  const { data: products = [], isLoading } = useTrendingProducts();
  const toggleShortlist = useToggleShortlist();

  const handleToggleShortlist = async (id: bigint) => {
    try {
      await toggleShortlist.mutateAsync(id);
      const product = products.find((p) => p.id === id);
      toast.success(
        product?.isShortlisted
          ? "Removed from shortlist"
          : "Added to shortlist",
      );
    } catch {
      toast.error("Failed to update shortlist");
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 flex items-center gap-3">
        <div className="w-10 h-10 gradient-saffron rounded-xl flex items-center justify-center shadow-saffron-glow flex-shrink-0">
          <Flame size={20} className="text-ivory animate-flame" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-display text-xl font-bold text-foreground leading-none">
            Trending Now
          </h2>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            {isLoading
              ? "Loading..."
              : `${products.length} hot product${products.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <TrendingUp size={18} className="text-saffron flex-shrink-0" />
      </div>

      {/* Products Grid */}
      <div className="px-4 pt-4 pb-4">
        {isLoading ? (
          <div
            className="grid grid-cols-2 gap-3"
            data-ocid="trending.loading_state"
          >
            {["a", "b", "c", "d"].map((k) => (
              <div
                key={`skeleton-trending-${k}`}
                className="bg-card rounded-2xl overflow-hidden card-glow"
              >
                <Skeleton className="h-36 w-full" />
                <div className="p-3 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="trending.empty_state"
          >
            <div className="w-20 h-20 rounded-3xl gradient-saffron flex items-center justify-center mb-4 shadow-saffron-glow">
              <Flame size={36} className="text-ivory" />
            </div>
            <h3 className="font-display font-bold text-foreground mb-1 text-lg">
              No Trending Products
            </h3>
            <p className="text-sm text-muted-foreground font-body mb-4">
              Mark products as trending from their detail page
            </p>
            <button
              type="button"
              data-ocid="trending.browse.button"
              onClick={() => navigate({ to: "/products" })}
              className="gradient-saffron text-ivory font-body font-semibold text-sm px-6 py-3 rounded-xl shadow-saffron-glow shimmer-hover"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {products.map((product, index) => (
              <div
                key={product.id.toString()}
                className="relative"
                data-ocid={`trending.item.${index + 1}`}
              >
                {/* Trending badge ribbon */}
                <div className="absolute top-0 left-0 right-0 z-10 flex justify-center">
                  <span className="gradient-saffron text-ivory text-[10px] font-bold px-3 py-1 rounded-b-xl shadow-saffron-glow flex items-center gap-1 animate-pulse-soft">
                    <Flame size={9} />
                    TRENDING
                  </span>
                </div>
                <ProductCard
                  product={product}
                  onToggleShortlist={handleToggleShortlist}
                  isShortlistPending={toggleShortlist.isPending}
                  showTrendingBadge={false}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 text-center">
        <p className="text-[11px] text-muted-foreground font-body">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-saffron transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
