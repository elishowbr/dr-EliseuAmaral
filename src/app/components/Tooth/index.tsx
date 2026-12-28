import { type AnimationEvent, useState } from "react";
import { defaultTheme } from "@/app/styles/theme/default";
import { Tiles, eachTile, tileBox } from "../Tiles";
import { ToothButton } from "./styles";
import { type WallLight } from "./useWallLight";
import { Wall } from "./Wall";

const { color, wall } = defaultTheme;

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

const TOOTH = eachTile(DRAWING).filter(({ key }) => key === "#");
const [MISSING] = eachTile(DRAWING).filter(({ key }) => key === "o");

/** As pastilhas do dente sobem de baixo para cima, com um atraso pequeno e irregular entre elas. */
function buildDelay(column: number, row: number) {
  const fromBottom = DRAWING.length - 1 - row;
  return fromBottom * 85 + column * 30 + ((column + fromBottom) % 4) * 35;
}

type ToothProps = Pick<WallLight, "lights" | "ripple">;

/** Dente da abertura, encaixado na parede. Clicar monta de novo e, quando a pastilha rosa encaixa, uma luz corre a parede. */
export function Tooth({ lights, ripple }: ToothProps) {
  const [round, setRound] = useState(0);

  const handleAnimationStart = ({ target }: AnimationEvent<HTMLElement>) => {
    if ((target as Element).matches(".missing")) ripple(MISSING.column, MISSING.row, FIT_TIME);
  };

  return (
    <ToothButton
      type="button"
      aria-label="Dente feito de pastilhas, com uma pastilha rosa. Montar de novo"
      onClick={() => setRound(round + 1)}
      onAnimationStart={handleAnimationStart}
    >
      <svg viewBox="0 0 100 90" aria-hidden="true">
        <Wall />
        <Tiles rows={DRAWING} colors={wall} />
        <g ref={lights} className="lights" />

        <g key={round}>
          {TOOTH.map(({ column, row }) => (
            <rect
              key={`${column}-${row}`}
              {...tileBox(column, row, 0.9)}
              className="tooth"
              fill={color.white}
              style={{ animationDelay: `${buildDelay(column, row)}ms` }}
            />
          ))}
          <rect {...tileBox(MISSING.column, MISSING.row, 0.9)} className="missing" fill={color.gum} />
        </g>
      </svg>
    </ToothButton>
  );
}
