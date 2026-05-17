import { describe, expect, it } from "vitest";
import { updateBoatPhysics } from "./boatPhysics";
import type { BoatState } from "../types";

const boat: BoatState = {
  id: "red",
  name: "Player 1",
  color: "#ff533d",
  position: { x: 0, y: 0 },
  headingDeg: 90,
  speed: 0,
  velocity: { x: 0, y: 0 },
  roundedMark: false,
  finished: false,
  track: []
};

describe("updateBoatPhysics", () => {
  it("accelerates briskly on a beam reach without sprinting across the full course", () => {
    const next = updateBoatPhysics({
      boat,
      controls: { turn: 0, throttle: 1 },
      wind: { directionDeg: 0, speedKnots: 12, oscillationDeg: 0 },
      current: { x: 0, y: 0 },
      windPressureMultiplier: 1,
      dt: 1
    });

    expect(next.speed).toBeGreaterThan(50);
    expect(next.speed).toBeLessThan(75);
    expect(next.position.x).toBeGreaterThan(40);
    expect(next.position.x).toBeLessThan(75);
  });

  it("turns with keyboard input and keeps heading normalized", () => {
    const next = updateBoatPhysics({
      boat: { ...boat, headingDeg: 350 },
      controls: { turn: 1, throttle: 0 },
      wind: { directionDeg: 0, speedKnots: 12, oscillationDeg: 0 },
      current: { x: 0, y: 0 },
      windPressureMultiplier: 1,
      dt: 1
    });

    expect(next.headingDeg).toBeGreaterThanOrEqual(0);
    expect(next.headingDeg).toBeLessThan(360);
  });

  it("adds water current to the movement vector", () => {
    const next = updateBoatPhysics({
      boat,
      controls: { turn: 0, throttle: 0 },
      wind: { directionDeg: 0, speedKnots: 12, oscillationDeg: 0 },
      current: { x: 20, y: -10 },
      windPressureMultiplier: 1,
      dt: 1
    });

    expect(next.position.x).toBeGreaterThan(20);
    expect(next.position.y).toBeLessThan(0);
  });
});
