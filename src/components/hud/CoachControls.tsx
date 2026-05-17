import { useGameStore } from "../../store/gameStore";
import type { OverlaySettings } from "../../game/types";

const overlayLabels: Record<keyof OverlaySettings, string> = {
  wind: "风",
  current: "流",
  tracks: "航迹",
  laylines: "Layline",
  noGoZone: "禁航角"
};

export function CoachControls() {
  const overlays = useGameStore((state) => state.overlays);
  const timeScale = useGameStore((state) => state.timeScale);
  const toggleOverlay = useGameStore((state) => state.toggleOverlay);
  const togglePause = useGameStore((state) => state.togglePause);
  const toggleSlowMotion = useGameStore((state) => state.toggleSlowMotion);
  const restart = useGameStore((state) => state.restart);

  return (
    <section className="coach-controls">
      <button type="button" onClick={togglePause}>
        暂停/继续
      </button>
      <button type="button" onClick={toggleSlowMotion}>
        {timeScale === 1 ? "慢放" : "正常速度"}
      </button>
      <button type="button" onClick={restart}>
        重开
      </button>
      <div className="overlay-toggles">
        {(Object.keys(overlayLabels) as Array<keyof OverlaySettings>).map((key) => (
          <label key={key}>
            <input type="checkbox" checked={overlays[key]} onChange={() => toggleOverlay(key)} />
            {overlayLabels[key]}
          </label>
        ))}
      </div>
    </section>
  );
}
