import { useEffect, useRef, useState } from "react";
import { defaultTheme } from "@/app/styles/theme/default";
import { Tiles, eachTile, tileBox } from "../Tiles";
import { ToothButton } from "./styles";
import { type WallLight, travelTime } from "./useWallLight";
import { Wall } from "./Wall";

const { color, logo } = defaultTheme;
const { tooth, shade, eyes } = logo.onDark;

/** Em milissegundos, desde o começo. A pastilha rosa espera um pouco e cai, e "FIT" é quando ela encosta no lugar. */
const FALL = 350;
const FIT = FALL + 520;
/** Com o dente pronto, ele cobre a pastilha rosa e abre os olhos. */
const COVER = 1900;
const OPEN = 2150;

/** Lugar da pastilha rosa na parede. É onde fica um dos olhos. */
const PINK = { column: 6, row: 3 };

// O mesmo dente do logo. Cada ponto é meia pastilha: "#" é o dente, "s" é a sombra e "e" são os olhos.
const DRAWING = [
  "..####....####..",
  ".#############s.",
  "##############ss",
  "##############ss",
  "###e######e###ss",
  "##e#e####e#e##ss",
  "##############ss",
  "##############ss",
  ".############ss.",
  ".############ss.",
  ".############ss.",
  "..##########ss..",
  "..#####..###ss..",
  "..####....##ss..",
  "...###....##s...",
  "...##......#s...",
];

const POINTS = eachTile(DRAWING).map(({ key, column, row }) => {
  // Do ponto até a pastilha rosa, em pastilhas. O dente começa uma pastilha para dentro do desenho.
  const columns = 1 + (column + 0.5) / 2 - (PINK.column + 0.5);
  const rows = 1 + (row + 0.5) / 2 - (PINK.row + 0.5);
  const isOverPink = Math.abs(columns) < 0.5 && Math.abs(rows) < 0.5;

  return { key, column, row, delay: isOverPink ? COVER : FIT + travelTime(columns, rows) };
});

type ToothProps = Pick<WallLight, "lights" | "ripple">;

/**
 * Dente da abertura. A pastilha rosa cai na parede, e a luz que sai dela forma o dente por onde passa.
 * No fim, a rosa vira um dos olhos. Clicar repete.
 */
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
      aria-label="Dente feito de pastilhas, de olhos contentes. Montar de novo"
      onClick={() => setRound(round + 1)}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <Wall gap={PINK} />
        <g ref={lights} className="lights" />

        <g key={round}>
          <rect
            ref={pink}
            {...tileBox(PINK.column, PINK.row, 0.9)}
            className="pink"
            fill={color.gum}
            style={{ animationDelay: `${FALL}ms` }}
          />
          <g transform="translate(10 10) scale(0.5)">
            {POINTS.map(({ key, column, row, delay }) => (
              <rect
                key={`${column}-${row}`}
                {...tileBox(column, row, 1)}
                className="tooth"
                fill={key === "s" ? shade : tooth}
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
            <g className="eyes" style={{ animationDelay: `${OPEN}ms` }}>
              <Tiles rows={DRAWING} colors={{ e: eyes }} gap={1} />
            </g>
          </g>
        </g>
      </svg>
    </ToothButton>
  );
}
