import Types "../types/student-data";
import Array "mo:core/Array";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import toArray "mo:core/Iter";

module {
  // ---------- Private date helpers ----------

  /// Parse "YYYY-MM-DD" -> (year, month, day)  (no validation, trust well-formed input)
  func parseDate(d : Text) : (Nat, Nat, Nat) {
    let parts = d.split(#char '-');
    let partsArr = Iter.toArray(parts);
    if (partsArr.size() != 3) Runtime.trap("bad date: " # d);
    let y = switch (Nat.fromText(partsArr[0])) { case (?n) n; case null Runtime.trap("bad year") };
    let mo_ = switch (Nat.fromText(partsArr[1])) { case (?n) n; case null Runtime.trap("bad month") };
    let day = switch (Nat.fromText(partsArr[2])) { case (?n) n; case null Runtime.trap("bad day") };
    (y, mo_, day);
  };

  func padTwo(n : Nat) : Text {
    if (n < 10) { "0" # n.toText() } else { n.toText() };
  };

  func formatDate(y : Nat, m : Nat, d : Nat) : Text {
    y.toText() # "-" # padTwo(m) # "-" # padTwo(d);
  };

  /// Is `year` a leap year?
  func isLeap(y : Nat) : Bool {
    (y % 4 == 0 and y % 100 != 0) or (y % 400 == 0);
  };

  func daysInMonth(y : Nat, m : Nat) : Nat {
    switch (m) {
      case 1  { 31 };
      case 2  { if (isLeap(y)) 29 else 28 };
      case 3  { 31 };
      case 4  { 30 };
      case 5  { 31 };
      case 6  { 30 };
      case 7  { 31 };
      case 8  { 31 };
      case 9  { 30 };
      case 10 { 31 };
      case 11 { 30 };
      case 12 { 31 };
      case _  { Runtime.trap("bad month") };
    };
  };

  /// Return the date one day before `d`.
  func prevDate(d : Text) : Text {
    let (y, m, day) = parseDate(d);
    if (day > 1) {
      formatDate(y, m, day - 1);
    } else if (m > 1) {
      formatDate(y, m - 1, daysInMonth(y, m - 1));
    } else {
      formatDate(y - 1, 12, 31);
    };
  };

  /// Return the date `n` days before `base`.
  func nthDayBefore(base : Text, n : Nat) : Text {
    var result = base;
    var i = 0;
    while (i < n) {
      result := prevDate(result);
      i += 1;
    };
    result;
  };

  /// Day-of-week name from a "YYYY-MM-DD" string (Tomohiko Sakamoto algorithm).
  func dayOfWeekName(d : Text) : Text {
    let (y, m, day) = parseDate(d);
    // Sakamoto's algorithm using Int to avoid Nat underflow traps
    let t : [Nat] = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
    let yi : Int = y.toInt();
    let yr : Int = if (m < 3) yi - 1 else yi;
    let dow : Int = (yr + yr / 4 - yr / 100 + yr / 400 + t[m - 1].toInt() + day.toInt()) % 7;
    switch (dow) {
      case 0 { "Sunday" };
      case 1 { "Monday" };
      case 2 { "Tuesday" };
      case 3 { "Wednesday" };
      case 4 { "Thursday" };
      case 5 { "Friday" };
      case 6 { "Saturday" };
      case _ { "" };
    };
  };

  // ---------- Profile helpers ----------

  /// Create a new student record from a creation request.
  public func newStudent(
    id : Types.UserId,
    req : Types.CreateProfileRequest,
    now : Types.Timestamp,
  ) : Types.StudentInternal {
    let goals = req.goals.mapEntries(func(text, i) {
      { id = i + 1; text; completed = false }
    });
    {
      id;
      var name = req.name;
      var gradeLevel = req.gradeLevel;
      var goals = goals;
      var interests = req.interests;
      var habitLog = [];
      var createdAt = now;
    };
  };

  /// Convert internal mutable student to shared immutable view.
  public func toPublic(s : Types.StudentInternal) : Types.Student {
    {
      id = s.id;
      name = s.name;
      gradeLevel = s.gradeLevel;
      goals = s.goals;
      interests = s.interests;
      habitLog = s.habitLog;
      createdAt = s.createdAt;
    };
  };

  // ---------- Goal helpers ----------

  /// Append a new goal to a student's goal list.
  public func addGoal(s : Types.StudentInternal, text : Text, nextId : Nat) : Nat {
    let newGoal : Types.Goal = { id = nextId; text; completed = false };
    s.goals := s.goals.concat([newGoal]);
    nextId;
  };

  /// Toggle the completed state of a goal.
  public func updateGoal(s : Types.StudentInternal, req : Types.UpdateGoalRequest) : Bool {
    let found = s.goals.find(func(g) { g.id == req.goalId });
    switch (found) {
      case null { false };
      case (?_) {
        s.goals := s.goals.map<Types.Goal, Types.Goal>(func(g) {
          if (g.id == req.goalId) { { g with completed = req.completed } } else { g }
        });
        true;
      };
    };
  };

  // ---------- Habit / Daily check-in helpers ----------

  /// Record or replace a daily habit check-in entry.
  public func checkIn(s : Types.StudentInternal, req : Types.DailyCheckInRequest) : () {
    let exists = s.habitLog.any(func(e) { e.date == req.date });
    if (exists) {
      s.habitLog := s.habitLog.map<Types.HabitEntry, Types.HabitEntry>(func(e) {
        if (e.date == req.date) {
          { date = req.date; habits = req.habits; mood = req.mood }
        } else { e }
      });
    } else {
      s.habitLog := s.habitLog.concat([{ date = req.date; habits = req.habits; mood = req.mood }]);
    };
  };

  /// Compute the current consecutive-day streak.
  public func computeStreak(s : Types.StudentInternal, today : Text) : Nat {
    // Build a sorted array of dates that have >=1 habit logged
    let withHabits = s.habitLog.filter(func(e) { e.habits.size() > 0 });
    let dateArr = withHabits.map(func(e) { e.date }).sort();

    var streak = 0;
    var current = today;
    var keepGoing = true;
    label checkLoop while keepGoing {
      let found = dateArr.any(func(d) { d == current });
      if (found) {
        streak += 1;
        current := prevDate(current);
      } else {
        keepGoing := false;
      };
    };
    streak;
  };

  /// Return weekly insights for the 7 days ending on `endDate`.
  public func weeklyInsights(s : Types.StudentInternal, endDate : Text) : Types.WeeklyInsights {
    let days = Array.tabulate(7, func(i) { nthDayBefore(endDate, 6 - i) });

    var total : Nat = 0;
    let moodTrend = Array.tabulate(7, func(i) {
      let d = days[i];
      switch (s.habitLog.find(func(e) { e.date == d })) {
        case null { null };
        case (?entry) {
          total += entry.habits.size();
          entry.mood;
        };
      };
    });

    var bestDay = "";
    var bestCount : Nat = 0;
    for (d in days.values()) {
      switch (s.habitLog.find<Types.HabitEntry>(func(e) { e.date == d })) {
        case null {};
        case (?entry) {
          if (entry.habits.size() > bestCount) {
            bestCount := entry.habits.size();
            bestDay := dayOfWeekName(d);
          };
        };
      };
    };

    { totalHabitsCompleted = total; bestDayOfWeek = bestDay; moodTrend };
  };

  // ---------- Daily tip selection ----------

  /// Pick today's daily tip index for a student based on interests and day-of-year.
  public func pickTipIndex(
    interests : [Types.Interest],
    tips : List.List<Types.DailyTip>,
    dayOfYear : Nat,
  ) : ?Nat {
    let tipSize = tips.size();
    if (tipSize == 0) return null;

    // Collect indices matching one of the student's interests
    let allIdxs = Array.tabulate(tipSize, func(i) { i });
    let matching = allIdxs.filter(func(i) {
      switch (tips.at(i)) {
        case tip {
          interests.any(func(interest) { interest == tip.category })
        };
      }
    });

    if (matching.size() > 0) {
      ?(matching[dayOfYear % matching.size()]);
    } else {
      ?(dayOfYear % tipSize);
    };
  };
}
