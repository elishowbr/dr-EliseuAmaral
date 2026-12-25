import { FearSection } from "./styles";
import { ButtonLink, Lead } from "../ui";
import { whatsappUrl } from "@/app/lib/contact";

export function Fear() {
  return (
    <FearSection $tone="cobalt">
      <h2>Tem medo de dentista? Pode contar para a gente.</h2>
      <div>
        <Lead>
          A primeira consulta pode ser só uma conversa. Você tira as dúvidas, conhece o consultório e decide com calma.
        </Lead>
        <ButtonLink
          href={whatsappUrl("Olá! Tenho um pouco de medo de dentista e gostaria de conversar antes de marcar.")}
          target="_blank"
          rel="noopener"
          $variant="light"
        >
          Mandar uma mensagem
        </ButtonLink>
      </div>
    </FearSection>
  );
}
