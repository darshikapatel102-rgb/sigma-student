import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UpdateGoalRequest {
    completed: boolean;
    goalId: bigint;
}
export interface WeeklyInsights {
    moodTrend: Array<MoodScore | null>;
    bestDayOfWeek: string;
    totalHabitsCompleted: bigint;
}
export type UserId = Principal;
export type Timestamp = bigint;
export interface Goal {
    id: bigint;
    text: string;
    completed: boolean;
}
export interface DailyTip {
    id: bigint;
    text: string;
    category: Interest;
}
export interface DailyCheckInRequest {
    date: string;
    mood?: MoodScore;
    habits: Array<HabitKey>;
}
export interface CreateProfileRequest {
    interests: Array<Interest>;
    name: string;
    goals: Array<string>;
    gradeLevel: string;
}
export interface HabitEntry {
    date: string;
    mood?: MoodScore;
    habits: Array<HabitKey>;
}
export type MoodScore = bigint;
export interface Student {
    id: UserId;
    interests: Array<Interest>;
    name: string;
    createdAt: Timestamp;
    goals: Array<Goal>;
    gradeLevel: string;
    habitLog: Array<HabitEntry>;
}
export enum HabitKey {
    readSomething = "readSomething",
    reviewedNotes = "reviewedNotes",
    studiedToday = "studiedToday",
    practicedCommunication = "practicedCommunication"
}
export enum Interest {
    improveMemory = "improveMemory",
    betterGrades = "betterGrades",
    timeManagement = "timeManagement",
    reduceStress = "reduceStress",
    communicationSkills = "communicationSkills",
    improveFocus = "improveFocus",
    leadershipSkills = "leadershipSkills",
    beMoreConfident = "beMoreConfident"
}
export interface backendInterface {
    addGoal(text: string): Promise<bigint>;
    addTips(newTips: Array<DailyTip>): Promise<bigint>;
    createProfile(req: CreateProfileRequest): Promise<Student>;
    dailyCheckIn(req: DailyCheckInRequest): Promise<boolean>;
    getDailyTip(dayOfYear: bigint): Promise<DailyTip | null>;
    getMyProfile(): Promise<Student | null>;
    getStreak(today: string): Promise<bigint>;
    getWeeklyInsights(endDate: string): Promise<WeeklyInsights | null>;
    seedTips(): Promise<bigint>;
    updateGoal(req: UpdateGoalRequest): Promise<boolean>;
    updateProfile(name: string | null, gradeLevel: string | null): Promise<boolean>;
}
