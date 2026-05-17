import { describe, expect, it } from "vitest";
import { updateRaceProgress } from "./raceSystem";
import type { BoatState, RaceState } from "../types";

const baseBoat: BoatState = {
  id: "red",
  name: "Player 1",
  color: "#ff533d",
  position: { x: 400, y: 120 },
  headingDeg: 0,
  speed: 0,
  velocity: { x: 0, y: 0 },
  roundedMark: false,
  finished: false,
  track: []
};

const race: RaceState = {
  phase: "racing",
  countdownMs: 0,
  elapsedMs: 1000
};

describe("updateRaceProgress", () => {
  it("marks a boat as rounded when it passes near the upwind mark", () => {
    const result = updateRaceProgress({
      boats: [baseBoat],
      race,
      mark: { x: 400, y: 100 },
      finishLine: { left: { x: 260, y: 620 }, right: { x: 540, y: 620 } }
    });

    expect(result.boats[0].roundedMark).toBe(true);
    expect(result.race.winner).toBeUndefined();
  });

  it("declares a winner only after mark rounding and finish crossing", () => {
    const result = updateRaceProgress({
      boats: [{ ...baseBoat, roundedMark: true, position: { x: 400, y: 622 } }],
      race,
      mark: { x: 400, y: 100 },
      finishLine: { left: { x: 260, y: 620 }, right: { x: 540, y: 620 } }
    });

    expect(result.boats[0].finished).toBe(true);
    expect(result.race.phase).toBe("finished");
    expect(result.race.winner).toBe("red");
  });
});
