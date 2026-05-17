import { useEffect } from "react";
import { useGameStore } from "../../store/gameStore";
import type { BoatControls, BoatId } from "../types";

const keyMap: Record<string, { boat: BoatId; axis: keyof BoatControls; value: -1 | 1 }> = {
  KeyA: { boat: "red", axis: "turn", value: -1 },
  KeyD: { boat: "red", axis: "turn", value: 1 },
  KeyW: { boat: "red", axis: "throttle", value: 1 },
  KeyS: { boat: "red", axis: "throttle", value: -1 },
  ArrowLeft: { boat: "blue", axis: "turn", value: -1 },
  ArrowRight: { boat: "blue", axis: "turn", value: 1 },
  ArrowUp: { boat: "blue", axis: "throttle", value: 1 },
  ArrowDown: { boat: "blue", axis: "throttle", value: -1 }
};

export function useKeyboardControls() {
  const setControl = useGameStore((state) => state.setControl);
  const togglePause = useGameStore((state) => state.togglePause);
  const restart = useGameStore((state) => state.restart);

  useEffect(() => {
    const downKeys = new Set<string>();

    const updateAxis = (boat: BoatId, axis: keyof BoatControls) => {
      const entries = Object.entries(keyMap).filter(([, mapping]) => mapping.boat === boat && mapping.axis === axis);
      const value = entries.reduce<-1 | 0 | 1>((next, [code, mapping]) => {
        if (!downKeys.has(code)) return next;
        return mapping.value;
      }, 0);
      setControl(boat, { [axis]: value });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        togglePause();
        return;
      }
      if (event.code === "KeyR") {
        restart();
        return;
      }

      const mapping = keyMap[event.code];
      if (!mapping) return;
      event.preventDefault();
      downKeys.add(event.code);
      updateAxis(mapping.boat, mapping.axis);
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      const mapping = keyMap[event.code];
      if (!mapping) return;
      event.preventDefault();
      downKeys.delete(event.code);
      updateAxis(mapping.boat, mapping.axis);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [restart, setControl, togglePause]);
}
