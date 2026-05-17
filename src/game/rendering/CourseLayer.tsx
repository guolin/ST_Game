import { useCallback } from "react";
import type { Graphics as PixiGraphics } from "pixi.js";
import { WORLD } from "../constants";
import { GraphicsShape } from "./GraphicsShape";

export function CourseLayer() {
  const draw = useCallback((graphics: PixiGraphics) => {
    graphics.clear();
    graphics.moveTo(WORLD.finishLine.left.x, WORLD.finishLine.left.y);
    graphics.lineTo(WORLD.finishLine.right.x, WORLD.finishLine.right.y);
    graphics.stroke({ color: "#ffffff", alpha: 0.95, width: 4 });
    graphics.circle(WORLD.finishLine.left.x, WORLD.finishLine.left.y, 20).fill("#f4fbff").stroke({ color: "#a9d4e6", width: 3 });
    graphics.circle(WORLD.finishLine.right.x, WORLD.finishLine.right.y, 20).fill("#f4fbff").stroke({ color: "#a9d4e6", width: 3 });

    graphics.circle(WORLD.mark.x, WORLD.mark.y, 56).stroke({ color: "#ffd36e", alpha: 0.86, width: 3 });
    graphics.circle(WORLD.mark.x, WORLD.mark.y, 23).fill("#ff8a18").stroke({ color: "#c94e08", width: 5 });
    graphics.circle(WORLD.mark.x, WORLD.mark.y - 16, 11).fill("#ffbb4d");
  }, []);

  return (
    <pixiContainer>
      <GraphicsShape draw={draw} />
      <pixiText
        text="绕标"
        x={WORLD.mark.x + 38}
        y={WORLD.mark.y + 24}
        style={{ fill: "#ffffff", fontFamily: "Arial", fontSize: 26, fontWeight: "700" }}
      />
    </pixiContainer>
  );
}
