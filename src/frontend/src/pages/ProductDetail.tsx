import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Edit,
  Flame,
  Package,
  Ruler,
  Shield,
  Tag,
  Trash2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import {
  useDeleteProduct,
  useProductById,
  useSetTrending,
  useToggleShortlist,
} from "../hooks/useQueries";

export default function ProductDetail() {
  const { productId } = useParams({ from: "/products/$productId" });
  const navigate = useNavigate();
  const id = BigInt(productId);

  const { data: product, isLoading, error } = useProductById(id);
  const deleteProduct = useDeleteProduct();
  const setTrending = useSetTrending();
  const toggleShortlist = useToggleShortlist();

  const handleDelete = async () => {
    try {
      await deleteProduct.mutateAsync(id);
      toast.success("Product deleted");
      navigate({ to: "/products" });
    } catch {
      toast.error("Failed to delete product");
    }
  };

  const handleToggleTrending = async () => {
    if (!product) return;
    try {
      await setTrending.mutateAsync({
        productId: id,
        isTrending: !product.isTrending,
      });
      toast.success(
        product.isTrending ? "Removed from trending" : "Marked as trending",
      );
    } catch {
      toast.error("Failed to update trending status");
    }
  };

  const handleToggleShortlist = async () => {
    if (!product) return;
    try {
      await toggleShortlist.mutateAsync(id);
      toast.success(
        product.isShortlisted ? "Removed from shortlist" : "Added to shortlist",
      );
    } catch {
      toast.error("Failed to update shortlist");
    }
  };

  if (isLoading) {
    return (
      <div className="animate-fade-in" data-ocid="product.loading_state">
        <div className="px-4 pt-4">
          <Skeleton className="h-8 w-8 rounded-xl mb-4" />
          <Skeleton className="h-56 w-full rounded-none mb-4" />
          <Skeleton className="h-6 w-32 mb-2" />
          <Skeleton className="h-8 w-48 mb-4" />
          <Skeleton className="h-20 w-full" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="px-4 pt-4" data-ocid="product.error_state">
        <button
          type="button"
          onClick={() => navigate({ to: "/products" })}
          className="flex items-center gap-2 text-muted-foreground mb-4"
        >
          <ArrowLeft size={18} /> Back
        </button>
        <div className="text-center py-16">
          <p className="text-destructive font-body">Product not found</p>
        </div>
      </div>
    );
  }

  const isLowStock = Number(product.stock) < 10;
  const hasMrp = Number(product.mrp) > 0;
  const hasWholesale = Number(product.wholesalePrice) > 0;
  const hasDiscount = Number(product.discountPercent) > 0;
  const hasUnit = product.unit && product.unit.trim().length > 0;
  const hasAmenities = product.amenities && product.amenities.length > 0;
  const hasTags = product.tags && product.tags.length > 0;
  const hasWarranty = product.warranty && product.warranty.trim().length > 0;

  return (
    <div className="animate-fade-in pb-28">
      {/* Back + Actions */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <button
          type="button"
          data-ocid="product.back.button"
          onClick={() => navigate({ to: "/products" })}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="font-body text-sm font-medium">Products</span>
        </button>
        <div className="flex gap-2">
          <Button
            data-ocid="product.edit_button"
            variant="outline"
            size="icon"
            className="w-9 h-9 rounded-xl"
            onClick={() =>
              navigate({
                to: "/products/$productId/edit",
                params: { productId: productId },
              })
            }
          >
            <Edit size={15} />
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                data-ocid="product.delete_button"
                variant="destructive"
                size="icon"
                className="w-9 h-9 rounded-xl"
              >
                <Trash2 size={15} />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent data-ocid="product.dialog">
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Product?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete "{product.name}". This action
                  cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel data-ocid="product.cancel_button">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  data-ocid="product.confirm_button"
                  onClick={handleDelete}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Product Image — full-bleed, taller */}
      <div className="relative h-56 bg-muted overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-saffron/10 to-maroon/10">
            <Package size={56} className="text-muted-foreground/30" />
          </div>
        )}
        {/* Gradient overlay at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/80 to-transparent" />
        {/* Badges */}
        {product.isTrending && (
          <div className="absolute top-3 left-3">
            <span className="flex items-center gap-1 gradient-saffron text-ivory text-xs font-bold px-3 py-1 rounded-full shadow-saffron-glow">
              <Flame size={12} className="animate-flame" />
              Trending
            </span>
          </div>
        )}
        {hasDiscount && (
          <div className="absolute top-3 right-3">
            <span className="gradient-saffron text-ivory text-sm font-bold px-3 py-1 rounded-full shadow-saffron-glow">
              {Number(product.discountPercent)}% OFF
            </span>
          </div>
        )}
        {isLowStock && (
          <div className="absolute bottom-4 left-3">
            <Badge variant="destructive" className="shadow-sm text-xs">
              Low Stock — {Number(product.stock)} units left
            </Badge>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="px-4 space-y-4 pt-4">
        {/* Name & Category */}
        <div>
          <span className="inline-block text-[10px] font-body font-bold text-saffron-dark uppercase tracking-widest bg-saffron/10 px-2.5 py-1 rounded-full mb-2">
            {product.category}
          </span>
          <h2 className="font-display text-2xl font-bold text-foreground leading-tight">
            {product.name}
          </h2>
        </div>

        {/* Price Details */}
        <div className="section-card">
          <p className="text-[10px] font-body font-bold text-muted-foreground uppercase tracking-widest mb-3">
            Price Details
          </p>

          {/* Selling Price — large prominent */}
          <div className="flex items-end gap-3 flex-wrap mb-2">
            <div className="flex items-baseline gap-0.5">
              <span className="font-body text-lg text-maroon font-bold">₹</span>
              <span className="font-display font-bold text-3xl text-maroon leading-none">
                {Number(product.price).toLocaleString("en-IN")}
              </span>
            </div>
            {hasMrp && hasDiscount && (
              <span className="font-body text-base text-muted-foreground line-through">
                ₹{Number(product.mrp).toLocaleString("en-IN")}
              </span>
            )}
            {hasDiscount && (
              <Badge className="gradient-saffron text-ivory border-0 font-body font-bold text-sm px-2.5 py-1 shadow-saffron-glow">
                Save {Number(product.discountPercent)}%
              </Badge>
            )}
          </div>

          {/* Stock */}
          <div className="mb-2">
            <Badge
              variant={isLowStock ? "destructive" : "secondary"}
              className="text-sm px-3 py-1 rounded-xl"
            >
              {Number(product.stock)} units in stock
            </Badge>
          </div>

          {/* MRP (no discount) */}
          {hasMrp && !hasDiscount && (
            <div className="flex items-center gap-2 text-sm font-body text-muted-foreground mt-1">
              <span className="font-semibold">MRP:</span>
              <span>₹{Number(product.mrp).toLocaleString("en-IN")}</span>
            </div>
          )}

          {/* Wholesale Price */}
          {hasWholesale && (
            <div className="flex items-center gap-2 text-sm font-body mt-1 p-2 bg-muted/50 rounded-lg">
              <span className="font-semibold text-muted-foreground">
                Wholesale:
              </span>
              <span className="text-foreground font-bold">
                ₹{Number(product.wholesalePrice).toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-muted-foreground">
                (bulk/trade)
              </span>
            </div>
          )}

          {/* Unit */}
          {hasUnit && (
            <div className="flex items-center gap-2 text-sm font-body text-muted-foreground mt-1">
              <Ruler size={13} />
              <span>{product.unit}</span>
            </div>
          )}
        </div>

        {/* Description */}
        {product.description && (
          <div className="section-card">
            <p className="text-[10px] font-body font-bold text-muted-foreground uppercase tracking-widest mb-2">
              Description
            </p>
            <p className="text-sm font-body text-foreground leading-relaxed">
              {product.description}
            </p>
          </div>
        )}

        {/* Amenities & Features */}
        {(hasAmenities || hasTags || hasWarranty) && (
          <div className="section-card space-y-3">
            <p className="text-[10px] font-body font-bold text-muted-foreground uppercase tracking-widest">
              Amenities & Features
            </p>

            {hasAmenities && (
              <div>
                <p className="text-xs font-body font-semibold text-foreground mb-1.5">
                  Features
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.amenities.map((feature) => (
                    <Badge
                      key={feature}
                      className="bg-saffron/15 text-saffron-dark border border-saffron/30 font-body text-xs font-medium px-2 py-0.5"
                      variant="outline"
                    >
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {hasTags && (
              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Tag size={12} className="text-muted-foreground" />
                  <p className="text-xs font-body font-semibold text-foreground">
                    Tags
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="font-body text-xs font-medium px-2 py-0.5"
                    >
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {hasWarranty && (
              <div className="flex items-start gap-2">
                <Shield
                  size={14}
                  className="text-maroon mt-0.5 flex-shrink-0"
                />
                <div>
                  <p className="text-xs font-body font-semibold text-foreground">
                    Warranty / Shelf Life
                  </p>
                  <p className="text-sm font-body text-muted-foreground">
                    {product.warranty}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sticky bottom action bar */}
      <div className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+60px)] left-0 right-0 z-30 max-w-2xl mx-auto px-4">
        <div className="gradient-maroon rounded-2xl p-3 shadow-maroon-glow flex items-center gap-2.5">
          <button
            type="button"
            data-ocid="product.toggle.trending"
            onClick={handleToggleTrending}
            disabled={setTrending.isPending}
            className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5 font-body font-bold text-sm transition-all disabled:opacity-50 ${
              product.isTrending
                ? "gradient-saffron text-ivory shadow-saffron-glow"
                : "bg-white/15 text-ivory/80 hover:bg-white/25"
            }`}
          >
            {product.isTrending ? (
              <TrendingDown size={16} />
            ) : (
              <TrendingUp size={16} />
            )}
            {product.isTrending ? "Remove Trending" : "Mark Trending"}
          </button>

          <button
            type="button"
            data-ocid="product.toggle.shortlist"
            onClick={handleToggleShortlist}
            disabled={toggleShortlist.isPending}
            className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5 font-body font-bold text-sm transition-all disabled:opacity-50 ${
              product.isShortlisted
                ? "bg-ivory text-maroon shadow-sm"
                : "bg-white/15 text-ivory/80 hover:bg-white/25"
            }`}
          >
            {product.isShortlisted ? (
              <BookmarkCheck size={16} />
            ) : (
              <Bookmark size={16} />
            )}
            {product.isShortlisted ? "Shortlisted" : "Shortlist"}
          </button>

          <button
            type="button"
            data-ocid="product.edit_button"
            onClick={() =>
              navigate({
                to: "/products/$productId/edit",
                params: { productId: productId },
              })
            }
            className="w-12 h-10 flex items-center justify-center rounded-xl bg-saffron/30 text-ivory hover:bg-saffron/50 transition-colors"
          >
            <Edit size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
