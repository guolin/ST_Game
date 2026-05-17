import { describe, expect, it } from "vitest";
import { gamepadAxisToTurn } from "./gamepadControls";

describe("gamepadAxisToTurn", () => {
  it("amplifies axis 0 direction and magnitude as continuous turn input", () => {
    expect(gamepadAxisToTurn(0.5)).toBe(0.8);
    expect(gamepadAxisToTurn(-0.25)).toBe(-0.4);
  });

  it("stops turning near center and clamps out-of-range values", () => {
    expect(gamepadAxisToTurn(0)).toBe(0);
    expect(gamepadAxisToTurn(0.04)).toBe(0);
    expect(gamepadAxisToTurn(2)).toBe(1);
    expect(gamepadAxisToTurn(-2)).toBe(-1);
  });
});
