import { createActor } from "@/backend";
import type { DailyCheckInRequest } from "@/backend";
import { todayString, weekEndDate } from "@/lib/date-utils";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useStreak() {
  const { actor, isFetching } = useActor(createActor);
  const today = todayString();
  return useQuery<bigint>({
    queryKey: ["streak", today],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getStreak(today);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWeeklyInsights() {
  const { actor, isFetching } = useActor(createActor);
  const endDate = weekEndDate();
  return useQuery({
    queryKey: ["weeklyInsights", endDate],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getWeeklyInsights(endDate);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDailyCheckIn() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: DailyCheckInRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.dailyCheckIn(req);
    },
    onSuccess: () => {
      const today = todayString();
      qc.invalidateQueries({ queryKey: ["streak", today] });
      qc.invalidateQueries({ queryKey: ["profile"] });
      qc.invalidateQueries({ queryKey: ["weeklyInsights"] });
    },
  });
}
