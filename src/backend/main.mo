import Types "types/student-data";
import StudentMixin "mixins/student-data-api";
import Map "mo:core/Map";
import List "mo:core/List";

actor {
  let students = Map.empty<Types.UserId, Types.StudentInternal>();
  let tips = List.empty<Types.DailyTip>();
  let state = { var nextGoalId : Nat = 1 };

  include StudentMixin(students, tips, state);
};
