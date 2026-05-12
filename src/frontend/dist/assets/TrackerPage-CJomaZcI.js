import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, b as cn, S as Skeleton, u as ue } from "./index-TjIFCDP0.js";
import { B as Badge } from "./badge-OIB-fxi7.js";
import { b as useMyProfile, e as useStreak, g as useWeeklyInsights, h as useDailyCheckIn, t as todayString, l as lastNDays, F as Flame, i as dayName, f as formatDate, B as Button } from "./useProfile-DMngG1HW.js";
import { C as Card, a as CardContent, H as HABITS } from "./index-vHilHzbj.js";
import { C as Check } from "./check-DbxD3_MN.js";
import { C as ChevronRight } from "./chevron-right-C3bu7rm_.js";
import { S as Star } from "./star-C0e1r-H3.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
const MOODS = [
  { value: 1, label: "😔", hint: "Bahut bura" },
  { value: 2, label: "😕", hint: "Thoda bura" },
  { value: 3, label: "😐", hint: "Theek hai" },
  { value: 4, label: "🙂", hint: "Accha" },
  { value: 5, label: "🤩", hint: "Zabardast!" }
];
function WeeklyInsightsCard({
  insights
}) {
  if (!insights) return null;
  const totalHabits = Number(insights.totalHabitsCompleted);
  const bestDay = insights.bestDayOfWeek.length > 0 ? insights.bestDayOfWeek : null;
  const moodScores = insights.moodTrend.filter((m) => m !== null).map(Number);
  const avgMoodNum = moodScores.length > 0 ? moodScores.reduce((a, b) => a + b, 0) / moodScores.length : 0;
  const avgMood = moodScores.length > 0 ? avgMoodNum.toFixed(1) : "—";
  const moodEmoji = avgMoodNum >= 4.5 ? "🤩" : avgMoodNum >= 3.5 ? "🙂" : avgMoodNum >= 2.5 ? "😐" : avgMoodNum >= 1.5 ? "😕" : "😔";
  const stats = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }),
      label: "Habits ki",
      value: `${totalHabits}`,
      sub: "is hafte",
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4" }),
      label: "Best Din",
      value: bestDay ?? "—",
      sub: "sabse active",
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: moodEmoji }),
      label: "Avg Mood",
      value: avgMood,
      sub: "mood trend",
      color: "text-accent-foreground",
      bg: "bg-accent/20"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "border-border shadow-subtle",
      "data-ocid": "tracker.weekly_insights.card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Is Hafte Ki Report 📊" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn("rounded-xl p-3 flex flex-col gap-1", s.bg),
            "data-ocid": `tracker.insight.${s.label.toLowerCase().replace(" ", "_")}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center bg-card",
                    s.color
                  ),
                  children: s.icon
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: cn(
                    "font-display font-bold text-lg leading-tight",
                    s.color
                  ),
                  children: s.value
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body text-muted-foreground leading-tight", children: s.label })
            ]
          },
          s.label
        )) })
      ] })
    }
  );
}
function MonthlyHeatmap({ habitLog }) {
  const today = /* @__PURE__ */ new Date();
  const [viewDate, setViewDate] = reactExports.useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = viewDate.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric"
  });
  const pad = (n) => String(n).padStart(2, "0");
  const dateKey = (d) => `${year}-${pad(month + 1)}-${pad(d)}`;
  const activityMap = /* @__PURE__ */ new Map();
  for (const entry of habitLog) {
    activityMap.set(entry.date, entry.habits.length);
  }
  const totalDays = firstDay + daysInMonth;
  const cells = Math.ceil(totalDays / 7) * 7;
  const todayKey = today.toISOString().split("T")[0];
  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "border-border shadow-subtle",
      "data-ocid": "tracker.monthly_heatmap.card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: monthName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: prevMonth,
                className: "w-6 h-6 rounded-md flex items-center justify-center hover:bg-muted transition-smooth",
                "data-ocid": "tracker.heatmap.prev_month",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-3.5 h-3.5 text-muted-foreground" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: nextMonth,
                disabled: isCurrentMonth,
                className: "w-6 h-6 rounded-md flex items-center justify-center hover:bg-muted transition-smooth disabled:opacity-30",
                "data-ocid": "tracker.heatmap.next_month",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5 text-muted-foreground" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 mb-1", children: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-center text-[9px] font-body text-muted-foreground pb-1",
            children: d
          },
          d
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-0.5", children: Array.from({ length: cells }, (_, i) => {
          const dayNum = i - firstDay + 1;
          const inMonth = dayNum >= 1 && dayNum <= daysInMonth;
          if (!inMonth) {
            return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square" }, `pad-${i}-${firstDay}`);
          }
          const key = dateKey(dayNum);
          const count = activityMap.get(key) ?? 0;
          const isToday = key === todayKey;
          const isFuture = key > todayKey;
          let colorClass = "bg-muted";
          if (!isFuture && count >= 3) colorClass = "bg-primary";
          else if (!isFuture && count === 2) colorClass = "bg-primary/60";
          else if (!isFuture && count === 1) colorClass = "bg-primary/30";
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              title: `${formatDate(key)}: ${count} habits`,
              className: cn(
                "aspect-square rounded-sm flex items-center justify-center transition-smooth",
                colorClass,
                isToday && "ring-1 ring-primary ring-offset-1 ring-offset-background"
              ),
              "data-ocid": isToday ? "tracker.heatmap.today_cell" : void 0,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "text-[8px] font-body leading-none",
                    count > 0 && !isFuture ? "text-primary-foreground" : "text-muted-foreground"
                  ),
                  children: dayNum
                }
              )
            },
            key
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2 mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-body text-muted-foreground", children: "Kuch nahi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 rounded-sm bg-muted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 rounded-sm bg-primary/30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 rounded-sm bg-primary/60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 rounded-sm bg-primary" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-body text-muted-foreground", children: "Sab kiya!" })
        ] })
      ] })
    }
  );
}
function TrackerPage() {
  const { data: profile, isLoading } = useMyProfile();
  const { data: streak } = useStreak();
  const { data: weeklyInsights } = useWeeklyInsights();
  const checkIn = useDailyCheckIn();
  const today = todayString();
  const last7 = lastNDays(7);
  const todayEntry = profile == null ? void 0 : profile.habitLog.find((e) => e.date === today);
  const [selectedHabits, setSelectedHabits] = reactExports.useState(
    new Set((todayEntry == null ? void 0 : todayEntry.habits) ?? [])
  );
  reactExports.useEffect(() => {
    if (todayEntry && selectedHabits.size === 0) {
      const synced = new Set(todayEntry.habits ?? []);
      if (synced.size > 0) setSelectedHabits(synced);
    }
  }, [todayEntry, selectedHabits.size]);
  const [mood, setMood] = reactExports.useState(
    (todayEntry == null ? void 0 : todayEntry.mood) ? Number(todayEntry.mood) : 3
  );
  const [submitted, setSubmitted] = reactExports.useState(!!todayEntry);
  const toggleHabit = (key) => {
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
        mood: BigInt(mood)
      });
      setSubmitted(true);
      ue.success("Aaj ka check-in ho gaya! 🎉", {
        description: "Kal bhi aana — streak banao!"
      });
    } catch {
      ue.error("Kuch galat hua", { description: "Dobara koshish karo." });
    }
  };
  const habitLog = (profile == null ? void 0 : profile.habitLog) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: "Habit Tracker 🏃" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Roz ki adate — success ki neev" })
      ] }),
      streak !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "tracker.streak_badge",
          className: cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-full font-display font-bold text-sm",
            Number(streak) > 0 ? "gold-badge text-white animate-pulse-glow streak-glow" : "bg-muted text-muted-foreground"
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: Number(streak) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-normal", children: "din" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-muted/30 border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide", children: "Pichhle 7 din / Last 7 Days" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 justify-between", children: last7.map((date) => {
        const entry = habitLog.find((e) => e.date === date);
        const hasActivity = entry && entry.habits.length > 0;
        const isToday = date === today;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center gap-1 flex-1",
            "data-ocid": isToday ? "tracker.today_column" : void 0,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body text-muted-foreground", children: dayName(date) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-smooth",
                    hasActivity ? "bg-primary text-primary-foreground" : "bg-card border border-border",
                    isToday && !hasActivity && "border-primary border-2"
                  ),
                  children: hasActivity ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: (/* @__PURE__ */ new Date(`${date}T00:00:00`)).getDate() })
                }
              )
            ]
          },
          date
        );
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WeeklyInsightsCard, { insights: weeklyInsights }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MonthlyHeatmap, { habitLog }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "Aaj kya kiya? 📅" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body", children: formatDate(today) })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "tracker.loading_state", children: ["h1", "h2", "h3", "h4"].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-xl" }, n)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "tracker.habits_list", children: HABITS.map((habit, i) => {
        const isSelected = selectedHabits.has(habit.key);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => toggleHabit(habit.key),
            "data-ocid": `tracker.habit.${i + 1}`,
            disabled: submitted,
            className: cn(
              "w-full flex items-center gap-3 p-4 rounded-xl border transition-smooth text-left",
              isSelected ? "bg-primary/10 border-primary text-foreground" : "bg-card border-border hover:border-primary/40",
              submitted && "opacity-80 cursor-default"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center text-base transition-smooth flex-none",
                    isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
                  ),
                  children: isSelected ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: habit.emoji })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground leading-tight", children: habit.labelHindi }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: habit.labelEnglish })
              ] }),
              isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "secondary",
                  className: "ml-auto flex-none text-xs font-body",
                  children: "Done! ✓"
                }
              )
            ]
          },
          habit.key
        );
      }) })
    ] }),
    !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-card border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground mb-3", children: "Aaj ka mood kaisa hai? 🌡️" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-between gap-1", children: MOODS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => !submitted && setMood(m.value),
          "data-ocid": `tracker.mood.${m.value}`,
          disabled: submitted,
          className: cn(
            "flex flex-col items-center gap-1 flex-1 py-2 rounded-xl transition-smooth",
            mood === m.value ? "bg-primary/10 border border-primary" : "hover:bg-muted/60",
            submitted && "cursor-default"
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: m.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-body text-muted-foreground leading-tight text-center", children: m.hint })
          ]
        },
        m.value
      )) })
    ] }) }),
    !isLoading && (submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "tracker.success_state",
        className: "flex items-center justify-center gap-2 py-4 px-5 bg-primary/10 rounded-xl border border-primary/20",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-5 h-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-primary", children: "Aaj ka check-in ho gaya! Kal phir milte hain 🙌" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        "data-ocid": "tracker.submit_button",
        onClick: handleSubmit,
        disabled: checkIn.isPending || selectedHabits.size === 0,
        className: "w-full hero-gradient text-white font-display font-semibold border-0 py-3 h-auto",
        children: checkIn.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" }),
          "Save ho raha hai..."
        ] }) : `Aaj ki Adat Save Karo (${selectedHabits.size} selected)`
      }
    )),
    !isLoading && !profile && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "tracker.error_state", className: "text-center py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Pehle Profile tab mein apna profile banao! 🙌" }) })
  ] });
}
export {
  TrackerPage as default
};
