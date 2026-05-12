import { cn } from "@/lib/utils";
import type { TabId } from "@/types";
import { BookOpen, CheckSquare, Home, User } from "lucide-react";

interface NavItem {
  id: TabId;
  labelHindi: string;
  labelEnglish: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", labelHindi: "Ghar", labelEnglish: "Home", icon: Home },
  { id: "browse", labelHindi: "Tips", labelEnglish: "Browse", icon: BookOpen },
  {
    id: "tracker",
    labelHindi: "Adat",
    labelEnglish: "Tracker",
    icon: CheckSquare,
  },
  { id: "profile", labelHindi: "Profile", labelEnglish: "Profile", icon: User },
];

interface BottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-elevated"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              data-ocid={`nav.${item.id}`}
              aria-label={item.labelEnglish}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-lg transition-smooth min-w-0 flex-1",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <div
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-lg transition-smooth",
                  isActive && "bg-primary/10",
                )}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 transition-smooth",
                    isActive && "scale-110",
                  )}
                />
              </div>
              <span className="text-[10px] font-display font-semibold leading-tight">
                {item.labelHindi}
              </span>
              <span className="text-[8px] font-body leading-tight opacity-70">
                {item.labelEnglish}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
