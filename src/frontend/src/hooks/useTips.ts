import { createActor } from "@/backend";
import type { DailyTip } from "@/backend";
import { dayOfYear } from "@/lib/date-utils";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useDailyTip() {
  const { actor, isFetching } = useActor(createActor);
  const doy = dayOfYear();
  return useQuery<DailyTip | null>({
    queryKey: ["dailyTip", doy.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDailyTip(doy);
    },
    enabled: !!actor && !isFetching,
  });
}
