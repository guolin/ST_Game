import { useEffect, useRef } from "react";
import { useGameStore } from "../../store/gameStore";

const LEFT_BOAT_ID = "red";
const STEERING_AXIS = 0;
const AXIS_DEADZONE = 0.05;
const GAMEPAD_STEERING_SENSITIVITY = 1.6;

export function gamepadAxisToTurn(axisValue: number | undefined) {
  if (axisValue === undefined || Math.abs(axisValue) < AXIS_DEADZONE) return 0;
  return Math.max(-1, Math.min(1, axisValue * GAMEPAD_STEERING_SENSITIVITY));
}

export function useGamepadControls() {
  const setControl = useGameStore((state) => state.setControl);
  const lastTurnRef = useRef(0);

  useEffect(() => {
    let frame = 0;

    const poll = () => {
      const gamepads = navigator.getGamepads?.() ?? [];
      const gamepad = Array.from(gamepads).find((item): item is Gamepad => Boolean(item?.connected));
      const turn = gamepadAxisToTurn(gamepad?.axes[STEERING_AXIS]);

      if (turn !== lastTurnRef.current) {
        lastTurnRef.current = turn;
        setControl(LEFT_BOAT_ID, { turn });
      }

      frame = requestAnimationFrame(poll);
    };

    frame = requestAnimationFrame(poll);
    return () => cancelAnimationFrame(frame);
  }, [setControl]);
}
