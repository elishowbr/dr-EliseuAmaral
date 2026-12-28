import { Hero } from "./styles";
import { Tooth } from "../Tooth";
import { useWallLight } from "../Tooth/useWallLight";
import { ButtonLink, Lead } from "../ui";
import { WHATSAPP_URL } from "@/app/lib/contact";

export function HeroSection() {
  const { lights, follow, ripple } = useWallLight();

  return (
    <Hero id="inicio" $tone="cobalt" onPointerMove={follow}>
      <div className="heroText">
        <h1>
          <span className="line"><span>Cada dente</span></span>{" "}
          <span className="line"><span>no seu lugar.</span></span>
        </h1>
        <Lead>
          Perdeu um dente, ou mais de um? Sou o Dr. Eliseu Amaral, especialista em Implantodontia, e atendo no Álvaro Weyne, em Fortaleza.
        </Lead>
        <div className="heroActions">
          <ButtonLink href={WHATSAPP_URL} target="_blank" rel="noopener" $variant="light">
            Agendar pelo WhatsApp
          </ButtonLink>
          <a className="phone" href="tel:+5585988989216">(85) 98898-9216</a>
        </div>
      </div>

      <Tooth lights={lights} ripple={ripple} />
    </Hero>
  );
}
