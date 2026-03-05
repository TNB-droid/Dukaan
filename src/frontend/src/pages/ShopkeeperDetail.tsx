import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, MapPin, Phone, Store, Tag, User } from "lucide-react";
import { useShopkeeperById } from "../hooks/useQueries";

export default function ShopkeeperDetail() {
  const { shopkeeperId } = useParams({ from: "/network/$shopkeeperId" });
  const navigate = useNavigate();
  const id = BigInt(shopkeeperId);

  const { data: shopkeeper, isLoading, error } = useShopkeeperById(id);

  if (isLoading) {
    return (
      <div className="animate-fade-in" data-ocid="shopkeeper.loading_state">
        <div className="gradient-maroon px-4 py-8">
          <div className="flex items-center gap-4">
            <Skeleton className="w-20 h-20 rounded-2xl" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-40 bg-white/20" />
              <Skeleton className="h-4 w-28 bg-white/20" />
            </div>
          </div>
        </div>
        <div className="px-4 pt-4 space-y-3">
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !shopkeeper) {
    return (
      <div className="px-4 pt-4" data-ocid="shopkeeper.error_state">
        <button
          type="button"
          onClick={() => navigate({ to: "/network" })}
          className="flex items-center gap-2 text-muted-foreground mb-4"
        >
          <ArrowLeft size={18} /> Back
        </button>
        <div className="text-center py-16">
          <p className="text-destructive font-body">Shopkeeper not found</p>
        </div>
      </div>
    );
  }

  const initials = shopkeeper.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="animate-fade-in">
      {/* Hero Profile Header */}
      <div className="gradient-festive relative overflow-hidden">
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, oklch(0.97 0.015 85) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="relative px-4 pt-4 pb-6">
          {/* Back */}
          <button
            type="button"
            data-ocid="shopkeeper.back.button"
            onClick={() => navigate({ to: "/network" })}
            className="flex items-center gap-1.5 text-ivory/70 hover:text-ivory transition-colors mb-4"
          >
            <ArrowLeft size={18} />
            <span className="font-body text-sm font-medium">Network</span>
          </button>

          {/* Avatar + Name */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0 border-2 border-white/30">
              <span className="font-display font-bold text-ivory text-2xl">
                {initials}
              </span>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-ivory leading-tight">
                {shopkeeper.shopName}
              </h2>
              <p className="text-sm text-ivory/70 font-body mb-1.5">
                {shopkeeper.name}
              </p>
              <span className="inline-flex items-center gap-1 bg-saffron/30 text-ivory text-xs font-body font-bold px-2.5 py-1 rounded-full border border-saffron/40">
                <Tag size={10} />
                {shopkeeper.category}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="px-4 py-4 space-y-3">
        <div className="flex items-center gap-3 p-3.5 bg-card rounded-xl card-glow">
          <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <User size={15} className="text-blue-600" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-body uppercase tracking-widest font-bold">
              Owner
            </p>
            <p className="text-sm font-body font-semibold text-foreground">
              {shopkeeper.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3.5 bg-card rounded-xl card-glow">
          <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <MapPin size={15} className="text-green-600" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-body uppercase tracking-widest font-bold">
              Location
            </p>
            <p className="text-sm font-body font-semibold text-foreground">
              {shopkeeper.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3.5 bg-card rounded-xl card-glow">
          <div className="w-9 h-9 bg-maroon/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Store size={15} className="text-maroon" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-body uppercase tracking-widest font-bold">
              Shop Name
            </p>
            <p className="text-sm font-body font-semibold text-foreground">
              {shopkeeper.shopName}
            </p>
          </div>
        </div>

        {/* Phone with Call CTA */}
        <div className="flex items-center gap-3 p-3.5 bg-card rounded-xl card-glow">
          <div className="w-9 h-9 bg-saffron/15 rounded-xl flex items-center justify-center flex-shrink-0">
            <Phone size={15} className="text-saffron-dark" />
          </div>
          <div className="flex-1">
            <p className="text-[10px] text-muted-foreground font-body uppercase tracking-widest font-bold">
              Phone
            </p>
            <p className="text-sm font-body font-semibold text-foreground">
              {shopkeeper.phone}
            </p>
          </div>
          <a
            href={`tel:${shopkeeper.phone}`}
            data-ocid="shopkeeper.call.button"
          >
            <Button
              size="sm"
              className="gradient-saffron text-ivory border-0 font-body font-bold rounded-xl shadow-saffron-glow shimmer-hover"
            >
              <Phone size={13} className="mr-1.5" />
              Call Now
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
