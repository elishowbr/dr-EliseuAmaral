import { useScrollProgress } from "@/app/lib/motion";
import { LogoSymbol } from "../Logo";
import { QuoteSection } from "./styles";

/** A frase se preenche de cor conforme a pessoa rola a página. */
export function Quote() {
  const words = useScrollProgress<HTMLSpanElement>({ backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%" });

  return (
    <QuoteSection $tone="ice">
      <LogoSymbol size={112} />
      <figure>
        <blockquote>
          <span ref={words}>“Entre a Arte e a Ciência estagiam os bons dentistas.”</span>
        </blockquote>
        <figcaption>
          Para mim, é impossível separar o ser humano de seu contexto biológico, psicológico e social.
        </figcaption>
      </figure>
    </QuoteSection>
  );
}
