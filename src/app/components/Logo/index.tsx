import { defaultTheme } from "@/app/styles/theme/default";
import { Wordmark } from "./styles";

const { color, logo } = defaultTheme;

/* Cada dente ocupa uma grade de 16 por 16 pontos. Use "size" múltiplo de 16, para os pontos ficarem nítidos. */
const TOOTH =
  "M2 0h4v1h4v-1h4v1h1v1h1v6h-1v3h-1v3h-1v2h-2v-1h-1v-2h-1v-1h-2v1h-1v2h-1v1h-2v-2h-1v-3h-1v-3h-1v-6h1v-1h1z";
const SHADE = "M14 1h1v1h1v6h-1v3h-1v3h-1v2h-1v-5h1v-3h1z";
const EYES =
  "M3 4h1v1h-1zM2 5h1v1h-1zM4 5h1v1h-1zM10 4h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1z";
const CHEEKS = "M1 7h2v1h-2zM11 7h2v1h-2z";

type HappyToothProps = { light?: boolean; blush?: boolean };

function HappyTooth({ light = false, blush = false }: HappyToothProps) {
  const { tooth, shade, eyes } = light ? logo.onDark : logo.onLight;

  return (
    <>
      <path d={TOOTH} fill={tooth} />
      <path d={SHADE} fill={shade} />
      <path d={EYES} fill={eyes} />
      {blush && <path d={CHEEKS} fill={color.gum} />}
    </>
  );
}

/** Dente do logo. Use "light" sobre cobalt ou ink. */
export function LogoSymbol({ size, light }: { size: number; light?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true">
      <HappyTooth light={light} />
    </svg>
  );
}

/** Os dois do consultório: a Jade, de bochechas, e o Dr. Eliseu. */
export function Couple({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 34 16" width={(size * 34) / 16} height={size} shapeRendering="crispEdges" aria-hidden="true">
      <HappyTooth blush />
      <g transform="translate(18 0)">
        <HappyTooth />
      </g>
    </svg>
  );
}

/** Logo completo, para fundo escuro. */
export function Logo({ size }: { size: number }) {
  return (
    <Wordmark style={{ fontSize: size / 2 }}>
      <LogoSymbol size={size} light />
      <span>
        Eliseu
        <br />
        Amaral
      </span>
    </Wordmark>
  );
}
