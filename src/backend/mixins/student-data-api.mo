import Types "../types/student-data";
import StudentLib "../lib/student-data";
import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (
  students : Map.Map<Types.UserId, Types.StudentInternal>,
  tips : List.List<Types.DailyTip>,
  state : { var nextGoalId : Nat },
) {
  // ---------- Profile ----------

  /// Create a profile for the calling student. Fails if profile already exists.
  public shared ({ caller }) func createProfile(
    req : Types.CreateProfileRequest
  ) : async Types.Student {
    if (students.containsKey(caller)) Runtime.trap("Profile already exists");
    let student = StudentLib.newStudent(caller, req, Time.now());
    students.add(caller, student);
    StudentLib.toPublic(student);
  };

  /// Return the caller's own profile.
  public shared query ({ caller }) func getMyProfile() : async ?Types.Student {
    switch (students.get(caller)) {
      case null { null };
      case (?s) { ?StudentLib.toPublic(s) };
    };
  };

  /// Update the caller's name or grade level.
  public shared ({ caller }) func updateProfile(
    name : ?Text,
    gradeLevel : ?Text,
  ) : async Bool {
    switch (students.get(caller)) {
      case null { false };
      case (?s) {
        switch (name) {
          case (?n) { s.name := n };
          case null {};
        };
        switch (gradeLevel) {
          case (?g) { s.gradeLevel := g };
          case null {};
        };
        true;
      };
    };
  };

  // ---------- Goals ----------

  /// Add a new goal to the caller's profile. Returns the new goal id.
  public shared ({ caller }) func addGoal(text : Text) : async Nat {
    switch (students.get(caller)) {
      case null { Runtime.trap("No profile found") };
      case (?s) {
        let id = state.nextGoalId;
        state.nextGoalId += 1;
        ignore StudentLib.addGoal(s, text, id);
        id;
      };
    };
  };

  /// Mark a goal as complete or incomplete.
  public shared ({ caller }) func updateGoal(req : Types.UpdateGoalRequest) : async Bool {
    switch (students.get(caller)) {
      case null { false };
      case (?s) { StudentLib.updateGoal(s, req) };
    };
  };

  // ---------- Daily Check-in ----------

  /// Record habits done and mood for a given date.
  public shared ({ caller }) func dailyCheckIn(req : Types.DailyCheckInRequest) : async Bool {
    switch (students.get(caller)) {
      case null { false };
      case (?s) {
        StudentLib.checkIn(s, req);
        true;
      };
    };
  };

  /// Return the caller's current streak (consecutive days with >=1 habit).
  public shared query ({ caller }) func getStreak(today : Text) : async Nat {
    switch (students.get(caller)) {
      case null { 0 };
      case (?s) { StudentLib.computeStreak(s, today) };
    };
  };

  /// Return weekly insights for 7 days ending on endDate ("YYYY-MM-DD").
  public shared query ({ caller }) func getWeeklyInsights(endDate : Text) : async ?Types.WeeklyInsights {
    switch (students.get(caller)) {
      case null { null };
      case (?s) { ?StudentLib.weeklyInsights(s, endDate) };
    };
  };

  // ---------- Daily Tip ----------

  /// Return today's curated tip for the caller based on interests + day-of-year.
  public shared query ({ caller }) func getDailyTip(dayOfYear : Nat) : async ?Types.DailyTip {
    let interests = switch (students.get(caller)) {
      case null { [] };
      case (?s) { s.interests };
    };
    switch (StudentLib.pickTipIndex(interests, tips, dayOfYear)) {
      case null { null };
      case (?idx) { ?tips.at(idx) };
    };
  };

  // ---------- Tips seeding ----------

  /// Append motivational tips to the tip list. Seeded with 30+ curated tips on first call.
  public shared ({ caller }) func addTips(newTips : [Types.DailyTip]) : async Nat {
    for (t in newTips.values()) {
      tips.add(t);
    };
    tips.size();
  };

  // ---------- Admin: seed curated tips ----------

  /// One-time seed of 30 curated bilingual tips across 4+ categories.
  public shared ({ caller }) func seedTips() : async Nat {
    if (tips.size() > 0) return tips.size(); // already seeded
    let curated : [Types.DailyTip] = [
      // Study Hacks (betterGrades / improveMemory)
      { id = 1;  category = #betterGrades;        text = "Active Recall: Kitaab band karo aur jo padha usse khud se likho — marks 20-30% tak badh sakte hain!" },
      { id = 2;  category = #betterGrades;        text = "Spaced Repetition: Aaj padha hua kal, phir 3 din baad, phir hafte baad dobara revise karo — dimag mein pakka ho jaata hai." },
      { id = 3;  category = #betterGrades;        text = "Pomodoro Technique: 25 min padho, 5 min break lo — focus aur energy dono banee rehti hai." },
      { id = 4;  category = #betterGrades;        text = "Notes ko khud ke words mein dobara likho — copy-paste se kuch nahi hota, samajhna zaroori hai." },
      { id = 5;  category = #betterGrades;        text = "Exam se pehle saare chapters ka ek page ka summary banao — revision fast aur effective ho jaati hai." },
      { id = 6;  category = #betterGrades;        text = "Past papers solve karo — exam pattern samajhna hi half preparation hai." },
      { id = 7;  category = #betterGrades;        text = "Concept map banao — subject ke beech connections dikhenge jo notes mein nahi hote." },
      // Improve Focus / Time Management
      { id = 8;  category = #improveFocus;        text = "Subah padhai ka pehla 1 ghanta most productive hota hai — phone se door raho is time." },
      { id = 9;  category = #improveFocus;        text = "Ek kaam ek waqt — multitasking quality destroy karta hai. Single task = double output." },
      { id = 10; category = #improveFocus;        text = "Study se pehle 5 min ke liye apna to-do list banao — clarity focus deti hai." },
      { id = 11; category = #timeManagement;      text = "Apne din ko 3 zones mein baanto: padhai, practice, aur rest — balance hi success ka secret hai." },
      { id = 12; category = #timeManagement;      text = "2-minute rule: Agar koi kaam 2 min mein ho sake, abhi karo — procrastination ka best killer." },
      { id = 13; category = #timeManagement;      text = "Raat ko agle din ka plan banao — subah energy waste nahi hogi sochne mein." },
      { id = 14; category = #improveFocus;        text = "Phone ko dusre kamre mein rakh kar padho — notifications 40% focus chura lete hain." },
      // Mindset
      { id = 15; category = #reduceStress;        text = "Failure mein shame nahi, data hai — har galti bata rahi hai kahan aur mehnat chahiye." },
      { id = 16; category = #reduceStress;        text = "Apne aap se baat karo jaise apne best friend se — harsh self-talk performance gira deta hai." },
      { id = 17; category = #reduceStress;        text = "Roz ek cheez likho jiske liye tum thankful ho — gratitude anxiety ko kam karta hai." },
      { id = 18; category = #beMoreConfident;     text = "Power pose try karo: 2 min ke liye seedhe khade ho — confidence hormones naturally badhte hain." },
      { id = 19; category = #beMoreConfident;     text = "Apni achievements ka journal rakho — bure din mein padhoge toh yaad rahega tum kitna kar chuke ho." },
      { id = 20; category = #beMoreConfident;     text = "Darr lag raha hai? Seekhne ka sign hai — comfort zone ke bahar hi growth hoti hai." },
      { id = 21; category = #reduceStress;        text = "Exam pressure mein deep breathing (4-7-8): 4 sec saans lo, 7 sec roko, 8 sec mein chhoddo — instant calm." },
      // Communication Skills
      { id = 22; category = #communicationSkills; text = "Jab koi baat kare, pehle poori baat suno — baat kaatna trust toodta hai, sunna rishte banata hai." },
      { id = 23; category = #communicationSkills; text = "Teachers se sawal puchne se daroo mat — curious hona weakness nahi, intelligence hai." },
      { id = 24; category = #communicationSkills; text = "Apni raay confident tarike se dena seekho — I think... se shuru karo sentences." },
      { id = 25; category = #communicationSkills; text = "Class mein ek baar zaroor bolne ki koshish karo — aadat padti hai toh darr khud chala jaata hai." },
      { id = 26; category = #communicationSkills; text = "Conflict mein blame ki jagah feeling share karo — baat laд'ai nahi samjhauta ban jaati hai." },
      // Personal Development / Leadership
      { id = 27; category = #leadershipSkills;    text = "Leader woh nahi jo sabse tez hai — jo akele chal sakta ho lekin team ke saath chalta hai." },
      { id = 28; category = #leadershipSkills;    text = "Responsibility lo apni galtiyon ki — meri galti thi bolna sabse bada leadership skill hai." },
      { id = 29; category = #leadershipSkills;    text = "Apne class group project mein initiative lo — yahi habit future mein leaders banati hai." },
      { id = 30; category = #improveMemory;       text = "Padhai ke baad sona memory consolidate karta hai — raat ko padhna aur so jaana = perfect revision." },
      { id = 31; category = #improveMemory;       text = "Visualization technique: jo padh rahe ho uski movie apne dimag mein chalao — memory 3x better hoti hai." },
      { id = 32; category = #improveMemory;       text = "Difficult content ko rhyme ya acronym mein convert karo — brain patterns ko better store karta hai." },
    ];
    for (t in curated.values()) {
      tips.add(t);
    };
    tips.size();
  };
}
