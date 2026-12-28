import { move } from "@/app/lib/motion";
import { defaultTheme } from "@/app/styles/theme/default";
import { TILE } from "../Tiles";
import { VeilSvg } from "./styles";

type VeilProps = {
  columns: number;
  rows: number;
  colors: readonly string[];
  /** Cor da junta. Para montar um desenho solto, use a cor do fundo nas pastilhas e na junta. */
  grout?: string;
};

/**
 * Parede de pastilhas por cima de um desenho ou de uma foto. O pai precisa de "position: relative".
 * Fica invisível até "lift" soltar as pastilhas.
 */
export function Veil({ columns, rows, colors, grout = defaultTheme.color.cobalt }: VeilProps) {
  return (
    <VeilSvg className="veil" viewBox={`0 0 ${columns * TILE} ${rows * TILE}`} preserveAspectRatio="none" stroke={grout} aria-hidden="true">
      {Array.from({ length: columns * rows }, (_, index) => {
        const column = index % columns;
        const row = Math.floor(index / columns);
        const pick = column * 7 + row * 5 + ((column * row) % 3);

        return (
          <rect key={index} x={column * TILE} y={row * TILE} width={TILE} height={TILE} fill={colors[pick % colors.length]} />
        );
      })}
    </VeilSvg>
  );
}

/** Solta as pastilhas de baixo para cima, com um atraso irregular entre elas. */
export function lift(veil: SVGSVGElement, { delay = 0, step = 50, duration = 300 } = {}) {
  const tiles = Array.from(veil.children);
  const columns = veil.viewBox.baseVal.width / TILE;
  const lastRow = tiles.length / columns - 1;

  const delays = tiles.map((_, index) => {
    const column = index % columns;
    const fromBottom = lastRow - Math.floor(index / columns);
    return delay + (fromBottom * 1.3 + column * 0.7 + ((column * 3 + fromBottom * 5) % 4) * 0.9) * step;
  });

  return [
    move(veil, [{ opacity: 1 }, { opacity: 1 }], { duration: Math.max(...delays) + duration }),
    ...tiles.map((tile, index) =>
      move(tile, [{ transform: "scale(1)" }, { transform: "scale(0)" }], {
        duration,
        delay: delays[index],
        easing: "cubic-bezier(0.5, 0, 0.8, 0.4)",
        fill: "both",
      }),
    ),
  ];
}
