import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SECTIONS, TIPS } from "@/data/tips-library";
import type { SectionId, TipItem } from "@/data/tips-library";
import { INTERESTS } from "@/types";
import { BookOpen, ChevronRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

type ViewMode = "sections" | "section-detail" | "search-results";

function TipCard({ tip, index }: { tip: TipItem; index: number }) {
  const interest = INTERESTS.find((x) => x.key === tip.category);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.06 }}
    >
      <Card
        className="bg-card border-border shadow-subtle card-hover"
        data-ocid={`browse.tip.${index + 1}`}
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-3 mb-2">
            <span className="text-2xl flex-none leading-none mt-0.5">
              {tip.emoji}
            </span>
            <h3 className="font-display font-semibold text-sm text-foreground leading-snug flex-1">
              {tip.title}
            </h3>
          </div>
          <p className="text-sm font-body text-muted-foreground leading-relaxed pl-9">
            {tip.body}
          </p>
          <div className="flex gap-1.5 mt-3 flex-wrap pl-9">
            {interest && (
              <Badge
                variant="outline"
                className="text-[10px] font-display font-medium border-primary/30 text-primary px-2 py-0"
              >
                {interest.emoji} {interest.labelHindi}
              </Badge>
            )}
            {tip.tags.slice(0, 2).map((tag) => (
              <Badge
                key={`${tip.id}-${tag}`}
                variant="secondary"
                className="text-[10px] font-body px-2 py-0"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SectionCard({
  section,
  tipCount,
  onClick,
}: {
  section: (typeof SECTIONS)[number];
  tipCount: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={`browse.section.${section.id}`}
      className="w-full text-left"
    >
      <Card className="bg-card border-border shadow-subtle card-hover">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-none ${section.bgClass}`}
            >
              <span className="text-2xl leading-none">{section.emoji}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-bold text-sm text-foreground leading-tight">
                {section.title}
              </h3>
              <p className="text-xs text-muted-foreground font-body mt-0.5">
                {section.titleHindi}
              </p>
              <p className="text-xs text-muted-foreground font-body mt-1 line-clamp-1">
                {section.description}
              </p>
            </div>
            <div className="flex-none flex flex-col items-end gap-1">
              <Badge
                variant="secondary"
                className={`text-[10px] font-display font-bold px-2 py-0.5 ${section.bgClass} ${section.colorClass} border-0`}
              >
                {tipCount} tips
              </Badge>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </CardContent>
      </Card>
    </button>
  );
}

export default function BrowsePage() {
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("sections");
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  const handleSearch = (value: string) => {
    setSearch(value);
    if (value.trim().length > 0) {
      setViewMode("search-results");
    } else {
      setViewMode(activeSection ? "section-detail" : "sections");
    }
  };

  const clearSearch = () => {
    setSearch("");
    setViewMode(activeSection ? "section-detail" : "sections");
  };

  const openSection = (sectionId: SectionId) => {
    setActiveSection(sectionId);
    setViewMode("section-detail");
    setSearch("");
  };

  const goBack = () => {
    setActiveSection(null);
    setViewMode("sections");
    setSearch("");
  };

  const searchResults = useMemo(() => {
    if (!search.trim()) return [];
    const q = search.toLowerCase();
    return TIPS.filter(
      (tip) =>
        tip.title.toLowerCase().includes(q) ||
        tip.body.toLowerCase().includes(q) ||
        tip.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [search]);

  const sectionTips = useMemo(() => {
    if (!activeSection) return [];
    return TIPS.filter((t) => t.section === activeSection);
  }, [activeSection]);

  const currentSectionInfo = SECTIONS.find((s) => s.id === activeSection);

  const tipCountBySection = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const section of SECTIONS) {
      counts[section.id] = TIPS.filter((t) => t.section === section.id).length;
    }
    return counts;
  }, []);

  return (
    <div className="px-4 py-5 space-y-5">
      {/* Dynamic header */}
      <div className="flex items-start gap-3">
        {viewMode === "section-detail" && (
          <button
            type="button"
            onClick={goBack}
            data-ocid="browse.back_button"
            className="flex-none mt-0.5 w-8 h-8 rounded-full bg-muted flex items-center justify-center transition-smooth hover:bg-muted/80"
          >
            <ChevronRight className="w-4 h-4 text-foreground rotate-180" />
          </button>
        )}
        <div className="flex-1">
          {viewMode === "section-detail" && currentSectionInfo ? (
            <>
              <div className="flex items-center gap-2">
                <span className="text-xl">{currentSectionInfo.emoji}</span>
                <h2 className="font-display font-bold text-xl text-foreground">
                  {currentSectionInfo.title}
                </h2>
              </div>
              <p className="text-sm text-muted-foreground font-body">
                {currentSectionInfo.titleHindi} &mdash;{" "}
                {currentSectionInfo.description}
              </p>
            </>
          ) : viewMode === "search-results" ? (
            <>
              <h2 className="font-display font-bold text-xl text-foreground">
                Search Results 🔍
              </h2>
              <p className="text-sm text-muted-foreground font-body">
                {searchResults.length} tips mili '{search}' ke liye
              </p>
            </>
          ) : (
            <>
              <h2 className="font-display font-bold text-xl text-foreground">
                Tips Library 📚
              </h2>
              <p className="text-sm text-muted-foreground font-body">
                {TIPS.length} study hacks, sigma mindset aur zyada
              </p>
            </>
          )}
        </div>
      </div>

      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          data-ocid="browse.search_input"
          placeholder="Tips search karo... (study, focus, confidence)"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-9 pr-9 font-body"
        />
        {search && (
          <button
            type="button"
            onClick={clearSearch}
            data-ocid="browse.search_clear"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground hover:text-foreground transition-smooth"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Content area */}
      <AnimatePresence mode="wait">
        {/* Search results */}
        {viewMode === "search-results" && (
          <motion.div
            key="search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
            data-ocid="browse.search_results"
          >
            {searchResults.length === 0 ? (
              <div
                data-ocid="browse.empty_state"
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <span className="text-4xl mb-3">🤔</span>
                <p className="font-display font-semibold text-foreground">
                  Koi tip nahi mili
                </p>
                <p className="text-sm text-muted-foreground font-body mt-1">
                  Dusra keyword try karo, ya sections browse karo
                </p>
              </div>
            ) : (
              searchResults.map((tip, i) => (
                <TipCard key={tip.id} tip={tip} index={i} />
              ))
            )}
          </motion.div>
        )}

        {/* Section detail */}
        {viewMode === "section-detail" && (
          <motion.div
            key={`section-${activeSection}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
            data-ocid={`browse.section_tips.${activeSection}`}
          >
            {sectionTips.map((tip, i) => (
              <TipCard key={tip.id} tip={tip} index={i} />
            ))}
          </motion.div>
        )}

        {/* Sections overview */}
        {viewMode === "sections" && (
          <motion.div
            key="sections"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            {/* Section cards */}
            <div className="space-y-3" data-ocid="browse.sections_list">
              {SECTIONS.map((section, i) => (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.07 }}
                >
                  <SectionCard
                    section={section}
                    tipCount={tipCountBySection[section.id] ?? 0}
                    onClick={() => openSection(section.id)}
                  />
                </motion.div>
              ))}
            </div>

            {/* Featured picks banner */}
            <div className="bg-muted/40 border border-border rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" />
                <h3 className="font-display font-semibold text-sm text-foreground">
                  Top Picks Aaj Ke Liye ✨
                </h3>
              </div>
              <div className="space-y-2">
                {TIPS.filter((t) =>
                  [
                    "sh-active-recall",
                    "ma-sigma-class",
                    "sc-teacher-talk",
                    "pd-morning-routine",
                  ].includes(t.id),
                ).map((tip) => (
                  <div
                    key={tip.id}
                    className="flex items-start gap-2.5"
                    data-ocid={`browse.featured.${tip.id}`}
                  >
                    <span className="text-base flex-none mt-0.5 leading-none">
                      {tip.emoji}
                    </span>
                    <p className="text-xs font-display font-semibold text-foreground leading-snug">
                      {tip.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: `${TIPS.length}+`, label: "Total Tips", emoji: "💡" },
                { value: "4", label: "Categories", emoji: "📁" },
                { value: "Free", label: "Forever", emoji: "💚" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card border border-border rounded-xl p-3 text-center shadow-subtle"
                >
                  <span className="text-lg leading-none">{stat.emoji}</span>
                  <p className="font-display font-bold text-base text-foreground mt-1">
                    {stat.value}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-body">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
