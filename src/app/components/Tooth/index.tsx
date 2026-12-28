import { type AnimationEvent, type PointerEvent, useRef, useState } from "react";
import { isCalm } from "@/app/lib/motion";
import { defaultTheme } from "@/app/styles/theme/default";
import { TILE, eachTile, tileBox } from "../Tiles";
import { ToothButton } from "./styles";

const { color, wall, wallGlow } = defaultTheme;

/** Quanto tempo depois de começar a cair a pastilha rosa encosta no lugar, em milissegundos. */
const FIT_TIME = 520;

// Números são os azuis de theme.wall, "#" é o dente e "o" é a pastilha que falta.
const DRAWING = [
  "0123450012",
  "4###10###4",
  "1########0",
  "5#####o##1",
  "2########4",
  "00######00",
  "30##04##41",
  "02##40##13",
  "4500123450",
];

/** As pastilhas do dente sobem de baixo para cima, com um atraso pequeno e irregular entre elas. */
function buildDelay(column: number, row: number) {
  const fromBottom = DRAWING.length - 1 - row;
  return fromBottom * 85 + column * 30 + ((column + fromBottom) % 4) * 35;
}

/** Distância entre o centro de uma pastilha e um ponto do desenho, contada em pastilhas. */
function distance(tile: SVGRectElement, x: number, y: number) {
  const { x: left, y: top, width, height } = tile.getBBox();
  return Math.hypot(left + width / 2 - x, top + height / 2 - y) / TILE;
}

/** Quando a pastilha rosa encaixa, uma luz corre a parede inteira a partir dela. */
function ripple({ target }: AnimationEvent<HTMLElement>) {
  const missing = target as SVGRectElement;
  if (!missing.matches(".missing")) return;

  const { x, y, width, height } = missing.getBBox();
  missing.ownerSVGElement?.querySelectorAll<SVGRectElement>(".wall, .tooth").forEach((tile) => {
    const fill = tile.getAttribute("fill");
    const light = tile.matches(".wall") ? color.outline : color.sky;
    tile.animate([{ fill }, { fill: light, offset: 0.25 }, { fill }] as Keyframe[], {
      delay: FIT_TIME + distance(tile, x + width / 2, y + height / 2) * 85,
      duration: 560,
      easing: "ease-out",
    });
  });
}

/** Dente da abertura. Clicar monta de novo, e a parede acende perto do mouse ou do dedo. */
export function Tooth() {
  const [round, setRound] = useState(0);
  const lastTile = useRef("");

  const handlePointerMove = ({ clientX, clientY, currentTarget }: PointerEvent<HTMLElement>) => {
    const svg = currentTarget.querySelector("svg");
    if (!svg || isCalm()) return;

    const box = svg.getBoundingClientRect();
    const x = ((clientX - box.left) / box.width) * svg.viewBox.baseVal.width;
    const y = ((clientY - box.top) / box.height) * svg.viewBox.baseVal.height;
    const tileUnder = `${Math.floor(x / TILE)}-${Math.floor(y / TILE)}`;
    if (tileUnder === lastTile.current) return;
    lastTile.current = tileUnder;

    svg.querySelectorAll<SVGRectElement>(".wall").forEach((tile) => {
      const glow = wallGlow.find(({ reach }) => distance(tile, x, y) < reach);
      if (!glow) return;
      tile.animate([{ fill: glow.color }, { fill: tile.getAttribute("fill") }] as Keyframe[], { duration: 1100, easing: "ease-out" });
    });
  };

  return (
    <ToothButton
      type="button"
      aria-label="Dente feito de pastilhas, com uma pastilha rosa. Montar de novo"
      onClick={() => setRound(round + 1)}
      onAnimationStart={ripple}
      onPointerMove={handlePointerMove}
    >
      <svg key={round} viewBox="0 0 100 90" aria-hidden="true">
        {eachTile(DRAWING).map(({ key, column, row }) => {
          const box = tileBox(column, row, 0.9);
          const id = `${column}-${row}`;

          if (key === "o") return <rect key={id} {...box} className="missing" fill={color.gum} />;
          if (key === "#") {
            return (
              <rect
                key={id}
                {...box}
                className="tooth"
                fill={color.white}
                style={{ animationDelay: `${buildDelay(column, row)}ms` }}
              />
            );
          }
          return <rect key={id} {...box} className="wall" fill={wall[Number(key)]} />;
        })}
      </svg>
    </ToothButton>
  );
}
