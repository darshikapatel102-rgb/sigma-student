import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useDailyCheckIn, useStreak } from "@/hooks/useHabits";
import {
  useAddGoal,
  useCreateProfile,
  useMyProfile,
  useUpdateGoal,
  useUpdateProfile,
} from "@/hooks/useProfile";
import { todayString } from "@/lib/date-utils";
import { cn } from "@/lib/utils";
import { GRADE_LEVELS, type HabitKey, INTERESTS } from "@/types";
import type { Interest, TabId } from "@/types";
import {
  Award,
  BookOpen,
  Check,
  Edit2,
  Flame,
  Plus,
  Save,
  Target,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface ProfilePageProps {
  onNavigate: (tab: TabId) => void;
}

const MOOD_OPTIONS = [
  { score: BigInt(1), emoji: "😩", labelHindi: "Bahut kharab" },
  { score: BigInt(2), emoji: "😕", labelHindi: "Thoda sad" },
  { score: BigInt(3), emoji: "😐", labelHindi: "Theek hai" },
  { score: BigInt(4), emoji: "😊", labelHindi: "Accha" },
  { score: BigInt(5), emoji: "🤩", labelHindi: "Ekdum zabardast!" },
];

function CreateProfileForm({ onCreated }: { onCreated: () => void }) {
  const [name, setName] = useState("");
  const [gradeLevel, setGradeLevel] = useState("");
  const [goalText1, setGoalText1] = useState("");
  const [goalText2, setGoalText2] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<Set<Interest>>(
    new Set(),
  );
  const createProfile = useCreateProfile();

  const toggleInterest = (key: Interest) => {
    setSelectedInterests((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else if (next.size < 3) next.add(key);
      return next;
    });
  };

  const handleCreate = async () => {
    if (!name.trim() || !gradeLevel) {
      toast.error("Naam aur class fill karo!");
      return;
    }
    const goals = [goalText1, goalText2].filter((g) => g.trim());
    try {
      await createProfile.mutateAsync({
        name: name.trim(),
        gradeLevel,
        goals,
        interests: Array.from(selectedInterests),
      });
      toast.success("Profile ban gayi! Welcome, Sigma Student! 🙌");
      onCreated();
    } catch {
      toast.error("Kuch galat hua. Dobara try karo.");
    }
  };

  return (
    <div className="px-4 py-5 space-y-5">
      <div className="text-center">
        <div className="w-20 h-20 hero-gradient rounded-full flex items-center justify-center mx-auto mb-3 shadow-elevated">
          <User className="w-10 h-10 text-white" />
        </div>
        <h2 className="font-display font-bold text-xl text-foreground">
          Apna Profile Banao! 🙌
        </h2>
        <p className="text-sm text-muted-foreground font-body mt-1">
          Ek baar fill karo, sab kuch personalized ho jayega
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label
            className="font-display font-semibold text-sm"
            htmlFor="profile-name"
          >
            Tumhara Naam / Your Name
          </Label>
          <Input
            id="profile-name"
            data-ocid="profile.name_input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jaise: Rahul, Priya, Arjun..."
            className="font-body"
          />
        </div>

        <div className="space-y-1.5">
          <Label
            className="font-display font-semibold text-sm"
            htmlFor="profile-grade"
          >
            Tumhari Class / Grade Level
          </Label>
          <Select value={gradeLevel} onValueChange={setGradeLevel}>
            <SelectTrigger
              id="profile-grade"
              data-ocid="profile.grade_select"
              className="font-body"
            >
              <SelectValue placeholder="Class select karo..." />
            </SelectTrigger>
            <SelectContent>
              {GRADE_LEVELS.map((g) => (
                <SelectItem key={g} value={g} className="font-body">
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="font-display font-semibold text-sm">
            Goals (optional)
          </Label>
          <Input
            data-ocid="profile.goal1_input"
            value={goalText1}
            onChange={(e) => setGoalText1(e.target.value)}
            placeholder="Goal 1: Jaise — Maths mein 90+ laana"
            className="font-body"
          />
          <Input
            data-ocid="profile.goal2_input"
            value={goalText2}
            onChange={(e) => setGoalText2(e.target.value)}
            placeholder="Goal 2: Jaise — Roz 1 ghanta padhai"
            className="font-body"
          />
        </div>

        <div className="space-y-2">
          <Label className="font-display font-semibold text-sm">
            Main Focus (max 3 choose karo)
          </Label>
          <div className="grid grid-cols-2 gap-2">
            {INTERESTS.map((interest) => {
              const isSelected = selectedInterests.has(interest.key);
              const isDisabled = !isSelected && selectedInterests.size >= 3;
              return (
                <button
                  key={interest.key}
                  type="button"
                  onClick={() => toggleInterest(interest.key)}
                  data-ocid={`profile.interest.${interest.key}`}
                  disabled={isDisabled}
                  className={cn(
                    "flex items-center gap-2 p-3 rounded-xl border text-left transition-smooth",
                    isSelected
                      ? "bg-primary/10 border-primary"
                      : "bg-card border-border hover:border-primary/40",
                    isDisabled && "opacity-40 cursor-not-allowed",
                  )}
                >
                  <span className="text-lg">{interest.emoji}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-display font-semibold text-foreground leading-tight truncate">
                      {interest.labelHindi}
                    </p>
                    <p className="text-[10px] text-muted-foreground font-body truncate">
                      {interest.labelEnglish}
                    </p>
                  </div>
                  {isSelected && (
                    <Check className="w-4 h-4 text-primary flex-none ml-auto" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <Button
        type="button"
        data-ocid="profile.create_submit_button"
        onClick={handleCreate}
        disabled={createProfile.isPending}
        className="w-full hero-gradient text-white font-display font-semibold border-0 py-3 h-auto"
      >
        {createProfile.isPending ? "Ban raha hai..." : "Profile Banao! ⭐"}
      </Button>
    </div>
  );
}

function MoodTracker({ existingHabits }: { existingHabits: HabitKey[] }) {
  const [selectedMood, setSelectedMood] = useState<bigint | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const checkIn = useDailyCheckIn();

  const handleMoodSubmit = async () => {
    if (selectedMood === null) {
      toast.error("Pehle mood select karo!");
      return;
    }
    try {
      await checkIn.mutateAsync({
        date: todayString(),
        mood: selectedMood,
        habits: existingHabits,
      });
      setSubmitted(true);
      toast.success("Aaj ka mood save ho gaya! 😊");
    } catch {
      toast.error("Mood save nahi ho saka.");
    }
  };

  if (submitted) {
    const chosen = MOOD_OPTIONS.find((m) => m.score === selectedMood);
    return (
      <Card className="bg-card border-border shadow-subtle">
        <CardContent className="p-4 text-center">
          <p className="text-4xl mb-1">{chosen?.emoji}</p>
          <p className="text-sm font-display font-semibold text-foreground">
            {chosen?.labelHindi}
          </p>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            Aaj ka mood save ho gaya ✅
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card border-border shadow-subtle">
      <CardContent className="p-4">
        <h3 className="font-display font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
          <span className="text-base">🌤️</span>
          Aaj Kaisa Feel Ho Raha Hai?
        </h3>
        <div className="flex justify-between gap-1 mb-3">
          {MOOD_OPTIONS.map((m) => (
            <button
              key={m.labelHindi}
              type="button"
              data-ocid={`profile.mood.${Number(m.score)}`}
              onClick={() => setSelectedMood(m.score)}
              className={cn(
                "flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl border transition-smooth",
                selectedMood === m.score
                  ? "bg-primary/10 border-primary"
                  : "bg-muted/40 border-border hover:border-primary/40",
              )}
            >
              <span className="text-2xl leading-none">{m.emoji}</span>
              <span className="text-[9px] font-body text-muted-foreground text-center leading-tight px-0.5">
                {m.labelHindi}
              </span>
            </button>
          ))}
        </div>
        <Button
          type="button"
          data-ocid="profile.mood_submit_button"
          onClick={handleMoodSubmit}
          disabled={selectedMood === null || checkIn.isPending}
          size="sm"
          className="w-full font-display font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {checkIn.isPending ? "Save ho raha hai..." : "Aaj ka Mood Save Karo"}
        </Button>
      </CardContent>
    </Card>
  );
}

function StatsRow({
  streak,
  habitLog,
  completedGoals,
  totalGoals,
}: {
  streak: bigint | undefined;
  habitLog: Array<{ date: string; habits: unknown[] }>;
  completedGoals: number;
  totalGoals: number;
}) {
  const studyDays = habitLog.filter((e) => e.habits.length > 0).length;
  const stats = [
    {
      icon: "🔥",
      label: "Din Streak",
      value: streak !== undefined ? Number(streak).toString() : "0",
      color: "text-accent-foreground",
      bg: "bg-accent/20 border-accent/30",
    },
    {
      icon: "📚",
      label: "Study Days",
      value: studyDays.toString(),
      color: "text-secondary",
      bg: "bg-secondary/10 border-secondary/20",
    },
    {
      icon: "🎯",
      label: "Goals Done",
      value: `${completedGoals}/${totalGoals}`,
      color: "text-primary",
      bg: "bg-primary/10 border-primary/20",
    },
  ];
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {stats.map((s) => (
        <div
          key={s.label}
          className={cn(
            "flex flex-col items-center gap-1 p-3 rounded-xl border",
            s.bg,
          )}
        >
          <span className="text-xl leading-none">{s.icon}</span>
          <span
            className={cn(
              "text-lg font-display font-bold leading-tight",
              s.color,
            )}
          >
            {s.value}
          </span>
          <span className="text-[10px] font-body text-muted-foreground text-center">
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ProfilePage({ onNavigate }: ProfilePageProps) {
  const { data: profile, isLoading } = useMyProfile();
  const { data: streak } = useStreak();
  const addGoal = useAddGoal();
  const updateGoal = useUpdateGoal();
  const updateProfile = useUpdateProfile();
  const [newGoalText, setNewGoalText] = useState("");
  const [profileCreated, setProfileCreated] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editGrade, setEditGrade] = useState("");

  if (isLoading) {
    return (
      <div className="px-4 py-5 space-y-3" data-ocid="profile.loading_state">
        <Skeleton className="h-28 w-full rounded-2xl" />
        <Skeleton className="h-20 w-full rounded-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-36 w-full rounded-xl" />
      </div>
    );
  }

  if (!profile && !profileCreated) {
    return <CreateProfileForm onCreated={() => setProfileCreated(true)} />;
  }

  const handleAddGoal = async () => {
    if (!newGoalText.trim()) return;
    const goals = profile?.goals ?? [];
    if (goals.length >= 3) {
      toast.error("Maximum 3 goals allowed!");
      return;
    }
    try {
      await addGoal.mutateAsync(newGoalText.trim());
      setNewGoalText("");
      toast.success("Naya goal add ho gaya! 🎯");
    } catch {
      toast.error("Goal add nahi ho saka.");
    }
  };

  const handleToggleGoal = async (goalId: bigint, completed: boolean) => {
    try {
      await updateGoal.mutateAsync({ goalId, completed: !completed });
      toast(completed ? "Goal incomplete kiya" : "Goal complete! 🎉");
    } catch {
      toast.error("Update nahi ho saka.");
    }
  };

  const startEdit = () => {
    setEditName(profile?.name ?? "");
    setEditGrade(profile?.gradeLevel ?? "");
    setIsEditing(true);
  };

  const saveEdit = async () => {
    try {
      await updateProfile.mutateAsync({
        name: editName.trim() || undefined,
        gradeLevel: editGrade || undefined,
      });
      setIsEditing(false);
      toast.success("Profile update ho gayi! ✅");
    } catch {
      toast.error("Update nahi ho saka.");
    }
  };

  const completedGoals = (profile?.goals ?? []).filter(
    (g) => g.completed,
  ).length;
  const totalGoals = (profile?.goals ?? []).length;
  const habitLog = (profile?.habitLog ?? []) as Array<{
    date: string;
    habits: unknown[];
  }>;

  const todayEntry = profile?.habitLog.find((e) => e.date === todayString());
  const todayMood = todayEntry?.mood;

  return (
    <div className="px-4 py-5 space-y-4">
      {/* Profile hero card */}
      <div className="hero-gradient rounded-2xl p-5 text-white shadow-elevated relative">
        {!isEditing ? (
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-2xl shadow-subtle flex-none">
              🤓
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-display font-bold text-xl leading-tight truncate">
                {profile?.name ?? "Sigma Student"}
              </h2>
              <p className="text-sm font-body text-white/80">
                {profile?.gradeLevel ?? ""}
              </p>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                {streak !== undefined && Number(streak) > 0 && (
                  <div className="flex items-center gap-1 bg-white/20 px-2.5 py-1 rounded-full">
                    <Flame className="w-3.5 h-3.5" />
                    <span className="text-xs font-display font-bold">
                      {Number(streak)} din streak
                    </span>
                  </div>
                )}
                {todayMood !== undefined && (
                  <div className="flex items-center gap-1 bg-white/20 px-2.5 py-1 rounded-full">
                    <span className="text-xs">
                      {MOOD_OPTIONS.find((m) => m.score === todayMood)?.emoji ??
                        "😐"}
                    </span>
                    <span className="text-xs font-display font-bold">Aaj</span>
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              data-ocid="profile.edit_button"
              onClick={startEdit}
              aria-label="Profile edit karo"
              className="flex-none p-2 rounded-xl bg-white/15 hover:bg-white/25 transition-smooth"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-display font-semibold text-white/90">
                Profile Edit Karo
              </p>
              <button
                type="button"
                data-ocid="profile.edit_cancel_button"
                onClick={() => setIsEditing(false)}
                aria-label="Cancel edit"
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition-smooth"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <Input
              data-ocid="profile.edit_name_input"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Naam..."
              className="bg-white/10 border-white/30 text-white placeholder:text-white/50 font-body"
            />
            <Select value={editGrade} onValueChange={setEditGrade}>
              <SelectTrigger
                data-ocid="profile.edit_grade_select"
                className="bg-white/10 border-white/30 text-white font-body"
              >
                <SelectValue placeholder="Class select karo..." />
              </SelectTrigger>
              <SelectContent>
                {GRADE_LEVELS.map((g) => (
                  <SelectItem key={g} value={g} className="font-body">
                    {g}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              data-ocid="profile.edit_save_button"
              onClick={saveEdit}
              disabled={updateProfile.isPending}
              size="sm"
              className="w-full bg-white text-primary font-display font-bold hover:bg-white/90"
            >
              <Save className="w-3.5 h-3.5 mr-1.5" />
              {updateProfile.isPending ? "Save ho raha..." : "Save Karo"}
            </Button>
          </div>
        )}
      </div>

      {/* Stats row */}
      <StatsRow
        streak={streak}
        habitLog={habitLog}
        completedGoals={completedGoals}
        totalGoals={totalGoals}
      />

      {/* Mood tracker for today */}
      {todayMood === undefined && (
        <MoodTracker
          existingHabits={(todayEntry?.habits ?? []) as HabitKey[]}
        />
      )}
      {todayMood !== undefined && (
        <Card className="bg-card border-border shadow-subtle">
          <CardContent className="p-4 flex items-center gap-3">
            <span className="text-3xl">
              {MOOD_OPTIONS.find((m) => m.score === todayMood)?.emoji ?? "😐"}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-display font-semibold text-foreground">
                Aaj ka Mood:{" "}
                {MOOD_OPTIONS.find((m) => m.score === todayMood)?.labelHindi}
              </p>
              <p className="text-xs text-muted-foreground font-body">
                Aaj bahut acha chal raha hai — keep going! 💪
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Interests */}
      {profile && profile.interests.length > 0 && (
        <Card className="bg-card border-border shadow-subtle">
          <CardContent className="p-4">
            <h3 className="font-display font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              Tumhara Focus Areas
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((interest) => {
                const info = INTERESTS.find((i) => i.key === interest);
                return (
                  <Badge
                    key={interest}
                    variant="secondary"
                    className="font-body text-xs py-1"
                  >
                    {info?.emoji} {info?.labelHindi ?? interest}
                  </Badge>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Goals */}
      <Card className="bg-card border-border shadow-subtle">
        <CardContent className="p-4">
          <h3 className="font-display font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" />
            Mere Goals ({completedGoals}/{totalGoals} complete)
          </h3>

          {(profile?.goals ?? []).length === 0 ? (
            <div
              data-ocid="profile.goals_empty_state"
              className="text-center py-4"
            >
              <p className="text-sm text-muted-foreground font-body">
                Abhi koi goal nahi. Neeche add karo! 👇
              </p>
            </div>
          ) : (
            <div className="space-y-2 mb-3" data-ocid="profile.goals_list">
              {(profile?.goals ?? []).map((goal, i) => (
                <button
                  key={goal.id.toString()}
                  type="button"
                  onClick={() => handleToggleGoal(goal.id, goal.completed)}
                  data-ocid={`profile.goal.${i + 1}`}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-smooth",
                    goal.completed
                      ? "bg-muted/50 border-border"
                      : "bg-card border-border hover:border-primary/40",
                  )}
                >
                  <div
                    className={cn(
                      "w-6 h-6 rounded-md border-2 flex items-center justify-center flex-none transition-smooth",
                      goal.completed
                        ? "bg-primary border-primary"
                        : "border-border",
                    )}
                  >
                    {goal.completed && (
                      <Check className="w-3.5 h-3.5 text-primary-foreground" />
                    )}
                  </div>
                  <p
                    className={cn(
                      "text-sm font-body flex-1 min-w-0 leading-snug",
                      goal.completed
                        ? "line-through text-muted-foreground"
                        : "text-foreground",
                    )}
                  >
                    {goal.text}
                  </p>
                </button>
              ))}
            </div>
          )}

          {/* Add goal — only show if < 3 goals */}
          {(profile?.goals ?? []).length < 3 && (
            <div className="flex gap-2">
              <Input
                data-ocid="profile.new_goal_input"
                value={newGoalText}
                onChange={(e) => setNewGoalText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddGoal()}
                placeholder="Naya goal likho..."
                className="font-body text-sm"
              />
              <Button
                type="button"
                data-ocid="profile.add_goal_button"
                onClick={handleAddGoal}
                disabled={addGoal.isPending || !newGoalText.trim()}
                size="icon"
                className="flex-none bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
          {(profile?.goals ?? []).length >= 3 && (
            <p className="text-xs text-muted-foreground font-body text-center pt-1">
              Maximum 3 goals reached. Pehle wala complete karo! 💪
            </p>
          )}
        </CardContent>
      </Card>

      {/* Go to tracker CTA */}
      <Button
        type="button"
        variant="outline"
        data-ocid="profile.go_tracker_button"
        onClick={() => onNavigate("tracker")}
        className="w-full font-display font-semibold border-primary/40 text-primary hover:bg-primary/5 flex items-center gap-2"
      >
        <BookOpen className="w-4 h-4" />
        Aaj ka Habit Check-in Karo 📅
      </Button>

      {/* Footer */}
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
