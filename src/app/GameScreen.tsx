import { CoachControls } from "../components/hud/CoachControls";
import { Countdown } from "../components/hud/Countdown";
import { CurrentPanel } from "../components/hud/CurrentPanel";
import { PlayerPanel } from "../components/hud/PlayerPanel";
import { WindPanel } from "../components/hud/WindPanel";
import { useGameLoop } from "../game/loop/useGameLoop";
import { useGamepadControls } from "../game/loop/gamepadControls";
import { useKeyboardControls } from "../game/loop/useKeyboardControls";
import { GameStage } from "../game/rendering/GameStage";

export function GameScreen() {
  useGameLoop();
  useGamepadControls();
  useKeyboardControls();

  return (
    <main className="game-screen">
      <GameStage />
      <div className="hud">
        <Countdown />
        <WindPanel />
        <CurrentPanel />
        <PlayerPanel boatId="red" />
        <PlayerPanel boatId="blue" />
        <CoachControls />
        <div className="controls-hint">P1 手柄 AXIS 0 / A/D W/S · P2 ←/→ ↑/↓ · Space 暂停 · R 重开</div>
      </div>
    </main>
  );
}
