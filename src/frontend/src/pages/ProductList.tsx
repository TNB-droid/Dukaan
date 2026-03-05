import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Package, Plus, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import ProductCard from "../components/products/ProductCard";
import { useProducts, useToggleShortlist } from "../hooks/useQueries";

export default function ProductList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const { data: products = [], isLoading } = useProducts();
  const toggleShortlist = useToggleShortlist();

  const categories = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.category))).filter(
      Boolean,
    );
    return cats.sort();
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchCat =
        categoryFilter === "all" || p.category === categoryFilter;
      return matchSearch && matchCat;
    });
  }, [products, search, categoryFilter]);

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
      <div className="px-4 pt-5 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1 h-10 rounded-full bg-saffron flex-shrink-0" />
          <div>
            <h2 className="font-display text-xl font-bold text-foreground leading-none">
              My Products
            </h2>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              {isLoading
                ? "Loading…"
                : `${filtered.length} item${filtered.length !== 1 ? "s" : ""}`}
            </p>
          </div>
        </div>
        <button
          type="button"
          data-ocid="product.primary_button"
          onClick={() => navigate({ to: "/products/new" })}
          className="gradient-saffron text-ivory font-body font-bold text-sm px-4 py-2 rounded-xl shadow-saffron-glow flex items-center gap-1.5 shimmer-hover"
        >
          <Plus size={15} />
          Add Product
        </button>
      </div>

      {/* Search & Filter */}
      <div className="px-4 pt-4 pb-3 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            data-ocid="product.search_input"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card border-border rounded-xl font-body text-sm"
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            size={14}
            className="text-muted-foreground flex-shrink-0"
          />
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger
              data-ocid="product.category.select"
              className="flex-1 bg-card border-border rounded-xl font-body text-sm h-9"
            >
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-4 pb-4">
        {isLoading ? (
          <div
            className="grid grid-cols-2 gap-3"
            data-ocid="product.loading_state"
          >
            {["a", "b", "c", "d", "e", "f"].map((k) => (
              <div
                key={`skeleton-product-${k}`}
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
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="product.empty_state"
          >
            <div className="w-20 h-20 rounded-3xl gradient-festive flex items-center justify-center mb-4 shadow-maroon-glow">
              <Package size={32} className="text-ivory" />
            </div>
            <h3 className="font-display font-bold text-foreground mb-1 text-lg">
              No Products Found
            </h3>
            <p className="text-sm text-muted-foreground font-body mb-4">
              {search || categoryFilter !== "all"
                ? "Try adjusting your filters"
                : "Add your first product to get started"}
            </p>
            {!search && categoryFilter === "all" && (
              <button
                type="button"
                data-ocid="product.empty_state.button"
                onClick={() => navigate({ to: "/products/new" })}
                className="gradient-saffron text-ivory font-body font-semibold text-sm px-6 py-3 rounded-xl shadow-saffron-glow shimmer-hover"
              >
                Add Product
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((product, index) => (
              <div
                key={product.id.toString()}
                data-ocid={`product.item.${index + 1}`}
              >
                <ProductCard
                  product={product}
                  onToggleShortlist={handleToggleShortlist}
                  isShortlistPending={toggleShortlist.isPending}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        type="button"
        data-ocid="product.open_modal_button"
        onClick={() => navigate({ to: "/products/new" })}
        className="fixed bottom-24 right-4 w-14 h-14 gradient-saffron rounded-full shadow-saffron-glow flex items-center justify-center z-30 hover:scale-110 active:scale-95 transition-transform"
      >
        <Plus size={24} className="text-ivory" />
      </button>
    </div>
  );
}
