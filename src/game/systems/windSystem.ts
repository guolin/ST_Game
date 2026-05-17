import type { WindState } from "../types";
import { normalizeDeg } from "../utils/math";

export function updateWind(wind: WindState, elapsedMs: number): WindState {
  const seconds = elapsedMs / 1000;
  const oscillationDeg = Math.sin(seconds * 0.34) * 9 + Math.sin(seconds * 0.11) * 4;

  return {
    ...wind,
    oscillationDeg,
    directionDeg: normalizeDeg(28 + oscillationDeg),
    speedKnots: 12 + Math.sin(seconds * 0.21) * 1.8
  };
}
