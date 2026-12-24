import { Hero } from "./styles";
import { WHATSAPP_URL } from "@/app/lib/contact";

export function HeroSection() {
  return (
    <Hero id="inicio">

        <h1  tabIndex={0}>Chega de esperar para <b>transformar</b> seu sorriso.</h1>
        <h3>Agende sua consulta com cuidado individualizado com foco na confiança e no conforto do paciente.</h3>

        <div className="hero-buttons">
          <a href="#especialidades" className="hero-button">
            Conhecer Soluções
          </a>

          <a href={WHATSAPP_URL} target="_blank" className="hero-button">
            Agendar Consulta
          </a>
        </div>

    </Hero>
  );
}
