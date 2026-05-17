import type { Vec2, WindState, WindZoneState } from "../types";
import { normalizeDeg } from "../utils/math";

export function localWindAt(position: Vec2, baseWind: WindState, zones: WindZoneState[]): WindState {
  const zone = zones.find((item) => contains(item, position));
  if (!zone) return baseWind;

  const pulse = Math.sin(zone.phase) * 0.25;
  return {
    ...baseWind,
    speedKnots: Math.max(0, baseWind.speedKnots + zone.speedDeltaKnots + pulse),
    directionDeg: normalizeDeg(baseWind.directionDeg + zone.shiftDeg)
  };
}

export function updateWindZones(zones: WindZoneState[], dt: number): WindZoneState[] {
  return zones.map((zone) => ({
    ...zone,
    phase: zone.phase + zone.phaseSpeed * dt
  }));
}

function contains(zone: WindZoneState, position: Vec2) {
  return (
    position.x >= zone.bounds.x &&
    position.x <= zone.bounds.x + zone.bounds.width &&
    position.y >= zone.bounds.y &&
    position.y <= zone.bounds.y + zone.bounds.height
  );
}
