import { defaultTheme } from "@/app/styles/theme/default";
import { MosaicFrame } from "./styles";

const { color } = defaultTheme;

const TILE = 40;
const GROUT = 3;
const ROUND = 7;
const COLUMNS = 14;
const ROWS = 13;

// A ordem espalha as cores: pastilhas vizinhas nunca repetem o amarelo.
const smileColors = [color.cobalt, color.sky, color.honey, color.cobalt, color.cobaltLight];

const cells = Array.from({ length: COLUMNS * ROWS }, (_, index) => ({
  column: index % COLUMNS,
  row: Math.floor(index / COLUMNS),
}));

/** Foto recortada na curva do sorriso do logo, desenhada em pastilhas. */
export function Mosaic({ children }: { children: React.ReactNode }) {
  return (
    <MosaicFrame>
      <div className="photo">{children}</div>

      <svg className="tiles" viewBox={`0 0 ${COLUMNS * TILE} ${ROWS * TILE}`} aria-hidden="true">
        {cells.map(({ column, row }) => {
          const fromCenter = (column + 0.5 - COLUMNS / 2) / (COLUMNS / 2);
          const smile = 10 - 4 * fromCenter * fromCenter;
          const distance = row + 0.5 - smile;

          if (distance < 0) return null;

          return (
            <g key={`${column}-${row}`}>
              <rect x={column * TILE - GROUT} y={row * TILE - GROUT} width={TILE + GROUT} height={TILE + GROUT} fill={color.paper} />
              {distance < 2 && (
                <rect
                  x={column * TILE}
                  y={row * TILE}
                  width={TILE - GROUT}
                  height={TILE - GROUT}
                  rx={ROUND}
                  fill={smileColors[(column + row * 2) % smileColors.length]}
                  className="smile"
                  style={{ animationDelay: `${column * 45}ms` }}
                />
              )}
            </g>
          );
        })}
      </svg>
    </MosaicFrame>
  );
}
