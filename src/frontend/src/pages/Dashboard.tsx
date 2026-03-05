import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  BarChart3,
  Bookmark,
  IndianRupee,
  Package,
  TrendingUp,
  Users,
} from "lucide-react";
import { useDashboardMetrics } from "../hooks/useQueries";

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: React.ElementType;
  accentColor: string;
  iconBg: string;
  onClick?: () => void;
  subtitle?: string;
}

function MetricCard({
  label,
  value,
  icon: Icon,
  accentColor,
  iconBg,
  onClick,
  subtitle,
}: MetricCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-card rounded-2xl p-4 flex flex-col gap-2 card-hover card-glow text-left w-full relative overflow-hidden"
    >
      {/* Left accent border */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl ${accentColor}`}
      />
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}
      >
        <Icon size={19} strokeWidth={2} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[26px] font-display font-extrabold text-foreground leading-none tracking-tight">
          {value}
        </p>
        {subtitle && (
          <p className="text-[11px] text-muted-foreground/70 font-body mt-0.5 truncate">
            {subtitle}
          </p>
        )}
      </div>
      <p className="text-[9px] font-body font-bold text-muted-foreground/60 uppercase tracking-[0.12em] mt-auto">
        {label}
      </p>
    </button>
  );
}

function MetricSkeleton() {
  return (
    <div className="bg-card rounded-2xl p-4 flex flex-col gap-2 card-glow">
      <Skeleton className="w-10 h-10 rounded-xl" />
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-3 w-24" />
    </div>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Suprabhat! 🌅";
  if (hour < 17) return "Namaskar! 🙏";
  return "Shubh Sandhya! 🌆";
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { data: metrics, isLoading, error } = useDashboardMetrics();

  const formatCurrency = (val: bigint) => {
    const num = Number(val);
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
    if (num >= 1000) return `₹${(num / 1000).toFixed(1)}K`;
    return `₹${num}`;
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Banner */}
      <div className="relative overflow-hidden h-44">
        <img
          src="/assets/generated/dukaan-hero-banner.dim_1200x400.png"
          alt="Dukaan Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon/80 via-maroon/50 to-transparent" />
        {/* Decorative dot pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, oklch(0.97 0.015 85) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="absolute inset-0 flex items-center px-5">
          <div className="animate-slide-up">
            <p className="text-saffron-light font-body text-xs font-bold uppercase tracking-widest mb-1">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
            <h2 className="font-display text-2xl font-bold text-ivory leading-tight">
              {getGreeting()}
            </h2>
            <p className="text-sm text-ivory/70 font-body mt-0.5">
              Your business at a glance
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 py-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold text-foreground">
            Business Overview
          </h2>
          <span className="text-[10px] text-saffron-dark font-body bg-saffron/10 border border-saffron/20 px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider">
            Live
          </span>
        </div>

        {error && (
          <div
            className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 mb-4 text-sm text-destructive font-body"
            data-ocid="dashboard.error_state"
          >
            Failed to load metrics. Please try again.
          </div>
        )}

        {isLoading ? (
          <div
            className="grid grid-cols-2 gap-3"
            data-ocid="dashboard.loading_state"
          >
            {["a", "b", "c", "d", "e", "f"].map((k) => (
              <MetricSkeleton key={`skeleton-metric-${k}`} />
            ))}
          </div>
        ) : metrics ? (
          <div className="grid grid-cols-2 gap-3">
            <MetricCard
              label="Total Products"
              value={Number(metrics.totalProducts)}
              icon={Package}
              accentColor="bg-saffron"
              iconBg="bg-saffron/15 text-saffron-dark"
              onClick={() => navigate({ to: "/products" })}
            />
            <MetricCard
              label="Stock Value"
              value={formatCurrency(metrics.totalStockValue)}
              icon={IndianRupee}
              accentColor="bg-green-500"
              iconBg="bg-green-100 text-green-700"
              subtitle="Total inventory"
            />
            <MetricCard
              label="Low Stock Alerts"
              value={Number(metrics.lowStockItems)}
              icon={AlertTriangle}
              accentColor={
                Number(metrics.lowStockItems) > 0 ? "bg-red-500" : "bg-muted"
              }
              iconBg={
                Number(metrics.lowStockItems) > 0
                  ? "bg-red-100 text-red-600"
                  : "bg-muted text-muted-foreground"
              }
              onClick={() => navigate({ to: "/stock" })}
              subtitle="Below threshold"
            />
            <MetricCard
              label="Shortlisted"
              value={Number(metrics.shortlistedProducts)}
              icon={Bookmark}
              accentColor="bg-maroon"
              iconBg="bg-maroon/10 text-maroon"
              onClick={() => navigate({ to: "/shortlist" })}
            />
            <MetricCard
              label="Trending Items"
              value={Number(metrics.trendingProducts)}
              icon={TrendingUp}
              accentColor="bg-saffron"
              iconBg="bg-saffron/15 text-saffron-dark"
              onClick={() => navigate({ to: "/trending" })}
            />
            <MetricCard
              label="Shopkeepers"
              value={Number(metrics.connectedShopkeepers)}
              icon={Users}
              accentColor="bg-blue-400"
              iconBg="bg-blue-100 text-blue-600"
              onClick={() => navigate({ to: "/network" })}
              subtitle="In network"
            />
          </div>
        ) : null}

        {/* Quick Actions */}
        <div className="mt-6">
          <h3 className="font-display text-base font-bold text-foreground mb-3">
            Quick Actions
          </h3>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              {
                label: "Add Product",
                icon: Package,
                to: "/products/new",
                gradient: "gradient-saffron",
                shadow: "shadow-saffron-glow",
              },
              {
                label: "View Stock",
                icon: BarChart3,
                to: "/stock",
                gradient: "gradient-maroon",
                shadow: "shadow-maroon-glow",
              },
              {
                label: "Network",
                icon: Users,
                to: "/network",
                gradient: "gradient-festive",
                shadow: "shadow-maroon-glow",
              },
            ].map(({ label, icon: Icon, to, gradient, shadow }) => (
              <button
                type="button"
                key={to}
                data-ocid={`dashboard.${label.toLowerCase().replace(/\s+/g, "-")}.button`}
                onClick={() => navigate({ to })}
                className={`${gradient} ${shadow} text-ivory rounded-2xl p-4 flex flex-col items-center gap-2.5 shimmer-hover transition-all duration-200 hover:-translate-y-0.5`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <span className="text-xs font-body font-bold text-center leading-tight tracking-wide">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-border/50 text-center">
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
    </div>
  );
}
