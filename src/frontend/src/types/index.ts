import type {
  DailyTip,
  Goal,
  HabitEntry,
  HabitKey,
  Interest,
  Student,
  WeeklyInsights,
} from "@/backend";

export type {
  Goal,
  HabitEntry,
  HabitKey,
  Interest,
  Student,
  WeeklyInsights,
  DailyTip,
};

export type TabId = "home" | "browse" | "tracker" | "profile";

export interface HabitInfo {
  key: HabitKey;
  labelHindi: string;
  labelEnglish: string;
  emoji: string;
}

export interface InterestInfo {
  key: Interest;
  labelHindi: string;
  labelEnglish: string;
  emoji: string;
}

export const HABITS: HabitInfo[] = [
  {
    key: "studiedToday" as HabitKey,
    labelHindi: "Padhai ki",
    labelEnglish: "Studied Today",
    emoji: "📚",
  },
  {
    key: "practicedCommunication" as HabitKey,
    labelHindi: "Communication practice",
    labelEnglish: "Communication",
    emoji: "🗣️",
  },
  {
    key: "readSomething" as HabitKey,
    labelHindi: "Kuch padha",
    labelEnglish: "Read Something",
    emoji: "📖",
  },
  {
    key: "reviewedNotes" as HabitKey,
    labelHindi: "Notes review kiye",
    labelEnglish: "Reviewed Notes",
    emoji: "✏️",
  },
];

export const INTERESTS: InterestInfo[] = [
  {
    key: "betterGrades" as Interest,
    labelHindi: "Acche grades",
    labelEnglish: "Better Grades",
    emoji: "🏆",
  },
  {
    key: "improveFocus" as Interest,
    labelHindi: "Focus badhao",
    labelEnglish: "Improve Focus",
    emoji: "🎯",
  },
  {
    key: "beMoreConfident" as Interest,
    labelHindi: "Confident bano",
    labelEnglish: "Be Confident",
    emoji: "💪",
  },
  {
    key: "improveMemory" as Interest,
    labelHindi: "Memory badhao",
    labelEnglish: "Better Memory",
    emoji: "🧠",
  },
  {
    key: "timeManagement" as Interest,
    labelHindi: "Time manage karo",
    labelEnglish: "Time Management",
    emoji: "⏰",
  },
  {
    key: "communicationSkills" as Interest,
    labelHindi: "Communication skills",
    labelEnglish: "Communication",
    emoji: "💬",
  },
  {
    key: "leadershipSkills" as Interest,
    labelHindi: "Leadership skills",
    labelEnglish: "Leadership",
    emoji: "⭐",
  },
  {
    key: "reduceStress" as Interest,
    labelHindi: "Tension kam karo",
    labelEnglish: "Reduce Stress",
    emoji: "🧘",
  },
];

export const GRADE_LEVELS = [
  "6th Grade",
  "7th Grade",
  "8th Grade",
  "9th Grade",
  "10th Grade (SSC)",
  "11th Grade",
  "12th Grade (HSC)",
  "College 1st Year",
  "College 2nd Year",
  "College 3rd Year",
];
