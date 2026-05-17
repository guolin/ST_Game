import type { BoatId } from "../../game/types";
import { PIXELS_PER_KNOT } from "../../game/systems/boatPhysics";
import { useGameStore } from "../../store/gameStore";

type PlayerPanelProps = {
  boatId: BoatId;
};

export function PlayerPanel({ boatId }: PlayerPanelProps) {
  const boat = useGameStore((state) => state.boats.find((item) => item.id === boatId));
  if (!boat) return null;

  return (
    <section className={`player-panel ${boatId}`}>
      <span className="player-dot" style={{ backgroundColor: boat.color }} />
      <strong>{boat.name}</strong>
      <span>{Math.round(boat.speed / PIXELS_PER_KNOT)} kt</span>
      <span>{boat.roundedMark ? "已绕标" : "抢风中"}</span>
    </section>
  );
}
