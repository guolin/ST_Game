import { useGameStore } from "../../store/gameStore";

export function Countdown() {
  const race = useGameStore((state) => state.race);
  const seconds = Math.ceil(race.countdownMs / 1000);

  if (race.phase === "finished") {
    return <div className="countdown winner">{race.winner === "red" ? "玩家 1 获胜" : "玩家 2 获胜"}</div>;
  }

  if (race.phase === "racing") {
    return <div className="countdown racing">{formatTime(race.elapsedMs)}</div>;
  }

  if (race.phase === "paused") {
    return <div className="countdown paused">PAUSED</div>;
  }

  return <div className={`countdown ${seconds <= 10 ? "urgent" : ""}`}>{`00:${seconds.toString().padStart(2, "0")}`}</div>;
}

function formatTime(ms: number) {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${(seconds % 60).toString().padStart(2, "0")}`;
}
