import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import type { TabId } from "@/types";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  children: React.ReactNode;
  className?: string;
}

export function Layout({
  activeTab,
  onTabChange,
  children,
  className,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top header */}
      <header className="bg-card border-b border-border shadow-subtle sticky top-0 z-40">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">⚡</span>
            <div>
              <h1 className="font-display font-bold text-base text-foreground leading-tight">
                Sigma Student
              </h1>
              <p className="text-[10px] text-muted-foreground font-body leading-none">
                Apni life upgrade karo
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs font-body text-muted-foreground">🇮🇳</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main
        className={cn(
          "flex-1 overflow-y-auto pb-20 max-w-lg mx-auto w-full",
          className,
        )}
      >
        {children}
      </main>

      {/* Bottom navigation */}
      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />

      {/* Toast notifications */}
      <Toaster position="top-center" richColors />
    </div>
  );
}
