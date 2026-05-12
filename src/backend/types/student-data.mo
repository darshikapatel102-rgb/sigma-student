
module {
  public type UserId = Principal;
  public type Timestamp = Int;

  // Mood: 1=😞 2=😐 3=🙂 4=😊 5=🤩
  public type MoodScore = Nat; // 1..5

  public type Goal = {
    id : Nat;
    text : Text;
    completed : Bool;
  };

  public type Interest = {
    #improveFocus;
    #beMoreConfident;
    #betterGrades;
    #improveMemory;
    #timeManagement;
    #communicationSkills;
    #leadershipSkills;
    #reduceStress;
  };

  public type HabitKey = {
    #studiedToday;
    #practicedCommunication;
    #readSomething;
    #reviewedNotes;
  };

  public type HabitEntry = {
    date : Text; // "YYYY-MM-DD"
    habits : [HabitKey];
    mood : ?MoodScore;
  };

  // Stored internally with mutable fields
  public type StudentInternal = {
    id : UserId;
    var name : Text;
    var gradeLevel : Text;
    var goals : [Goal];
    var interests : [Interest];
    var habitLog : [HabitEntry];
    var createdAt : Timestamp;
  };

  // Shared (immutable) view for API boundary
  public type Student = {
    id : UserId;
    name : Text;
    gradeLevel : Text;
    goals : [Goal];
    interests : [Interest];
    habitLog : [HabitEntry];
    createdAt : Timestamp;
  };

  public type CreateProfileRequest = {
    name : Text;
    gradeLevel : Text;
    goals : [Text]; // up to 3 goal texts
    interests : [Interest];
  };

  public type UpdateGoalRequest = {
    goalId : Nat;
    completed : Bool;
  };

  public type DailyCheckInRequest = {
    date : Text; // "YYYY-MM-DD"
    habits : [HabitKey];
    mood : ?MoodScore;
  };

  public type WeeklyInsights = {
    totalHabitsCompleted : Nat;
    bestDayOfWeek : Text;
    moodTrend : [?MoodScore]; // last 7 days
  };

  public type DailyTip = {
    id : Nat;
    text : Text;
    category : Interest;
  };
}
