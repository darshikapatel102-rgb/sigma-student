import { c as createLucideIcon, j as jsxRuntimeExports, S as Skeleton, B as BookOpen, a as SquareCheckBig } from "./index-TjIFCDP0.js";
import { u as useActor, d as dayOfYear, a as useQuery, c as createActor, b as useMyProfile, e as useStreak, f as formatDate, t as todayString, F as Flame, B as Button } from "./useProfile-DMngG1HW.js";
import { I as INTERESTS, C as Card, a as CardContent } from "./index-vHilHzbj.js";
import { S as Star } from "./star-C0e1r-H3.js";
import { C as ChevronRight } from "./chevron-right-C3bu7rm_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function useDailyTip() {
  const { actor, isFetching } = useActor(createActor);
  const doy = dayOfYear();
  return useQuery({
    queryKey: ["dailyTip", doy.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDailyTip(doy);
    },
    enabled: !!actor && !isFetching
  });
}
const FALLBACK_TIPS = [
  {
    text: "Active Recall technique use karo — sirf padhne se zyada yaad nahi hota. Close book, recall karo!",
    category: "betterGrades"
  },
  {
    text: "Pomodoro: 25 min padho, 5 min break. Focus aur energy dono maintain rehti hai.",
    category: "improveFocus"
  },
  {
    text: "Roz subah ek positive affirmation likho: 'Aaj main apna best dunga.'",
    category: "beMoreConfident"
  },
  {
    text: "Notes review karne ka best time hai sone se pehle — brain memory consolidate karta hai sleep mein.",
    category: "improveMemory"
  },
  {
    text: "Time-blocking karo: specific time slots fix karo har subject ke liye.",
    category: "timeManagement"
  }
];
const QUICK_ACTIONS = [
  {
    icon: BookOpen,
    label: "Tips Browse karo",
    sublabel: "Study hacks",
    tab: "browse",
    color: "bg-secondary/10 text-secondary"
  },
  {
    icon: SquareCheckBig,
    label: "Adat Track karo",
    sublabel: "Daily habits",
    tab: "tracker",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: Trophy,
    label: "Goals Set karo",
    sublabel: "Apna profile",
    tab: "profile",
    color: "bg-accent/10 text-accent-foreground"
  }
];
function HomePage({ onNavigate }) {
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: tip, isLoading: tipLoading } = useDailyTip();
  const { data: streak } = useStreak();
  const streakCount = streak ? Number(streak) : 0;
  const displayName = (profile == null ? void 0 : profile.name) || "Student";
  const hasProfile = !profileLoading && !!(profile == null ? void 0 : profile.name);
  const noProfile = !profileLoading && !profile;
  const todayFormatted = formatDate(todayString());
  const userInterests = (profile == null ? void 0 : profile.interests) ?? [];
  const tipText = (tip == null ? void 0 : tip.text) ?? FALLBACK_TIPS[userInterests.length > 0 ? FALLBACK_TIPS.findIndex(
    (t) => userInterests.some((i) => i === t.category)
  ) >= 0 ? FALLBACK_TIPS.findIndex(
    (t) => userInterests.some((i) => i === t.category)
  ) : (/* @__PURE__ */ new Date()).getDay() % FALLBACK_TIPS.length : (/* @__PURE__ */ new Date()).getDay() % FALLBACK_TIPS.length].text;
  const tipCategory = (tip == null ? void 0 : tip.category) ?? "betterGrades";
  const tipInterest = INTERESTS.find((i) => i.key === tipCategory);
  const HEADLINES = [
    "Aaj ka din tera hai! 🚀",
    "Ek step aage badho! 💫",
    "Sigma mindset on karo! ⚡",
    "Aaj kuch naya seekho! 🧠",
    "Consistency hi success hai! 🏆",
    "Focus rakho, result aayega! 🎯",
    "Aaj ka effort kal ka success! 💪"
  ];
  const headline = HEADLINES[(/* @__PURE__ */ new Date()).getDay()];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-muted/50 rounded-full px-3 py-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground", children: todayFormatted })
      ] }),
      streakCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-1.5 gold-badge text-white px-3 py-1.5 rounded-full shadow-elevated animate-pulse-glow",
          "data-ocid": "home.streak_badge",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm", children: streakCount }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body", children: "day streak!" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      profileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-48 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground leading-tight", children: hasProfile ? `Namaste, ${displayName}! 👋` : "Namaste, Future Sigma! 👋" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-0.5", children: headline })
    ] }),
    noProfile && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "border-2 border-dashed border-primary/30 bg-primary/5 shadow-subtle overflow-hidden",
        "data-ocid": "home.onboarding_card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-6 h-6 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground", children: "Apna Sigma Profile Banao!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-1 leading-snug", children: "Goals set karo, apni interests choose karo, aur personalized tips pao. Sirf 1 minute lagega!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "mt-3 gap-2",
                onClick: () => onNavigate("profile"),
                "data-ocid": "home.create_profile_button",
                children: [
                  "Profile Banao",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "hero-gradient text-white overflow-hidden shadow-elevated border-0",
        "data-ocid": "home.daily_tip_card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-white/80" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold tracking-wide uppercase text-white/80", children: "Aaj ki tip / Daily Tip" })
          ] }),
          tipLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full bg-white/20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-4/5 bg-white/20" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-base leading-relaxed text-white", children: tipText }),
          tipInterest && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 bg-white/20 text-white text-xs px-2.5 py-1 rounded-full font-body", children: [
            tipInterest.emoji,
            " ",
            tipInterest.labelHindi
          ] }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl overflow-hidden shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: "/assets/generated/sigma-student-hero.dim_800x600.png",
        alt: "Sigma Student - Apni life upgrade karo",
        className: "w-full object-cover max-h-48",
        loading: "lazy"
      }
    ) }),
    hasProfile && userInterests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "home.interests_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide mb-2", children: "Tumhare Goals" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: userInterests.slice(0, 4).map((interest) => {
        const info = INTERESTS.find((i) => i.key === interest);
        if (!info) return null;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "inline-flex items-center gap-1 bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-full font-body border border-primary/20",
            children: [
              info.emoji,
              " ",
              info.labelHindi
            ]
          },
          info.key
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-wide", children: "Quick Actions / Jaldi Karo" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: QUICK_ACTIONS.map((action, i) => {
        const Icon = action.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => onNavigate(action.tab),
            "data-ocid": `home.quick_action.${i + 1}`,
            className: "flex flex-col items-center gap-2 bg-card border border-border rounded-xl p-3 text-center card-hover shadow-subtle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-10 h-10 rounded-xl flex items-center justify-center ${action.color}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-foreground leading-tight", children: action.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body mt-0.5", children: action.sublabel })
              ] })
            ]
          },
          action.tab
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-muted/40 border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground mb-3", children: "🔥 Sigma Mindset — Aaj ke Rules" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
        {
          rule: "Comparison band karo, apne aap se compete karo",
          emoji: "🤍"
        },
        {
          rule: "Class mein pehle row mein baitho — game changer hai",
          emoji: "🏢"
        },
        {
          rule: "Sirf 'haan' mat kaho — sochke aur clearly bolo",
          emoji: "🗣️"
        }
      ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base mt-0.5", children: item.emoji }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-foreground leading-snug", children: item.rule })
      ] }, item.rule)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => onNavigate("browse"),
        "data-ocid": "home.explore_tips_button",
        className: "w-full flex items-center justify-between bg-primary/5 border border-primary/20 rounded-xl p-4 transition-smooth hover:bg-primary/10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: "Saari Tips Dekho" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Study hacks, sigma mindset & more" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5 text-muted-foreground" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground font-body pb-2", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ". Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
          target: "_blank",
          rel: "noreferrer",
          className: "text-primary hover:underline",
          children: "caffeine.ai"
        }
      )
    ] })
  ] });
}
export {
  HomePage as default
};
