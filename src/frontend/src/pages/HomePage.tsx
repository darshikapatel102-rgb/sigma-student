import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useStreak } from "@/hooks/useHabits";
import { useMyProfile } from "@/hooks/useProfile";
import { useDailyTip } from "@/hooks/useTips";
import { formatDate, todayString } from "@/lib/date-utils";
import type { TabId } from "@/types";
import { INTERESTS } from "@/types";
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  ChevronRight,
  Flame,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from "lucide-react";

// Fallback tips when backend returns null (seeding period)
const FALLBACK_TIPS = [
  {
    text: "Active Recall technique use karo — sirf padhne se zyada yaad nahi hota. Close book, recall karo!",
    category: "betterGrades",
  },
  {
    text: "Pomodoro: 25 min padho, 5 min break. Focus aur energy dono maintain rehti hai.",
    category: "improveFocus",
  },
  {
    text: "Roz subah ek positive affirmation likho: 'Aaj main apna best dunga.'",
    category: "beMoreConfident",
  },
  {
    text: "Notes review karne ka best time hai sone se pehle — brain memory consolidate karta hai sleep mein.",
    category: "improveMemory",
  },
  {
    text: "Time-blocking karo: specific time slots fix karo har subject ke liye.",
    category: "timeManagement",
  },
];

interface HomePageProps {
  onNavigate: (tab: TabId) => void;
}

const QUICK_ACTIONS = [
  {
    icon: BookOpen,
    label: "Tips Browse karo",
    sublabel: "Study hacks",
    tab: "browse" as TabId,
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: CheckSquare,
    label: "Adat Track karo",
    sublabel: "Daily habits",
    tab: "tracker" as TabId,
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Trophy,
    label: "Goals Set karo",
    sublabel: "Apna profile",
    tab: "profile" as TabId,
    color: "bg-accent/10 text-accent-foreground",
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: tip, isLoading: tipLoading } = useDailyTip();
  const { data: streak } = useStreak();

  const streakCount = streak ? Number(streak) : 0;
  const displayName = profile?.name || "Student";
  const hasProfile = !profileLoading && !!profile?.name;
  const noProfile = !profileLoading && !profile;

  // Today's date in friendly Hindi-English format
  const todayFormatted = formatDate(todayString());

  // Pick tip that matches user interests if available
  const userInterests = profile?.interests ?? [];
  const tipText =
    tip?.text ??
    FALLBACK_TIPS[
      userInterests.length > 0
        ? FALLBACK_TIPS.findIndex((t) =>
            userInterests.some((i) => i === t.category),
          ) >= 0
          ? FALLBACK_TIPS.findIndex((t) =>
              userInterests.some((i) => i === t.category),
            )
          : new Date().getDay() % FALLBACK_TIPS.length
        : new Date().getDay() % FALLBACK_TIPS.length
    ].text;
  const tipCategory = tip?.category ?? "betterGrades";
  const tipInterest = INTERESTS.find((i) => i.key === tipCategory);

  // Motivational headlines rotating by day
  const HEADLINES = [
    "Aaj ka din tera hai! 🚀",
    "Ek step aage badho! 💫",
    "Sigma mindset on karo! ⚡",
    "Aaj kuch naya seekho! 🧠",
    "Consistency hi success hai! 🏆",
    "Focus rakho, result aayega! 🎯",
    "Aaj ka effort kal ka success! 💪",
  ];
  const headline = HEADLINES[new Date().getDay()];

  return (
    <div className="px-4 py-5 space-y-5">
      {/* Date + headline */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-muted/50 rounded-full px-3 py-1.5">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-body text-muted-foreground">
            {todayFormatted}
          </span>
        </div>
        {streakCount > 0 && (
          <div
            className="flex items-center gap-1.5 gold-badge text-white px-3 py-1.5 rounded-full shadow-elevated animate-pulse-glow"
            data-ocid="home.streak_badge"
          >
            <Flame className="w-4 h-4" />
            <span className="font-display font-bold text-sm">
              {streakCount}
            </span>
            <span className="text-xs font-body">day streak!</span>
          </div>
        )}
      </div>

      {/* Welcome banner */}
      <div>
        {profileLoading ? (
          <Skeleton className="h-7 w-48 mb-1" />
        ) : (
          <h2 className="font-display font-bold text-2xl text-foreground leading-tight">
            {hasProfile
              ? `Namaste, ${displayName}! 👋`
              : "Namaste, Future Sigma! 👋"}
          </h2>
        )}
        <p className="text-sm text-muted-foreground font-body mt-0.5">
          {headline}
        </p>
      </div>

      {/* Onboarding card — show when no profile */}
      {noProfile && (
        <Card
          className="border-2 border-dashed border-primary/30 bg-primary/5 shadow-subtle overflow-hidden"
          data-ocid="home.onboarding_card"
        >
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-base text-foreground">
                  Apna Sigma Profile Banao!
                </h3>
                <p className="text-sm text-muted-foreground font-body mt-1 leading-snug">
                  Goals set karo, apni interests choose karo, aur personalized
                  tips pao. Sirf 1 minute lagega!
                </p>
                <Button
                  size="sm"
                  className="mt-3 gap-2"
                  onClick={() => onNavigate("profile")}
                  data-ocid="home.create_profile_button"
                >
                  Profile Banao
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Hero motivation card */}
      <Card
        className="hero-gradient text-white overflow-hidden shadow-elevated border-0"
        data-ocid="home.daily_tip_card"
      >
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-white/80" />
            <span className="text-xs font-display font-semibold tracking-wide uppercase text-white/80">
              Aaj ki tip / Daily Tip
            </span>
          </div>
          {tipLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-5 w-full bg-white/20" />
              <Skeleton className="h-5 w-4/5 bg-white/20" />
            </div>
          ) : (
            <p className="font-display font-semibold text-base leading-relaxed text-white">
              {tipText}
            </p>
          )}
          {tipInterest && (
            <div className="mt-3">
              <span className="inline-flex items-center gap-1 bg-white/20 text-white text-xs px-2.5 py-1 rounded-full font-body">
                {tipInterest.emoji} {tipInterest.labelHindi}
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Hero image */}
      <div className="rounded-2xl overflow-hidden shadow-elevated">
        <img
          src="/assets/generated/sigma-student-hero.dim_800x600.png"
          alt="Sigma Student - Apni life upgrade karo"
          className="w-full object-cover max-h-48"
          loading="lazy"
        />
      </div>

      {/* User interests tags — shown when profile exists */}
      {hasProfile && userInterests.length > 0 && (
        <div data-ocid="home.interests_section">
          <p className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide mb-2">
            Tumhare Goals
          </p>
          <div className="flex flex-wrap gap-2">
            {userInterests.slice(0, 4).map((interest) => {
              const info = INTERESTS.find((i) => i.key === interest);
              if (!info) return null;
              return (
                <span
                  key={info.key}
                  className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-full font-body border border-primary/20"
                >
                  {info.emoji} {info.labelHindi}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div>
        <h3 className="font-display font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-wide">
          Quick Actions / Jaldi Karo
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {QUICK_ACTIONS.map((action, i) => {
            const Icon = action.icon;
            return (
              <button
                key={action.tab}
                type="button"
                onClick={() => onNavigate(action.tab)}
                data-ocid={`home.quick_action.${i + 1}`}
                className="flex flex-col items-center gap-2 bg-card border border-border rounded-xl p-3 text-center card-hover shadow-subtle"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-display font-semibold text-foreground leading-tight">
                    {action.label}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-body mt-0.5">
                    {action.sublabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sigma mindset section */}
      <Card className="bg-muted/40 border-border shadow-subtle">
        <CardContent className="p-4">
          <h3 className="font-display font-bold text-sm text-foreground mb-3">
            🔥 Sigma Mindset — Aaj ke Rules
          </h3>
          <div className="space-y-2">
            {[
              {
                rule: "Comparison band karo, apne aap se compete karo",
                emoji: "🤍",
              },
              {
                rule: "Class mein pehle row mein baitho — game changer hai",
                emoji: "🏢",
              },
              {
                rule: "Sirf 'haan' mat kaho — sochke aur clearly bolo",
                emoji: "🗣️",
              },
            ].map((item) => (
              <div key={item.rule} className="flex items-start gap-2.5">
                <span className="text-base mt-0.5">{item.emoji}</span>
                <p className="text-sm font-body text-foreground leading-snug">
                  {item.rule}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bottom explore CTA */}
      <button
        type="button"
        onClick={() => onNavigate("browse")}
        data-ocid="home.explore_tips_button"
        className="w-full flex items-center justify-between bg-primary/5 border border-primary/20 rounded-xl p-4 transition-smooth hover:bg-primary/10"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div className="text-left">
            <p className="font-display font-semibold text-sm text-foreground">
              Saari Tips Dekho
            </p>
            <p className="text-xs text-muted-foreground font-body">
              Study hacks, sigma mindset & more
            </p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground" />
      </button>

      {/* Footer branding */}
      <p className="text-center text-xs text-muted-foreground font-body pb-2">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:underline"
        >
          caffeine.ai
        </a>
      </p>
    </div>
  );
}
