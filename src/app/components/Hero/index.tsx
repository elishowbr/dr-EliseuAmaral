import Image from "next/image";
import { Hero } from "./styles";
import { Mosaic } from "../Mosaic";
import { ButtonLink, Lead } from "../ui";
import { OPENING_HOURS, WHATSAPP_URL } from "@/app/lib/contact";

export function HeroSection() {
  return (
    <Hero id="inicio">
      <div className="heroText">
        <h1>Da primeira conversa ao último retorno, quem cuida de você sou eu.</h1>
        <Lead>
          Sou o Dr. Eliseu Amaral, dentista desde 1990. Atendo em Fortaleza, num consultório de família, com calma e atenção a cada pessoa.
        </Lead>
        <ButtonLink href={WHATSAPP_URL} target="_blank" rel="noopener" $variant="light">
          Agendar pelo WhatsApp
        </ButtonLink>
        <p className="heroHours">{OPENING_HOURS}</p>
      </div>

      <div className="heroPhoto">
        <Mosaic>
          <Image
            src="/images/imgProfile.jpeg"
            alt="Dr. Eliseu Amaral durante um atendimento no consultório"
            width={960}
            height={1280}
            sizes="(min-width: 1024px) 45vw, 100vw"
            loading="eager"
            fetchPriority="high"
          />
        </Mosaic>
      </div>
    </Hero>
  );
}
