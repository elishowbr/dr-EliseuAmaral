import { useState } from "react";
import { defaultTheme } from "@/app/styles/theme/default";
import { eachTile, tileBox } from "../Tiles";
import { ToothButton } from "./styles";

const { color, wall } = defaultTheme;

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

/** Dente da abertura. Clicar monta de novo. */
export function Tooth() {
  const [round, setRound] = useState(0);

  return (
    <ToothButton
      type="button"
      aria-label="Dente feito de pastilhas, com uma pastilha rosa. Montar de novo"
      onClick={() => setRound(round + 1)}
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
