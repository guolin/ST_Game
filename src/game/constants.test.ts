import { describe, expect, it } from "vitest";
import { WORLD } from "./constants";

describe("WORLD", () => {
  it("uses a large tactical course that stays suitable for full-map multiplayer play", () => {
    expect(WORLD.width).toBeGreaterThanOrEqual(2600);
    expect(WORLD.height).toBeGreaterThanOrEqual(1700);
    expect(WORLD.finishLine.left.y - WORLD.mark.y).toBeGreaterThanOrEqual(1200);
  });
});
