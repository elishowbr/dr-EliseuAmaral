import { LogoSymbol } from "../Logo";
import { QuoteSection } from "./styles";

export function Quote() {
  return (
    <QuoteSection $tone="ice">
      <LogoSymbol size={112} />
      <figure>
        <blockquote>“Entre a Arte e a Ciência estagiam os bons dentistas.”</blockquote>
        <figcaption>
          Para mim, é impossível separar o ser humano de seu contexto biológico, psicológico e social.
        </figcaption>
      </figure>
    </QuoteSection>
  );
}
