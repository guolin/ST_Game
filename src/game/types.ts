export type BoatId = "red" | "blue";

export type Vec2 = {
  x: number;
  y: number;
};

export type BoatState = {
  id: BoatId;
  name: string;
  color: string;
  position: Vec2;
  headingDeg: number;
  speed: number;
  velocity: Vec2;
  roundedMark: boolean;
  finished: boolean;
  track: Vec2[];
};

export type WindState = {
  directionDeg: number;
  speedKnots: number;
  oscillationDeg: number;
};

export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type WindZoneState = {
  id: string;
  bounds: Rect;
  speedDeltaKnots: number;
  shiftDeg: number;
  color: string;
  alpha: number;
  phase: number;
  phaseSpeed: number;
};

export type CurrentZone = {
  id: string;
  center: Vec2;
  radius: number;
  vector: Vec2;
};

export type RacePhase = "prestart" | "racing" | "finished" | "paused";

export type RaceState = {
  phase: RacePhase;
  countdownMs: number;
  elapsedMs: number;
  winner?: BoatId;
};

export type BoatControls = {
  turn: number;
  throttle: -1 | 0 | 1;
};

export type LineSegment = {
  left: Vec2;
  right: Vec2;
};

export type OverlaySettings = {
  wind: boolean;
  current: boolean;
  tracks: boolean;
  laylines: boolean;
  noGoZone: boolean;
};
