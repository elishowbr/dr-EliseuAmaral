import { defaultTheme } from "@/app/styles/theme/default";
import { Wordmark } from "./styles";

const { logo } = defaultTheme;

/** Contorno do dente, em uma grade de 16 por 16 pontos */
const TOOTH =
  "M2 0h4v1h4v-1h4v1h1v1h1v6h-1v3h-1v3h-1v2h-2v-1h-1v-2h-1v-1h-2v1h-1v2h-1v1h-2v-2h-1v-3h-1v-3h-1v-6h1v-1h1z";
const SHADE = "M14 1h1v1h1v6h-1v3h-1v3h-1v2h-1v-5h1v-3h1z";

/** Dente do logo. Use "light" sobre cobalt ou ink, e "size" múltiplo de 16, para os pontos ficarem nítidos. */
export function LogoSymbol({ size, light = false }: { size: number; light?: boolean }) {
  const { tooth, shade } = light ? logo.onDark : logo.onLight;

  return (
    <svg viewBox="0 0 16 16" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true">
      <path d={TOOTH} fill={tooth} />
      <path d={SHADE} fill={shade} />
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
