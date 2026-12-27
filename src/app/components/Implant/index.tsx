import { useState } from "react";
import { defaultTheme } from "@/app/styles/theme/default";
import { eachTile, TILE, tileBox, Tiles } from "../Tiles";
import { ImplantSection } from "./styles";

const { color, silver } = defaultTheme;

const GAP = 0.9;

// "#" é dente e "o" é gengiva. Os espaços vazios são preenchidos pelas peças que se movem.
const EMPTY = [
  "###.....###",
  "###.....###",
  "###.....###",
  "#o#o.o.o#o#",
  "#o#o.o.o#o#",
  "#o#o.o.o#o#",
  "#o#o.o.o#o#",
  "ooooooooooo",
];
const HEALED = [
  "###.....###",
  "###.....###",
  "###.....###",
  "#o#ooooo#o#",
  "#o#ooooo#o#",
  "#o#ooooo#o#",
  "#o#ooooo#o#",
  "ooooooooooo",
];
const TOOTH = ["....###", "....###", "....###", "....#.#", "....#.#", "....#.#", "....#.#"];
const CROWN = TOOTH.slice(0, 3);
const SCREW = [".......", ".......", ".......", "....###", ".....#.", "....###", ".....#."];

const sceneColors = { "#": color.white, o: color.gum };

/** Lugar do dente que falta, em pastilhas tracejadas. */
function Outline({ rows }: { rows: readonly string[] }) {
  return eachTile(rows).map(({ column, row }) => (
    <rect
      key={`${column}-${row}`}
      {...tileBox(column, row, 2.2)}
      fill={color.ink}
      stroke={color.outline}
      strokeWidth={0.7}
      strokeDasharray="1.6 1.3"
    />
  ));
}

/** Parafuso de titânio: cada pastilha tem uma faixa de luz, um canto escuro e um brilho que passa em diagonal. */
function Screw({ shineDelay }: { shineDelay: number }) {
  return eachTile(SCREW).map(({ column, row }) => {
    const box = tileBox(column, row, GAP);
    const { x, y } = box;
    const right = x + TILE - GAP;
    const bottom = y + TILE - GAP;

    return (
      <g key={`${column}-${row}`}>
        <rect {...box} fill={silver.base} />
        <path d={`M${right} ${y + 4.4}V${bottom - 0.6}Q${right} ${bottom} ${right - 0.6} ${bottom}H${x + 4.4}Z`} fill={silver.shade} />
        <path d={`M${x + 3} ${y}H${x + 6}L${x} ${y + 6}V${y + 3}Z`} fill={silver.light} />
        <rect
          {...box}
          className="shine"
          fill={color.white}
          style={{ animationDelay: `${Math.round((shineDelay + (column + row - 7) * 0.09) * 100) / 100}s` }}
        />
      </g>
    );
  });
}

const steps = [
  {
    title: "O espaço vazio",
    text: "Um dente se perdeu, e com ele a raiz que o sustentava no osso.",
    label: "Fileira de dentes com um espaço vazio",
    scene: (
      <>
        <Tiles rows={EMPTY} colors={sceneColors} gap={GAP} />
        <Outline rows={TOOTH} />
        <g className="lost">
          <Tiles rows={TOOTH} colors={sceneColors} gap={GAP} />
        </g>
      </>
    ),
  },
  {
    title: "O implante",
    text: "O parafuso de titânio é fixado no osso da mandíbula ou da maxila e passa a ser a nova raiz.",
    label: "Implante de titânio no osso, no lugar da raiz",
    scene: (
      <>
        <Tiles rows={HEALED} colors={sceneColors} gap={GAP} />
        <g className="screw">
          <Screw shineDelay={0} />
        </g>
      </>
    ),
  },
  {
    title: "A coroa",
    text: "Sobre o implante é colocada uma coroa protética, que imita o dente natural.",
    label: "Fileira completa, com a coroa sobre o implante",
    scene: (
      <>
        <Tiles rows={HEALED} colors={sceneColors} gap={GAP} />
        <Outline rows={CROWN} />
        <Screw shineDelay={1.44} />
        <g className="crown">
          <Tiles rows={CROWN} colors={sceneColors} gap={GAP} />
        </g>
      </>
    ),
  },
];

export function Implant() {
  const [isPaused, setPaused] = useState(false);

  return (
    <ImplantSection id="implante" $tone="ink" $paused={isPaused}>
      <h2>Como um implante devolve o dente</h2>
      <ol>
        {steps.map((step, index) => (
          <li key={step.title}>
            <svg viewBox="0 0 110 80" role="img" aria-label={step.label}>
              {step.scene}
            </svg>
            <h3>{index + 1}. {step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => setPaused(!isPaused)}>
        {isPaused ? "Continuar animação" : "Pausar animação"}
      </button>
    </ImplantSection>
  );
}
