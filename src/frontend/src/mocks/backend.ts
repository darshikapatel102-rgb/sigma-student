import type { backendInterface, Student, DailyTip, WeeklyInsights } from "../backend";
import { HabitKey, Interest } from "../backend";

const sampleStudent: Student = {
  id: { toText: () => "aaaaa-bbbbb", _isPrincipal: true } as any,
  name: "Arjun Sharma",
  gradeLevel: "Class 10",
  interests: [Interest.betterGrades, Interest.improveFocus, Interest.beMoreConfident],
  goals: [
    { id: BigInt(1), text: "Roz 2 ghante padhai karna", completed: false },
    { id: BigInt(2), text: "Har test mein 85%+ lana", completed: true },
    { id: BigInt(3), text: "Concentration badhana", completed: false },
  ],
  createdAt: BigInt(Date.now() * 1_000_000),
  habitLog: [
    { date: "2026-05-12", mood: BigInt(4), habits: [HabitKey.studiedToday, HabitKey.reviewedNotes] },
    { date: "2026-05-11", mood: BigInt(3), habits: [HabitKey.studiedToday, HabitKey.readSomething] },
    { date: "2026-05-10", mood: BigInt(5), habits: [HabitKey.studiedToday, HabitKey.reviewedNotes, HabitKey.readSomething, HabitKey.practicedCommunication] },
    { date: "2026-05-09", mood: BigInt(4), habits: [HabitKey.studiedToday] },
    { date: "2026-05-08", mood: BigInt(2), habits: [] },
    { date: "2026-05-07", mood: BigInt(4), habits: [HabitKey.studiedToday, HabitKey.readSomething] },
    { date: "2026-05-06", mood: BigInt(5), habits: [HabitKey.studiedToday, HabitKey.reviewedNotes, HabitKey.practicedCommunication] },
  ],
};

const sampleTip: DailyTip = {
  id: BigInt(1),
  text: "Active Recall technique use karo — notes padhne ki bajaye khud se questions poocho. Yeh technique memory ko 2x strong banati hai!",
  category: Interest.betterGrades,
};

const sampleWeeklyInsights: WeeklyInsights = {
  moodTrend: [BigInt(4), BigInt(3), BigInt(5), BigInt(4), BigInt(2), BigInt(4), BigInt(5)],
  bestDayOfWeek: "Mangalwar",
  totalHabitsCompleted: BigInt(18),
};

export const mockBackend: backendInterface = {
  addGoal: async (_text: string) => BigInt(4),
  addTips: async (_newTips) => BigInt(10),
  createProfile: async (_req) => sampleStudent,
  dailyCheckIn: async (_req) => true,
  getDailyTip: async (_dayOfYear) => sampleTip,
  getMyProfile: async () => sampleStudent,
  getStreak: async (_today) => BigInt(7),
  getWeeklyInsights: async (_endDate) => sampleWeeklyInsights,
  seedTips: async () => BigInt(50),
  updateGoal: async (_req) => true,
  updateProfile: async (_name, _gradeLevel) => true,
};
