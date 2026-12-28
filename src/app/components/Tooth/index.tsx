import { useEffect, useRef, useState } from "react";
import { defaultTheme } from "@/app/styles/theme/default";
import { Tiles, eachTile, tileBox } from "../Tiles";
import { ToothButton } from "./styles";
import { type WallLight, travelTime } from "./useWallLight";
import { Wall } from "./Wall";

const { color, wall } = defaultTheme;

/** A pastilha rosa espera um pouco e cai. "FIT" é quando ela encosta no lugar. Em milissegundos, desde o começo. */
const FALL = 350;
const FIT = FALL + 520;

// Números são os azuis de theme.wall, "#" é o dente e "o" é a pastilha rosa.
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
const [PINK] = eachTile(DRAWING).filter(({ key }) => key === "o");

type ToothProps = Pick<WallLight, "lights" | "ripple">;

/** Dente da abertura. A pastilha rosa cai na parede, e a luz que sai dela forma o dente por onde passa. Clicar repete. */
export function Tooth({ lights, ripple }: ToothProps) {
  const [round, setRound] = useState(0);

  const pink = useRef<SVGRectElement>(null);

  // A queda é em CSS e pode começar antes do JavaScript. A luz desconta o tempo que já passou.
  useEffect(() => {
    const [fall] = pink.current?.getAnimations() ?? [];
    if (fall) ripple(PINK.column, PINK.row, FIT - Number(fall.currentTime));
  }, [round, ripple]);

  return (
    <ToothButton
      type="button"
      aria-label="Dente feito de pastilhas, com uma pastilha rosa. Montar de novo"
      onClick={() => setRound(round + 1)}
    >
      <svg viewBox="0 0 100 90" aria-hidden="true">
        <Wall gap={PINK} />
        <Tiles rows={DRAWING} colors={wall} />
        <g ref={lights} className="lights" />

        <g key={round}>
          {TOOTH.map(({ column, row }) => (
            <rect
              key={`${column}-${row}`}
              {...tileBox(column, row, 0.9)}
              className="tooth"
              fill={color.white}
              style={{ animationDelay: `${FIT + travelTime(column - PINK.column, row - PINK.row)}ms` }}
            />
          ))}
          <rect
            ref={pink}
            {...tileBox(PINK.column, PINK.row, 0.9)}
            className="pink"
            fill={color.gum}
            style={{ animationDelay: `${FALL}ms` }}
          />
        </g>
      </svg>
    </ToothButton>
  );
}
