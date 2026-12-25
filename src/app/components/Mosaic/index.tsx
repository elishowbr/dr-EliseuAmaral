import { defaultTheme } from "@/app/styles/theme/default";
import { MosaicFrame } from "./styles";

const { color } = defaultTheme;

const TILE = 40;
const GROUT = 2;
const COLUMNS = 14;
const ROWS = 13;
const PATTERN = 14;

const blues = [color.cobalt, color.cobalt, color.cobalt, color.cobaltLight, color.cobaltDark];
const lights = [color.white, color.white, color.ice, color.sky];

// Sorteio fixo: o desenho precisa sair igual no servidor e no navegador.
function pick(options: readonly string[], column: number, row: number) {
  const seed = (column * 73 + row * 151 + column * row * 37) % 101;
  return options[seed % options.length];
}

function Tile({ column, row, fill, delay }: { column: number; row: number; fill: string; delay?: number }) {
  return (
    <rect
      x={column * TILE}
      y={row * TILE}
      width={TILE - GROUT}
      height={TILE - GROUT}
      fill={fill}
      className={delay === undefined ? undefined : "smile"}
      style={delay === undefined ? undefined : { animationDelay: `${delay}ms` }}
    />
  );
}

const cells = Array.from({ length: COLUMNS * ROWS }, (_, index) => ({
  column: index % COLUMNS,
  row: Math.floor(index / COLUMNS),
}));

/** Foto recortada por pastilhas na curva do sorriso do logo. O fundo continua o mesmo desenho pela faixa. */
export function Mosaic({ children }: { children: React.ReactNode }) {
  return (
    <MosaicFrame>
      <svg className="background" viewBox={`0 0 ${COLUMNS * 7 * TILE} ${ROWS * 4 * TILE}`} aria-hidden="true">
        <defs>
          <pattern id="pastilhas" width={PATTERN * TILE} height={PATTERN * TILE} patternUnits="userSpaceOnUse">
            {Array.from({ length: PATTERN * PATTERN }, (_, index) => {
              const column = index % PATTERN;
              const row = Math.floor(index / PATTERN);
              return <Tile key={index} column={column} row={row} fill={pick(blues, column, row)} />;
            })}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={color.cobaltDark} />
        <rect width="100%" height="100%" fill="url(#pastilhas)" />
      </svg>

      <div className="photo">{children}</div>

      <svg className="tiles" viewBox={`0 0 ${COLUMNS * TILE} ${ROWS * TILE}`} aria-hidden="true">
        {cells.map(({ column, row }) => {
          const fromCenter = (column + 0.5 - COLUMNS / 2) / (COLUMNS / 2);
          const smile = 10 - 4 * fromCenter * fromCenter;
          const distance = row + 0.5 - smile;

          if (distance < 0) return null;

          const isSmile = distance < 2;
          return (
            <g key={`${column}-${row}`}>
              <rect x={column * TILE - GROUT} y={row * TILE - GROUT} width={TILE + GROUT} height={TILE + GROUT} fill={color.cobaltDark} />
              <Tile
                column={column}
                row={row}
                fill={pick(isSmile ? lights : blues, column, row)}
                delay={isSmile ? column * 45 : undefined}
              />
            </g>
          );
        })}
      </svg>
    </MosaicFrame>
  );
}
