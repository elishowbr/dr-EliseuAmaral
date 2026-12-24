import Image from "next/image";
import { Hero } from "./styles";
import { OPENING_HOURS, WHATSAPP_URL } from "@/app/lib/contact";

export function HeroSection() {
  return (
    <Hero id="inicio">
      <div className="heroText">
        <h1>Cuidar do seu sorriso começa com uma conversa.</h1>
        <p className="heroLead">
          Implantes, próteses e tratamento dentário em Fortaleza com o Dr. Eliseu Amaral, dentista desde 1990.
        </p>

        <div className="heroButtons">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="primary">
            Agendar pelo WhatsApp
          </a>
          <a href="#especialidades" className="secondary">
            Ver especialidades
          </a>
        </div>

        <p className="heroHours">{OPENING_HOURS}</p>
      </div>

      <div className="heroPhoto">
        <div className="photoFrame">
          <Image
            src="/images/imgProfile.jpeg"
            alt="Dr. Eliseu Amaral durante um atendimento no consultório"
            width={960}
            height={1280}
            sizes="(min-width: 1024px) 40vw, 100vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </Hero>
  );
}
