import { type PointerEvent, useRef } from "react";
import { isCalm } from "@/app/lib/motion";
import { defaultTheme } from "@/app/styles/theme/default";
import { TILE, tileBox } from "../Tiles";
import { isBehindText } from "./Wall";

const { color, wallGlow } = defaultTheme;

/** Acende pastilhas da parede. Cada luz é uma pastilha a mais, que some quando apaga. */
export function useWallLight() {
  const lights = useRef<SVGGElement>(null);
  const lit = useRef(new Map<string, SVGRectElement>());
  const lastTile = useRef("");

  const light = (column: number, row: number, fill: string, frames: Keyframe[], options: KeyframeAnimationOptions) => {
    const id = `${column} ${row}`;
    lit.current.get(id)?.remove();

    const tile = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    Object.entries({ ...tileBox(column, row, 0.9), fill }).forEach(([name, value]) => tile.setAttribute(name, `${value}`));
    lit.current.set(id, tile);
    lights.current?.append(tile);

    tile.animate(frames, { easing: "ease-out", fill: "both", ...options }).onfinish = () => {
      tile.remove();
      if (lit.current.get(id) === tile) lit.current.delete(id);
    };
  };

  /** Mede o tamanho da pastilha na tela e onde a grade começa. */
  const measure = () => {
    const box = lights.current?.ownerSVGElement?.getBoundingClientRect();
    return box && { left: box.left, top: box.top, size: (box.width / 100) * TILE };
  };

  /** A parede acende perto do mouse ou do dedo e apaga devagar. */
  const follow = ({ clientX, clientY }: PointerEvent<HTMLElement>) => {
    const grid = measure();
    if (!grid || isCalm()) return;

    const x = (clientX - grid.left) / grid.size;
    const y = (clientY - grid.top) / grid.size;
    const [column, row] = [Math.floor(x), Math.floor(y)];
    if (lastTile.current === `${column} ${row}`) return;
    lastTile.current = `${column} ${row}`;

    for (let c = column - 2; c <= column + 2; c++) {
      for (let r = row - 2; r <= row + 2; r++) {
        const glow = wallGlow.find(({ reach }) => Math.hypot(c + 0.5 - x, r + 0.5 - y) < reach);
        if (!glow) continue;
        light(c, r, isBehindText(c, r) ? glow.calm : glow.color, [{ opacity: 1 }, { opacity: 0 }], { duration: 1100 });
      }
    }
  };

  /** Uma luz corre a abertura inteira a partir de uma pastilha. */
  const ripple = (column: number, row: number, wait: number) => {
    const grid = measure();
    const area = lights.current?.closest("section")?.getBoundingClientRect();
    if (!grid || !area) return;

    const timing = (c: number, r: number) => ({ delay: wait + Math.hypot(c - column, r - row) * 65, duration: 560 });

    for (let c = Math.floor((area.left - grid.left) / grid.size); c * grid.size + grid.left < area.right; c++) {
      for (let r = Math.floor((area.top - grid.top) / grid.size); r * grid.size + grid.top < area.bottom; r++) {
        const fill = isBehindText(c, r) ? wallGlow[0].calm : color.outline;
        light(c, r, fill, [{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }], timing(c, r));
      }
    }

    lights.current?.ownerSVGElement?.querySelectorAll<SVGRectElement>(".tooth").forEach((tile) => {
      const [c, r] = [tile.x, tile.y].map(({ baseVal }) => Math.floor(baseVal.value / TILE));
      tile.animate([{ fill: color.white }, { fill: color.sky, offset: 0.25 }, { fill: color.white }], { easing: "ease-out", ...timing(c, r) });
    });
  };

  return { lights, follow, ripple };
}

export type WallLight = ReturnType<typeof useWallLight>;
