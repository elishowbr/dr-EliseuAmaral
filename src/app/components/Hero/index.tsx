import Image from "next/image";
import { Hero } from "./styles";
import { Mosaic } from "../Mosaic";
import { ButtonLink, Lead } from "../ui";
import { OPENING_HOURS, WHATSAPP_URL } from "@/app/lib/contact";

export function HeroSection() {
  return (
    <Hero id="inicio">
      <div className="heroText">
        <h1>Cuidar do seu sorriso começa com uma conversa.</h1>
        <Lead>
          Implantes, próteses e tratamento dentário em Fortaleza com o Dr. Eliseu Amaral, dentista desde 1990.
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
