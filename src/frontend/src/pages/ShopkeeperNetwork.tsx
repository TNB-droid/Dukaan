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
import { MapPin, Plus, Search, Store, Tag, Users } from "lucide-react";
import { useMemo, useState } from "react";
import type { Shopkeeper } from "../backend";
import { useAllShopkeepers } from "../hooks/useQueries";

const CATEGORY_COLORS: Record<string, string> = {
  "Groceries & Kirana": "bg-green-400",
  "Electronics & Mobiles": "bg-blue-400",
  "Clothing & Textiles": "bg-purple-400",
  "Pharmacy & Medical": "bg-red-400",
  "Fruits & Vegetables": "bg-emerald-400",
  "Dairy & Bakery": "bg-yellow-400",
  "Jewellery & Accessories": "bg-amber-400",
  "Hardware & Tools": "bg-gray-400",
};

function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] ?? "bg-saffron";
}

interface ShopkeeperCardProps {
  shopkeeper: Shopkeeper;
  onClick: () => void;
}

function ShopkeeperCard({ shopkeeper, onClick }: ShopkeeperCardProps) {
  const initials = shopkeeper.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const dotColor = getCategoryColor(shopkeeper.category);

  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-card rounded-2xl card-glow p-4 flex items-center gap-3 card-hover w-full text-left relative overflow-hidden"
    >
      {/* Avatar */}
      <div className="w-14 h-14 gradient-maroon rounded-2xl flex items-center justify-center flex-shrink-0 shadow-maroon-glow">
        <span className="font-display font-bold text-ivory text-lg">
          {initials}
        </span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-display font-bold text-sm text-foreground truncate">
          {shopkeeper.shopName}
        </h3>
        <p className="text-xs text-muted-foreground font-body truncate">
          {shopkeeper.name}
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-body">
            <MapPin size={10} className="text-maroon/70" />
            <span className="truncate max-w-[80px]">{shopkeeper.location}</span>
          </span>
          <span className="flex items-center gap-1">
            <span
              className={`w-2 h-2 rounded-full flex-shrink-0 ${dotColor}`}
            />
            <span className="text-[10px] text-saffron-dark font-body font-semibold truncate max-w-[70px]">
              {shopkeeper.category}
            </span>
          </span>
        </div>
      </div>

      {/* Arrow */}
      <div className="w-7 h-7 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
        <span className="text-muted-foreground text-sm font-bold">›</span>
      </div>
    </button>
  );
}

export default function ShopkeeperNetwork() {
  const navigate = useNavigate();
  const { data: shopkeepers = [], isLoading } = useAllShopkeepers();
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const cities = useMemo(() => {
    return Array.from(new Set(shopkeepers.map((s) => s.location)))
      .filter(Boolean)
      .sort();
  }, [shopkeepers]);

  const categories = useMemo(() => {
    return Array.from(new Set(shopkeepers.map((s) => s.category)))
      .filter(Boolean)
      .sort();
  }, [shopkeepers]);

  const filtered = useMemo(() => {
    return shopkeepers.filter((s) => {
      const matchSearch =
        s.shopName.toLowerCase().includes(search.toLowerCase()) ||
        s.name.toLowerCase().includes(search.toLowerCase());
      const matchCity = cityFilter === "all" || s.location === cityFilter;
      const matchCat =
        categoryFilter === "all" || s.category === categoryFilter;
      return matchSearch && matchCity && matchCat;
    });
  }, [shopkeepers, search, cityFilter, categoryFilter]);

  return (
    <div className="animate-fade-in">
      {/* Header banner */}
      <div className="gradient-festive px-4 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center shadow-sm">
              <Users size={22} className="text-ivory" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-ivory">
                Shopkeeper Network
              </h2>
              <p className="text-xs text-ivory/60 font-body">
                {shopkeepers.length} registered shops
              </p>
            </div>
          </div>
          <button
            type="button"
            data-ocid="network.register.button"
            onClick={() => navigate({ to: "/network/register" })}
            className="bg-white/20 text-ivory w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <Plus size={20} />
          </button>
        </div>

        {/* Stats pill */}
        {shopkeepers.length > 0 && (
          <div className="mt-3 bg-white/10 rounded-xl px-3 py-2 flex items-center gap-2 border border-white/10">
            <Users size={14} className="text-saffron-light" />
            <span className="text-sm font-display font-bold text-ivory">
              {shopkeepers.length} Shopkeepers
            </span>
            <span className="text-xs text-ivory/50 font-body ml-auto">
              {cities.length} cities
            </span>
          </div>
        )}
      </div>

      {/* Search & Filter */}
      <div className="px-4 pt-4 pb-3 space-y-3">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            data-ocid="network.search_input"
            placeholder="Search shops or owners..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card border-border rounded-xl font-body text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Select value={cityFilter} onValueChange={setCityFilter}>
            <SelectTrigger
              data-ocid="network.city.select"
              className="bg-card border-border rounded-xl font-body text-sm h-9"
            >
              <SelectValue placeholder="All Cities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger
              data-ocid="network.category.select"
              className="bg-card border-border rounded-xl font-body text-sm h-9"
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

      {/* List */}
      <div className="px-4 pb-4 space-y-2">
        {isLoading ? (
          <div data-ocid="network.loading_state">
            {["a", "b", "c", "d", "e"].map((k) => (
              <Skeleton
                key={`skeleton-shopkeeper-${k}`}
                className="h-20 w-full rounded-2xl mb-2"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="network.empty_state"
          >
            <div className="w-20 h-20 rounded-3xl gradient-festive flex items-center justify-center mb-4 shadow-maroon-glow">
              <Store size={32} className="text-ivory" />
            </div>
            <h3 className="font-display font-bold text-foreground mb-1 text-lg">
              {shopkeepers.length === 0
                ? "No Shopkeepers Yet"
                : "No Results Found"}
            </h3>
            <p className="text-sm text-muted-foreground font-body mb-4">
              {shopkeepers.length === 0
                ? "Be the first to register your shop!"
                : "Try adjusting your search or filters"}
            </p>
            <button
              type="button"
              data-ocid="network.register.empty_state.button"
              onClick={() => navigate({ to: "/network/register" })}
              className="gradient-maroon text-ivory font-body font-semibold text-sm px-6 py-3 rounded-xl shadow-maroon-glow shimmer-hover"
            >
              Register My Shop
            </button>
          </div>
        ) : (
          filtered.map((shopkeeper, index) => (
            <div
              key={shopkeeper.id.toString()}
              data-ocid={`network.item.${index + 1}`}
            >
              <ShopkeeperCard
                shopkeeper={shopkeeper}
                onClick={() =>
                  navigate({
                    to: "/network/$shopkeeperId",
                    params: { shopkeeperId: shopkeeper.id.toString() },
                  })
                }
              />
            </div>
          ))
        )}
      </div>

      {/* Register FAB */}
      {shopkeepers.length > 0 && (
        <button
          type="button"
          data-ocid="network.register.open_modal_button"
          onClick={() => navigate({ to: "/network/register" })}
          className="fixed bottom-24 right-4 gradient-maroon text-ivory font-body font-bold text-sm px-4 py-3 rounded-2xl shadow-maroon-glow flex items-center gap-2 z-30 hover:scale-105 active:scale-95 transition-transform shimmer-hover"
        >
          <Plus size={16} />
          Register Shop
        </button>
      )}
    </div>
  );
}
