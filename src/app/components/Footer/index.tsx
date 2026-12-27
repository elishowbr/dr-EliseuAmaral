import { Footer } from "./styles";
import { Logo } from "../Logo";

export function Rodape() {
  return (
    <Footer>
      <Logo size={64} />
      <p>
        Dr. Eliseu Amaral, cirurgião-dentista
        <br />
        CRO-CE 2354
      </p>
      <a href="https://g.co/kgs/YPYjymC" target="_blank" rel="noopener">Avalie no Google</a>
    </Footer>
  );
}
