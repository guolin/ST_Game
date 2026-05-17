import { create } from "zustand";
import {
  INITIAL_BOATS,
  INITIAL_CURRENTS,
  INITIAL_OVERLAYS,
  INITIAL_RACE,
  INITIAL_WIND,
  INITIAL_WIND_ZONES,
  WORLD
} from "../game/constants";
import type { BoatControls, BoatId, BoatState, CurrentZone, OverlaySettings, RaceState, WindState, WindZoneState } from "../game/types";
import { currentAt } from "../game/systems/currentSystem";
import { updateBoatPhysics } from "../game/systems/boatPhysics";
import { updateRaceProgress } from "../game/systems/raceSystem";
import { updateWind } from "../game/systems/windSystem";
import { localWindAt, updateWindZones } from "../game/systems/windZoneSystem";

type GameStore = {
  boats: BoatState[];
  race: RaceState;
  wind: WindState;
  windZones: WindZoneState[];
  currents: CurrentZone[];
  overlays: OverlaySettings;
  timeScale: number;
  controls: Record<BoatId, BoatControls>;
  tick: (dt: number) => void;
  setControl: (boatId: BoatId, control: Partial<BoatControls>) => void;
  toggleOverlay: (key: keyof OverlaySettings) => void;
  togglePause: () => void;
  toggleSlowMotion: () => void;
  restart: () => void;
};

function cloneInitialBoats() {
  return INITIAL_BOATS.map((boat) => ({ ...boat, position: { ...boat.position }, velocity: { ...boat.velocity }, track: [] }));
}

export const useGameStore = create<GameStore>((set, get) => ({
  boats: cloneInitialBoats(),
  race: { ...INITIAL_RACE },
  wind: { ...INITIAL_WIND },
  windZones: INITIAL_WIND_ZONES.map((zone) => ({ ...zone, bounds: { ...zone.bounds } })),
  currents: INITIAL_CURRENTS,
  overlays: { ...INITIAL_OVERLAYS },
  timeScale: 1,
  controls: {
    red: { turn: 0, throttle: 0 },
    blue: { turn: 0, throttle: 0 }
  },
  tick: (rawDt) => {
    const state = get();
    if (state.race.phase === "paused" || state.race.phase === "finished") return;

    const dt = Math.min(0.04, rawDt) * state.timeScale;
    const elapsedMs = state.race.elapsedMs + dt * 1000;
    const wind = updateWind(state.wind, elapsedMs);
    const windZones = updateWindZones(state.windZones, dt);
    let race: RaceState = {
      ...state.race,
      elapsedMs,
      countdownMs: state.race.phase === "prestart" ? Math.max(0, state.race.countdownMs - dt * 1000) : state.race.countdownMs
    };

    if (race.phase === "prestart" && race.countdownMs <= 0) {
      race = { ...race, phase: "racing", countdownMs: 0 };
    }

    let boats = state.boats.map((boat) => {
      const current = currentAt(boat.position, state.currents);
      const localWind = localWindAt(boat.position, wind, windZones);
      const next = updateBoatPhysics({
        boat,
        controls: state.controls[boat.id],
        wind: localWind,
        current,
        windPressureMultiplier: 1,
        dt
      });

      return {
        ...next,
        position: {
          x: Math.max(32, Math.min(WORLD.width - 32, next.position.x)),
          y: Math.max(32, Math.min(WORLD.height - 32, next.position.y))
        }
      };
    });

    if (race.phase === "racing") {
      const progress = updateRaceProgress({
        boats,
        race,
        mark: WORLD.mark,
        finishLine: WORLD.finishLine
      });
      boats = progress.boats;
      race = progress.race;
    }

    set({ boats, race, wind, windZones });
  },
  setControl: (boatId, control) => {
    set((state) => ({
      controls: {
        ...state.controls,
        [boatId]: { ...state.controls[boatId], ...control }
      }
    }));
  },
  toggleOverlay: (key) => set((state) => ({ overlays: { ...state.overlays, [key]: !state.overlays[key] } })),
  togglePause: () => {
    set((state) => ({
      race: {
        ...state.race,
        phase: state.race.phase === "paused" ? (state.race.countdownMs > 0 ? "prestart" : "racing") : "paused"
      }
    }));
  },
  toggleSlowMotion: () => set((state) => ({ timeScale: state.timeScale === 1 ? 0.5 : 1 })),
  restart: () =>
    set({
      boats: cloneInitialBoats(),
      race: { ...INITIAL_RACE },
      wind: { ...INITIAL_WIND },
      windZones: INITIAL_WIND_ZONES.map((zone) => ({ ...zone, bounds: { ...zone.bounds } })),
      controls: {
        red: { turn: 0, throttle: 0 },
        blue: { turn: 0, throttle: 0 }
      },
      timeScale: 1
    })
}));
