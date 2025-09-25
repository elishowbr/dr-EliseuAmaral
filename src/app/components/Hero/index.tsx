import { Hero } from "./styles";
import { Lora } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  preload: true
})

export function HeroSection() {
  return (
    <Hero id="inicio">

        <h1 className={lora.className} tabIndex={0}>Chega de esperar para <b>transformar</b> seu sorriso.</h1>
        <h3>Agende sua consulta com cuidado individualizado com foco na confiança e no conforto do paciente.</h3>

        <div className="hero-buttons">
          <a href="#especialidades" className="hero-button">Conhecer Soluções</a>
          <a href="https://wa.me/85988989216?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação!" target="_blank" className="hero-button">Agendar Consulta</a>
        </div>

    </Hero>
  );
}
