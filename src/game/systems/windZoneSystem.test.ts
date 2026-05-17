import { describe, expect, it } from "vitest";
import { localWindAt, updateWindZones } from "./windZoneSystem";
import type { WindZoneState } from "../types";

const zones: WindZoneState[] = [
  {
    id: "strong-left",
    bounds: { x: 0, y: 0, width: 500, height: 500 },
    speedDeltaKnots: 2,
    shiftDeg: -8,
    color: "#0a5276",
    alpha: 0.18,
    phase: 0,
    phaseSpeed: 0.2
  },
  {
    id: "soft-right",
    bounds: { x: 500, y: 0, width: 500, height: 500 },
    speedDeltaKnots: -1.5,
    shiftDeg: 6,
    color: "#63d7ff",
    alpha: 0.1,
    phase: 1,
    phaseSpeed: 0.1
  }
];

describe("localWindAt", () => {
  it("applies local wind speed and direction changes inside a zone", () => {
    const wind = localWindAt({ x: 250, y: 250 }, { directionDeg: 30, speedKnots: 12, oscillationDeg: 0 }, zones);

    expect(wind.speedKnots).toBeCloseTo(14);
    expect(wind.directionDeg).toBeCloseTo(22);
  });

  it("keeps base wind outside wind zones", () => {
    const wind = localWindAt({ x: 1200, y: 900 }, { directionDeg: 30, speedKnots: 12, oscillationDeg: 0 }, zones);

    expect(wind.speedKnots).toBeCloseTo(12);
    expect(wind.directionDeg).toBeCloseTo(30);
  });
});

describe("updateWindZones", () => {
  it("slowly changes zone phase without moving the tactical regions", () => {
    const updated = updateWindZones(zones, 2);

    expect(updated[0].bounds).toEqual(zones[0].bounds);
    expect(updated[0].phase).toBeCloseTo(0.4);
    expect(updated[1].phase).toBeCloseTo(1.2);
  });
});
