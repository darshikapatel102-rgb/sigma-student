import type { MoodScore } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDailyCheckIn,
  useStreak,
  useWeeklyInsights,
} from "@/hooks/useHabits";
import { useMyProfile } from "@/hooks/useProfile";
import { dayName, formatDate, lastNDays, todayString } from "@/lib/date-utils";
import { cn } from "@/lib/utils";
import { HABITS } from "@/types";
import type { HabitEntry, HabitKey, WeeklyInsights } from "@/types";
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  Star,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ── Mood definitions ─────────────────────────────────────────────────────────
const MOODS = [
  { value: 1, label: "😔", hint: "Bahut bura" },
  { value: 2, label: "😕", hint: "Thoda bura" },
  { value: 3, label: "😐", hint: "Theek hai" },
  { value: 4, label: "🙂", hint: "Accha" },
  { value: 5, label: "🤩", hint: "Zabardast!" },
];

// ── Weekly Insights Card ─────────────────────────────────────────────────────
function WeeklyInsightsCard({
  insights,
}: { insights: WeeklyInsights | null | undefined }) {
  if (!insights) return null;

  const totalHabits = Number(insights.totalHabitsCompleted);
  const bestDay =
    insights.bestDayOfWeek.length > 0 ? insights.bestDayOfWeek : null;
  const moodScores = insights.moodTrend
    .filter((m): m is bigint => m !== null)
    .map(Number);
  const avgMoodNum =
    moodScores.length > 0
      ? moodScores.reduce((a, b) => a + b, 0) / moodScores.length
      : 0;
  const avgMood = moodScores.length > 0 ? avgMoodNum.toFixed(1) : "—";
  const moodEmoji =
    avgMoodNum >= 4.5
      ? "🤩"
      : avgMoodNum >= 3.5
        ? "🙂"
        : avgMoodNum >= 2.5
          ? "😐"
          : avgMoodNum >= 1.5
            ? "😕"
            : "😔";

  const stats = [
    {
      icon: <Check className="w-4 h-4" />,
      label: "Habits ki",
      value: `${totalHabits}`,
      sub: "is hafte",
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: <Star className="w-4 h-4" />,
      label: "Best Din",
      value: bestDay ?? "—",
      sub: "sabse active",
      color: "text-secondary",
      bg: "bg-secondary/10",
    },
    {
      icon: <span className="text-sm">{moodEmoji}</span>,
      label: "Avg Mood",
      value: avgMood,
      sub: "mood trend",
      color: "text-accent-foreground",
      bg: "bg-accent/20",
    },
  ];

  return (
    <Card
      className="border-border shadow-subtle"
      data-ocid="tracker.weekly_insights.card"
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h3 className="font-display font-semibold text-sm text-foreground">
            Is Hafte Ki Report 📊
          </h3>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {stats.map((s) => (
            <div
              key={s.label}
              className={cn("rounded-xl p-3 flex flex-col gap-1", s.bg)}
              data-ocid={`tracker.insight.${s.label.toLowerCase().replace(" ", "_")}`}
            >
              <div
                className={cn(
                  "w-6 h-6 rounded-lg flex items-center justify-center bg-card",
                  s.color,
                )}
              >
                {s.icon}
              </div>
              <p
                className={cn(
                  "font-display font-bold text-lg leading-tight",
                  s.color,
                )}
              >
                {s.value}
              </p>
              <p className="text-[10px] font-body text-muted-foreground leading-tight">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// ── Monthly Heatmap ──────────────────────────────────────────────────────────
function MonthlyHeatmap({ habitLog }: { habitLog: HabitEntry[] }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = viewDate.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const pad = (n: number) => String(n).padStart(2, "0");
  const dateKey = (d: number) => `${year}-${pad(month + 1)}-${pad(d)}`;

  const activityMap = new Map<string, number>();
  for (const entry of habitLog) {
    activityMap.set(entry.date, entry.habits.length);
  }

  const totalDays = firstDay + daysInMonth;
  const cells = Math.ceil(totalDays / 7) * 7;

  const todayKey = today.toISOString().split("T")[0];

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));
  const isCurrentMonth =
    year === today.getFullYear() && month === today.getMonth();

  return (
    <Card
      className="border-border shadow-subtle"
      data-ocid="tracker.monthly_heatmap.card"
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <h3 className="font-display font-semibold text-sm text-foreground">
              {monthName}
            </h3>
          </div>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={prevMonth}
              className="w-6 h-6 rounded-md flex items-center justify-center hover:bg-muted transition-smooth"
              data-ocid="tracker.heatmap.prev_month"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
            <button
              type="button"
              onClick={nextMonth}
              disabled={isCurrentMonth}
              className="w-6 h-6 rounded-md flex items-center justify-center hover:bg-muted transition-smooth disabled:opacity-30"
              data-ocid="tracker.heatmap.next_month"
            >
              <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Day labels */}
        <div className="grid grid-cols-7 mb-1">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <div
              key={d}
              className="text-center text-[9px] font-body text-muted-foreground pb-1"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-0.5">
          {Array.from({ length: cells }, (_, i) => {
            const dayNum = i - firstDay + 1;
            const inMonth = dayNum >= 1 && dayNum <= daysInMonth;
            if (!inMonth) {
              return (
                <div key={`pad-${i}-${firstDay}`} className="aspect-square" />
              );
            }
            const key = dateKey(dayNum);
            const count = activityMap.get(key) ?? 0;
            const isToday = key === todayKey;
            const isFuture = key > todayKey;

            let colorClass = "bg-muted";
            if (!isFuture && count >= 3) colorClass = "bg-primary";
            else if (!isFuture && count === 2) colorClass = "bg-primary/60";
            else if (!isFuture && count === 1) colorClass = "bg-primary/30";

            return (
              <div
                key={key}
                title={`${formatDate(key)}: ${count} habits`}
                className={cn(
                  "aspect-square rounded-sm flex items-center justify-center transition-smooth",
                  colorClass,
                  isToday &&
                    "ring-1 ring-primary ring-offset-1 ring-offset-background",
                )}
                data-ocid={isToday ? "tracker.heatmap.today_cell" : undefined}
              >
                <span
                  className={cn(
                    "text-[8px] font-body leading-none",
                    count > 0 && !isFuture
                      ? "text-primary-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {dayNum}
                </span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-end gap-2 mt-2">
          <span className="text-[9px] font-body text-muted-foreground">
            Kuch nahi
          </span>
          <div className="flex gap-0.5">
            <div className="w-3 h-3 rounded-sm bg-muted" />
            <div className="w-3 h-3 rounded-sm bg-primary/30" />
            <div className="w-3 h-3 rounded-sm bg-primary/60" />
            <div className="w-3 h-3 rounded-sm bg-primary" />
          </div>
          <span className="text-[9px] font-body text-muted-foreground">
            Sab kiya!
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Main TrackerPage ─────────────────────────────────────────────────────────
export default function TrackerPage() {
  const { data: profile, isLoading } = useMyProfile();
  const { data: streak } = useStreak();
  const { data: weeklyInsights } = useWeeklyInsights();
  const checkIn = useDailyCheckIn();

  const today = todayString();
  const last7 = lastNDays(7);

  // Find today's existing entry
  const todayEntry = profile?.habitLog.find((e) => e.date === today);
  const [selectedHabits, setSelectedHabits] = useState<Set<HabitKey>>(
    new Set((todayEntry?.habits ?? []) as HabitKey[]),
  );

  // Sync selectedHabits when todayEntry arrives after initial render (profile loads late)
  useEffect(() => {
    if (todayEntry && selectedHabits.size === 0) {
      const synced = new Set((todayEntry.habits ?? []) as HabitKey[]);
      if (synced.size > 0) setSelectedHabits(synced);
    }
  }, [todayEntry, selectedHabits.size]);
  const [mood, setMood] = useState<number>(
    todayEntry?.mood ? Number(todayEntry.mood) : 3,
  );
  const [submitted, setSubmitted] = useState(!!todayEntry);

  const toggleHabit = (key: HabitKey) => {
    if (submitted) return;
    setSelectedHabits((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleSubmit = async () => {
    try {
      await checkIn.mutateAsync({
        date: today,
        habits: Array.from(selectedHabits),
        mood: BigInt(mood),
      });
      setSubmitted(true);
      toast.success("Aaj ka check-in ho gaya! 🎉", {
        description: "Kal bhi aana — streak banao!",
      });
    } catch {
      toast.error("Kuch galat hua", { description: "Dobara koshish karo." });
    }
  };

  const habitLog = profile?.habitLog ?? [];

  return (
    <div className="px-4 py-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-xl text-foreground">
            Habit Tracker 🏃
          </h2>
          <p className="text-sm text-muted-foreground font-body">
            Roz ki adate — success ki neev
          </p>
        </div>
        {streak !== undefined && (
          <div
            data-ocid="tracker.streak_badge"
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full font-display font-bold text-sm",
              Number(streak) > 0
                ? "gold-badge text-white animate-pulse-glow streak-glow"
                : "bg-muted text-muted-foreground",
            )}
          >
            <Flame className="w-4 h-4" />
            <span>{Number(streak)}</span>
            <span className="text-xs font-body font-normal">din</span>
          </div>
        )}
      </div>

      {/* 7-day mini calendar */}
      <Card className="bg-muted/30 border-border shadow-subtle">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide">
              Pichhle 7 din / Last 7 Days
            </span>
          </div>
          <div className="flex gap-1.5 justify-between">
            {last7.map((date) => {
              const entry = habitLog.find((e) => e.date === date);
              const hasActivity = entry && entry.habits.length > 0;
              const isToday = date === today;
              return (
                <div
                  key={date}
                  className="flex flex-col items-center gap-1 flex-1"
                  data-ocid={isToday ? "tracker.today_column" : undefined}
                >
                  <span className="text-[10px] font-body text-muted-foreground">
                    {dayName(date)}
                  </span>
                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-smooth",
                      hasActivity
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border",
                      isToday && !hasActivity && "border-primary border-2",
                    )}
                  >
                    {hasActivity ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        {new Date(`${date}T00:00:00`).getDate()}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Insights */}
      <WeeklyInsightsCard insights={weeklyInsights} />

      {/* Monthly Heatmap */}
      <MonthlyHeatmap habitLog={habitLog} />

      {/* Today's check-in */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-semibold text-base text-foreground">
            Aaj kya kiya? 📅
          </h3>
          <span className="text-xs text-muted-foreground font-body">
            {formatDate(today)}
          </span>
        </div>

        {isLoading ? (
          <div className="space-y-2" data-ocid="tracker.loading_state">
            {["h1", "h2", "h3", "h4"].map((n) => (
              <Skeleton key={n} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-2" data-ocid="tracker.habits_list">
            {HABITS.map((habit, i) => {
              const isSelected = selectedHabits.has(habit.key);
              return (
                <button
                  key={habit.key}
                  type="button"
                  onClick={() => toggleHabit(habit.key)}
                  data-ocid={`tracker.habit.${i + 1}`}
                  disabled={submitted}
                  className={cn(
                    "w-full flex items-center gap-3 p-4 rounded-xl border transition-smooth text-left",
                    isSelected
                      ? "bg-primary/10 border-primary text-foreground"
                      : "bg-card border-border hover:border-primary/40",
                    submitted && "opacity-80 cursor-default",
                  )}
                >
                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center text-base transition-smooth flex-none",
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted",
                    )}
                  >
                    {isSelected ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <span>{habit.emoji}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-sm text-foreground leading-tight">
                      {habit.labelHindi}
                    </p>
                    <p className="text-xs text-muted-foreground font-body">
                      {habit.labelEnglish}
                    </p>
                  </div>
                  {isSelected && (
                    <Badge
                      variant="secondary"
                      className="ml-auto flex-none text-xs font-body"
                    >
                      Done! ✓
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Mood tracker */}
      {!isLoading && (
        <Card className="bg-card border-border shadow-subtle">
          <CardContent className="p-4">
            <h3 className="font-display font-semibold text-sm text-foreground mb-3">
              Aaj ka mood kaisa hai? 🌡️
            </h3>
            <div className="flex justify-between gap-1">
              {MOODS.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => !submitted && setMood(m.value)}
                  data-ocid={`tracker.mood.${m.value}`}
                  disabled={submitted}
                  className={cn(
                    "flex flex-col items-center gap-1 flex-1 py-2 rounded-xl transition-smooth",
                    mood === m.value
                      ? "bg-primary/10 border border-primary"
                      : "hover:bg-muted/60",
                    submitted && "cursor-default",
                  )}
                >
                  <span className="text-xl">{m.label}</span>
                  <span className="text-[9px] font-body text-muted-foreground leading-tight text-center">
                    {m.hint}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Submit button */}
      {!isLoading &&
        (submitted ? (
          <div
            data-ocid="tracker.success_state"
            className="flex items-center justify-center gap-2 py-4 px-5 bg-primary/10 rounded-xl border border-primary/20"
          >
            <Check className="w-5 h-5 text-primary" />
            <p className="font-display font-semibold text-sm text-primary">
              Aaj ka check-in ho gaya! Kal phir milte hain 🙌
            </p>
          </div>
        ) : (
          <Button
            data-ocid="tracker.submit_button"
            onClick={handleSubmit}
            disabled={checkIn.isPending || selectedHabits.size === 0}
            className="w-full hero-gradient text-white font-display font-semibold border-0 py-3 h-auto"
          >
            {checkIn.isPending ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                Save ho raha hai...
              </span>
            ) : (
              `Aaj ki Adat Save Karo (${selectedHabits.size} selected)`
            )}
          </Button>
        ))}

      {/* Nudge for no profile */}
      {!isLoading && !profile && (
        <div data-ocid="tracker.error_state" className="text-center py-4">
          <p className="text-sm text-muted-foreground font-body">
            Pehle Profile tab mein apna profile banao! 🙌
          </p>
        </div>
      )}
    </div>
  );
}
