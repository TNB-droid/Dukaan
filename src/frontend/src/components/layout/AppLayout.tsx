import type { ReactNode } from "react";
import BottomNav from "./BottomNav";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 gradient-festive shadow-maroon-glow border-b border-saffron/20">
        <div className="max-w-2xl mx-auto px-4 py-3.5 flex items-center gap-3">
          <img
            src="/assets/generated/dukaan-logo.dim_256x256.png"
            alt="Dukaan Logo"
            className="w-11 h-11 rounded-xl object-cover shadow-sm ring-2 ring-saffron/30"
          />
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-2xl font-bold text-gradient-saffron leading-none tracking-wide">
              दुकान
            </h1>
            <p className="text-[10px] text-ivory/50 font-body font-medium tracking-[0.15em] uppercase mt-0.5">
              Apki Dukaan, Apki Marzi
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-ivory/40 font-body tracking-wide">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl mx-auto w-full pb-24">{children}</main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
