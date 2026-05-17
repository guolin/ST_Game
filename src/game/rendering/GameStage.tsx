import { Application, extend } from "@pixi/react";
import { Container, Graphics, Text } from "pixi.js";
import { useGameStore } from "../../store/gameStore";
import { WORLD } from "../constants";
import { BoatSprite } from "./BoatSprite";
import { CourseLayer } from "./CourseLayer";
import { CurrentLayer } from "./CurrentLayer";
import { TacticalOverlayLayer } from "./TacticalOverlayLayer";
import { WaterLayer } from "./WaterLayer";
import { WindLayer } from "./WindLayer";
import { WindZoneLayer } from "./WindZoneLayer";

extend({ Container, Graphics, Text });

export function GameStage() {
  const boats = useGameStore((state) => state.boats);
  const windZones = useGameStore((state) => state.windZones);
  const currents = useGameStore((state) => state.currents);
  const overlays = useGameStore((state) => state.overlays);
  const wind = useGameStore((state) => state.wind);

  return (
    <Application
      width={WORLD.width}
      height={WORLD.height}
      backgroundAlpha={0}
      antialias
      resolution={window.devicePixelRatio || 1}
      className="game-canvas"
    >
      <pixiContainer>
        <WaterLayer />
        <WindZoneLayer zones={windZones} />
        <CurrentLayer currents={currents} visible={overlays.current} />
        <WindLayer wind={wind} visible={overlays.wind} />
        <CourseLayer />
        <TacticalOverlayLayer boats={boats} overlays={overlays} wind={wind} />
        {boats.map((boat) => (
          <BoatSprite key={boat.id} boat={boat} />
        ))}
      </pixiContainer>
    </Application>
  );
}
