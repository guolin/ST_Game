import type { BoatState, LineSegment, RaceState, Vec2 } from "../types";
import { distance } from "../utils/math";

type UpdateRaceProgressInput = {
  boats: BoatState[];
  race: RaceState;
  mark: Vec2;
  finishLine: LineSegment;
};

const MARK_ROUNDING_RADIUS = 62;
const FINISH_TOLERANCE = 18;

export function updateRaceProgress({ boats, race, mark, finishLine }: UpdateRaceProgressInput) {
  if (race.phase !== "racing") return { boats, race };

  let nextRace = race;
  const nextBoats = boats.map((boat) => {
    const roundedMark = boat.roundedMark || distance(boat.position, mark) <= MARK_ROUNDING_RADIUS;
    const finished =
      boat.finished || (roundedMark && crossesFinishLine(boat.position, finishLine));

    if (finished && !nextRace.winner) {
      nextRace = {
        ...nextRace,
        phase: "finished",
        winner: boat.id
      };
    }

    return {
      ...boat,
      roundedMark,
      finished
    };
  });

  return { boats: nextBoats, race: nextRace };
}

function crossesFinishLine(position: Vec2, finishLine: LineSegment) {
  const minX = Math.min(finishLine.left.x, finishLine.right.x);
  const maxX = Math.max(finishLine.left.x, finishLine.right.x);
  const lineY = (finishLine.left.y + finishLine.right.y) / 2;

  return position.x >= minX && position.x <= maxX && Math.abs(position.y - lineY) <= FINISH_TOLERANCE;
}
