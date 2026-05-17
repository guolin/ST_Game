import type { BoatControls, BoatState, Vec2, WindState } from "../types";
import { headingToVector, normalizeDeg, scale } from "../utils/math";
import { polarMultiplier } from "./polar";

export const PIXELS_PER_KNOT = 5.4;
const TURN_RATE_DEG_PER_SECOND = 72;
const ACCELERATION = 0.9;
const DECELERATION = 1.25;
const MAX_TRACK_POINTS = 260;

type UpdateBoatPhysicsInput = {
  boat: BoatState;
  controls: BoatControls;
  wind: WindState;
  current: Vec2;
  windPressureMultiplier: number;
  dt: number;
};

export function updateBoatPhysics({
  boat,
  controls,
  wind,
  current,
  windPressureMultiplier,
  dt
}: UpdateBoatPhysicsInput): BoatState {
  const headingDeg = normalizeDeg(boat.headingDeg + controls.turn * TURN_RATE_DEG_PER_SECOND * dt);
  const windAngle = headingDeg - wind.directionDeg;
  const polar = polarMultiplier(windAngle);
  const targetSpeed = wind.speedKnots * PIXELS_PER_KNOT * polar * windPressureMultiplier;
  const throttleBias = controls.throttle * 18;
  const biasedTarget = Math.max(0, targetSpeed + throttleBias);
  const response = biasedTarget > boat.speed ? ACCELERATION : DECELERATION;
  const speed = boat.speed + (biasedTarget - boat.speed) * Math.min(1, response * dt);
  const direction = headingToVector(headingDeg);
  const velocity = {
    x: direction.x * speed + current.x,
    y: direction.y * speed + current.y
  };
  const position = {
    x: boat.position.x + velocity.x * dt,
    y: boat.position.y + velocity.y * dt
  };
  const track = appendTrackPoint(boat.track, position);

  return {
    ...boat,
    position,
    headingDeg,
    speed,
    velocity,
    track
  };
}

function appendTrackPoint(track: Vec2[], position: Vec2) {
  const last = track[track.length - 1];
  const shouldAppend = !last || Math.hypot(last.x - position.x, last.y - position.y) > 6;
  const next = shouldAppend ? [...track, position] : track;
  return next.length > MAX_TRACK_POINTS ? next.slice(next.length - MAX_TRACK_POINTS) : next;
}
