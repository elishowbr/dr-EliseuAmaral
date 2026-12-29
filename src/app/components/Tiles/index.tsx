type TilesProps = {
  /** Desenho em linhas de texto: cada caractere é uma pastilha. Fica vazio o que não tem cor em "colors". */
  rows: readonly string[];
  colors: Record<string, string> | readonly string[];
  /** Junta entre as pastilhas. Cada pastilha ocupa 10 unidades. */
  gap?: number;
};

export const TILE = 10;

export function eachTile(rows: readonly string[]) {
  return rows.flatMap((line, row) =>
    Array.from(line, (key, column) => ({ key, column, row })).filter(({ key }) => key !== "."),
  );
}

export function tileBox(column: number, row: number, gap: number) {
  return {
    x: column * TILE + gap / 2,
    y: row * TILE + gap / 2,
    width: TILE - gap,
    height: TILE - gap,
    rx: 0.6,
  };
}

/** Pastilhas de um desenho, para usar dentro de um <svg>. */
export function Tiles({ rows, colors, gap = 0.9 }: TilesProps) {
  const fills = new Map(Object.entries(colors));

  return eachTile(rows).filter(({ key }) => fills.has(key)).map(({ key, column, row }) => (
    <rect key={`${column}-${row}`} {...tileBox(column, row, gap)} fill={fills.get(key)} />
  ));
}
