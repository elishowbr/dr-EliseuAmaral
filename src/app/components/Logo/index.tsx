import { defaultTheme } from "@/app/styles/theme/default";
import { Tiles } from "../Tiles";
import { Wordmark } from "./styles";

const { color } = defaultTheme;

const SYMBOL = ["###", "#o#", "#.#"];

/** Dente de pastilhas do logo. Use "light" sobre cobalt ou ink. */
export function LogoSymbol({ size, light = false }: { size: number; light?: boolean }) {
  return (
    <svg viewBox="0 0 30 30" width={size} height={size} aria-hidden="true">
      <Tiles rows={SYMBOL} colors={{ "#": light ? color.white : color.cobalt, o: color.gum }} gap={1.2} />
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
