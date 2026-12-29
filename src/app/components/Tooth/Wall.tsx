import { defaultTheme } from "@/app/styles/theme/default";
import { TILE, Tiles } from "../Tiles";

const { wall, wallCalm } = defaultTheme;

// Pedaços da parede que se repetem. Números são os azuis de theme.wall e de theme.wallCalm.
const STRONG = [
  "1351230234000",
  "4205423001010",
  "0123131310545",
  "3000040505300",
  "5152034000530",
  "0004010150203",
  "0252050032051",
  "0400013020142",
  "3502520145254",
];

const CALM = [
  "23432402424",
  "01023010340",
  "42301420431",
  "31204243010",
  "00130301421",
  "24040430304",
  "01020343102",
];

/*
 * As medidas são em pastilhas, a partir do canto do dente, que ocupa 10 x 10.
 * O texto fica nas colunas à esquerda no computador e nas linhas de cima no celular.
 */
const TEXT = { firstColumn: -12, lastColumn: -2, lastRow: -2 };

export const isBehindText = (column: number, row: number) =>
  row <= TEXT.lastRow || (column >= TEXT.firstColumn && column <= TEXT.lastColumn);

/** Área de sobra para qualquer tela. A faixa da abertura corta o excesso. */
const FAR = 1000;
const ALL = `M${-FAR} ${-FAR}H${FAR}V${FAR}H${-FAR}Z`;
const top = (TEXT.lastRow + 1) * TILE;
const AROUND_TEXT = [
  `M${-FAR} ${top}H${TEXT.firstColumn * TILE}V${FAR}H${-FAR}Z`,
  `M${(TEXT.lastColumn + 1) * TILE} ${top}H${FAR}V${FAR}H${(TEXT.lastColumn + 1) * TILE}Z`,
].join("");

const PATTERNS = [
  { id: "wall-calm", rows: CALM, colors: wallCalm, area: ALL },
  { id: "wall-strong", rows: STRONG, colors: wall, area: AROUND_TEXT },
];

type WallProps = {
  /** Casa que fica vazia, à espera da pastilha rosa. */
  gap: { column: number; row: number };
};

/** Parede que passa por trás do dente e cobre a abertura inteira. */
export function Wall({ gap }: WallProps) {
  const hole = `M${gap.column * TILE} ${gap.row * TILE}v${TILE}h${TILE}v${-TILE}Z`;

  return PATTERNS.map(({ id, rows, colors, area }) => (
    <g key={id} className="around">
      <pattern id={id} patternUnits="userSpaceOnUse" width={rows[0].length * TILE} height={rows.length * TILE}>
        <Tiles rows={rows} colors={colors} />
      </pattern>
      <path d={area + hole} fill={`url(#${id})`} fillRule="evenodd" />
    </g>
  ));
}
