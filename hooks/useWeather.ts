import type { Coordinates } from "@/types/weather";
import { useQuery } from "@tanstack/react-query";

export function useWeatherQuery(coordinates: Coordinates | null) {
  useQuery({
    queryKey: ["weather"],
  });
}
