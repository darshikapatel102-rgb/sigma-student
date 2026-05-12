# Sigma Student — Design Brief

**Purpose:** Self-improvement app for Indian school/college students transitioning from average to high-achieving ("sigma") mindset. Daily motivation, habit tracking, study hacks, and social/mindset guidance.

**Tone:** Maximalist energy with refined edges. Bold, vibrant, aspirational. Premium edtech meets motivational coaching — energetic but grounded.

**Palette:**

| Role | Light (L C H) | Dark (L C H) | Purpose |
|------|---|---|---|
| Primary | 0.58 0.22 296 (Electric Purple) | 0.72 0.26 296 | Ambition, energy, premium |
| Secondary | 0.65 0.19 195 (Teal) | 0.68 0.22 195 | Clarity, focus, flow |
| Accent | 0.72 0.18 90 (Golden Amber) | 0.68 0.16 90 | Achievement, celebration |
| Destructive | 0.60 0.20 15 (Coral Red) | 0.65 0.19 15 | Alerts, warnings |
| Background | 0.99 0 0 | 0.12 0 0 | Neutral surface |
| Foreground | 0.15 0 0 | 0.96 0 0 | Primary text |
| Muted | 0.92 0 0 | 0.20 0 0 | Secondary text |

**Typography:** Bricolage Grotesque (display), DM Sans (body), Geist Mono (stats).

**Shape Language:** 12px primary radius. 0px stat chips, 16px elevated cards, full avatars. Dense spacing (0.75rem) in streaks; generous (1.5rem) in content.

**Elevation & Depth:** shadow-subtle (2px 8px) default. shadow-elevated (12px 24px) for hero/floating. Gradients: Primary→Secondary (135°) for accents; Accent→Primary for highlights.

**Structural Zones:**

| Zone | Background | Purpose |
|------|---|---|
| Header/Nav | bg-card border-b | Elevated anchor |
| Hero/Motivation | gradient-primary shadow-elevated | Daily driver, floats |
| Content Sections | Alternating bg-background/muted | Clean hierarchy |
| Habit Tracker | bg-card shadow-subtle | Stands alone |
| Achievement Badges | gradient-accent | Celebrates wins |
| Footer | bg-muted/40 border-t | Subtle anchor |

**Components:** Motivation card floats with gradient, large display font, bilingual labels, float-up animation. Streak badges bold (mono), pill-shaped, accent glow, pulse-glow. Section cards: 12px radius, display titles, gradient accent, shadow-subtle→elevated on hover. Stat cards: mono numbers, minimal radius, dense padding.

**Motion:** float-up entrance (0.5s ease-out). pulse-glow for streaks (2s infinite). transition-smooth state changes (0.3s). Cubic/ease-out easing only.

**Responsive:** Mobile-first. Stack on sm:, 2-col md:, 3-col lg:. Habit tracker: full mobile, sidebar lg:. Touch targets 48px+.

**Signature Detail:** Bilingual Hindi+English labels. Pulsing streak glows. Gold gradient accents for warm aspirational tone.

**Theme:** Light default, dark supported with tuned OKLCH (not inverted).

**Constraints:** Semantic colors only. No purple-on-everything, no default blue, no random gradients. Purposeful animations. Type scale respected.
