import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle,
  Loader2,
  Save,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend";
import {
  useLowStockProducts,
  useProducts,
  useUpdateStockQuantity,
} from "../hooks/useQueries";

const LOW_STOCK_THRESHOLD = 10;

function getStockLevel(stock: number): "critical" | "low" | "healthy" {
  if (stock === 0) return "critical";
  if (stock < LOW_STOCK_THRESHOLD) return "low";
  return "healthy";
}

interface StockRowProps {
  product: Product;
  onSave: (id: bigint, newStock: number) => Promise<void>;
  isSaving: boolean;
}

function StockRow({ product, onSave, isSaving }: StockRowProps) {
  const [qty, setQty] = useState(Number(product.stock));
  const [isDirty, setIsDirty] = useState(false);
  const stockLevel = getStockLevel(Number(product.stock));

  useEffect(() => {
    setQty(Number(product.stock));
    setIsDirty(false);
  }, [product.stock]);

  const handleChange = (val: string) => {
    const num = Number.parseInt(val, 10);
    if (!Number.isNaN(num) && num >= 0) {
      setQty(num);
      setIsDirty(num !== Number(product.stock));
    }
  };

  const handleSave = async () => {
    await onSave(product.id, qty);
    setIsDirty(false);
  };

  const rowBg =
    stockLevel === "critical"
      ? "bg-red-50 border-red-300 dark:bg-red-950/20 dark:border-red-800/30"
      : stockLevel === "low"
        ? "bg-orange-50 border-orange-200 dark:bg-orange-950/20 dark:border-orange-800/30"
        : "bg-card border-border/50";

  const indicatorColor =
    stockLevel === "critical"
      ? "bg-red-500"
      : stockLevel === "low"
        ? "bg-orange-400"
        : "bg-green-500";

  const iconBg =
    stockLevel === "healthy"
      ? "bg-green-100 text-green-600"
      : stockLevel === "low"
        ? "bg-orange-100 text-orange-500"
        : "bg-red-100 text-red-500";

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-xl border transition-all relative overflow-hidden ${rowBg}`}
    >
      {/* Left color indicator */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-1 ${indicatorColor} rounded-l-xl`}
      />

      {/* Status Icon */}
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ml-1 ${iconBg}`}
      >
        {stockLevel === "healthy" ? (
          <CheckCircle size={15} />
        ) : (
          <AlertTriangle size={15} />
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <p className="font-body font-semibold text-sm text-foreground truncate">
          {product.name}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <Badge
            variant="outline"
            className="text-[9px] px-1.5 py-0 rounded-full font-body"
            style={{ borderColor: "currentColor" }}
          >
            {product.category}
          </Badge>
          {stockLevel !== "healthy" && (
            <span
              className={`text-[10px] font-body font-bold ${
                stockLevel === "critical" ? "text-red-600" : "text-orange-500"
              }`}
            >
              {stockLevel === "critical" ? "OUT OF STOCK" : "LOW STOCK"}
            </span>
          )}
        </div>
      </div>

      {/* Stock Input */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <Input
          type="number"
          value={qty}
          data-ocid="stock.quantity.input"
          onChange={(e) => handleChange(e.target.value)}
          min="0"
          className={`w-20 h-9 text-center rounded-lg font-body text-sm font-bold ${
            stockLevel !== "healthy" ? "border-orange-300" : ""
          }`}
        />
        <button
          type="button"
          data-ocid="stock.save.button"
          onClick={handleSave}
          disabled={!isDirty || isSaving}
          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
            isDirty && !isSaving
              ? "gradient-saffron text-ivory shadow-saffron-glow hover:scale-105 active:scale-95"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          }`}
        >
          {isSaving ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <Save size={13} />
          )}
        </button>
      </div>
    </div>
  );
}

export default function StockManagement() {
  const { data: products = [], isLoading } = useProducts();
  const { data: lowStockProducts = [] } = useLowStockProducts();
  const updateStock = useUpdateStockQuantity();
  const [savingId, setSavingId] = useState<bigint | null>(null);

  const handleSave = async (id: bigint, newStock: number) => {
    setSavingId(id);
    try {
      await updateStock.mutateAsync({
        productId: id,
        newStock: BigInt(newStock),
      });
      toast.success("Stock updated!");
    } catch {
      toast.error("Failed to update stock");
    } finally {
      setSavingId(null);
    }
  };

  const sortedProducts = [...products].sort(
    (a, b) => Number(a.stock) - Number(b.stock),
  );

  const _criticalCount = products.filter((p) => Number(p.stock) === 0).length;
  const healthyCount = products.filter(
    (p) => Number(p.stock) >= LOW_STOCK_THRESHOLD,
  ).length;

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 flex items-center gap-3">
        <div className="w-1 h-10 rounded-full bg-maroon flex-shrink-0" />
        <div>
          <h2 className="font-display text-xl font-bold text-foreground leading-none">
            Stock Management
          </h2>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            Track and update inventory levels
          </p>
        </div>
      </div>

      <div className="px-4 pt-4">
        {/* Alert Banner */}
        {lowStockProducts.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-4 flex items-center gap-3 dark:bg-red-950/20 dark:border-red-800/30">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={20} className="text-red-500" />
            </div>
            <div>
              <p className="font-display font-bold text-red-700 dark:text-red-400">
                {lowStockProducts.length} Low Stock Alert
                {lowStockProducts.length > 1 ? "s" : ""}
              </p>
              <p className="text-xs text-red-600/80 font-body dark:text-red-400/80">
                Items below {LOW_STOCK_THRESHOLD} units need restocking
              </p>
            </div>
          </div>
        )}

        {!isLoading && lowStockProducts.length === 0 && products.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-4 flex items-center gap-3 dark:bg-green-950/20 dark:border-green-800/30">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <CheckCircle size={20} className="text-green-600" />
            </div>
            <div>
              <p className="font-display font-bold text-green-700 dark:text-green-400">
                All Stock Healthy
              </p>
              <p className="text-xs text-green-600/80 font-body dark:text-green-400/80">
                All products are above the {LOW_STOCK_THRESHOLD} unit threshold
              </p>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-card rounded-xl p-3 text-center card-glow relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-maroon" />
            <p className="font-display font-bold text-xl text-foreground">
              {products.length}
            </p>
            <p className="text-[10px] text-muted-foreground font-body uppercase tracking-wider font-semibold">
              Total
            </p>
          </div>
          <div className="bg-red-50 rounded-xl p-3 text-center border border-red-200 dark:bg-red-950/20 dark:border-red-800/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-red-500" />
            <p className="font-display font-bold text-xl text-red-600">
              {lowStockProducts.length}
            </p>
            <p className="text-[10px] text-red-500 font-body uppercase tracking-wider font-semibold">
              Low Stock
            </p>
          </div>
          <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200 dark:bg-green-950/20 dark:border-green-800/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-green-500" />
            <p className="font-display font-bold text-xl text-green-600">
              {healthyCount}
            </p>
            <p className="text-[10px] text-green-600 font-body uppercase tracking-wider font-semibold">
              Healthy
            </p>
          </div>
        </div>
      </div>

      {/* Stock List */}
      <div className="px-4 pb-4 space-y-2">
        {isLoading ? (
          <div data-ocid="stock.loading_state">
            {["a", "b", "c", "d", "e"].map((k) => (
              <Skeleton
                key={`skeleton-stock-${k}`}
                className="h-16 w-full rounded-xl mb-2"
              />
            ))}
          </div>
        ) : sortedProducts.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="stock.empty_state"
          >
            <div className="w-20 h-20 rounded-3xl gradient-maroon flex items-center justify-center mb-4 shadow-maroon-glow">
              <BarChart3 size={32} className="text-ivory" />
            </div>
            <h3 className="font-display font-bold text-foreground mb-1 text-lg">
              No Products Yet
            </h3>
            <p className="text-sm text-muted-foreground font-body">
              Add products to manage their stock levels
            </p>
          </div>
        ) : (
          sortedProducts.map((product, index) => (
            <div
              key={product.id.toString()}
              data-ocid={`stock.item.${index + 1}`}
            >
              <StockRow
                product={product}
                onSave={handleSave}
                isSaving={savingId === product.id}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
