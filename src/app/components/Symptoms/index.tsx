import { defaultTheme } from "@/app/styles/theme/default";
import { whatsappUrl } from "@/app/lib/contact";
import { Tiles } from "../Tiles";
import { Lead } from "../ui";
import { icons } from "./icons";
import { SymptomsSection } from "./styles";

const { color } = defaultTheme;

const symptoms = [
  {
    title: "Perdi um dente",
    treatment: "Implantodontia",
    icon: icons.implant,
    text: "Um pequeno parafuso de titânio é fixado no osso e faz o papel da raiz. Sobre ele vai uma coroa que imita o dente natural.",
    message: "Olá! Perdi um dente e gostaria de agendar uma avaliação.",
  },
  {
    title: "Mastigar ou falar ficou difícil",
    treatment: "Reabilitação oral",
    icon: icons.rehabilitation,
    text: "Um conjunto de procedimentos para perdas de vários dentes, desgastes severos e problemas na mordida.",
    message: "Olá! Mastigar ou falar ficou difícil e gostaria de agendar uma avaliação.",
  },
  {
    title: "Preciso de uma prótese",
    treatment: "Próteses",
    icon: icons.prosthesis,
    text: "Substituem os dentes perdidos e devolvem estética e função ao sorriso. Há um tipo indicado para cada caso.",
    message: "Olá! Preciso de uma prótese e gostaria de agendar uma avaliação.",
  },
  {
    title: "Meu dente dói por dentro",
    treatment: "Endodontia",
    icon: icons.canal,
    text: "O tratamento de canal cuida do nervo do dente, inflamado ou infeccionado por cárie profunda, trauma ou fratura.",
    message: "Olá! Meu dente dói por dentro e gostaria de agendar uma avaliação.",
  },
  {
    title: "Minha gengiva sangra",
    treatment: "Periodontia",
    icon: icons.gum,
    text: "Trata a gengiva e o osso que sustenta os dentes. Sem cuidado, gengivite e periodontite podem levar à perda do dente.",
    message: "Olá! Minha gengiva sangra e gostaria de agendar uma avaliação.",
  },
  {
    title: "Preciso de uma cirurgia",
    treatment: "Cirurgias",
    icon: icons.surgery,
    text: "Procedimentos corretivos, reparadores ou preventivos, para os casos que pedem uma intervenção maior.",
    message: "Olá! Preciso de uma cirurgia e gostaria de agendar uma avaliação.",
  },
];

export function Symptoms() {
  return (
    <SymptomsSection id="especialidades">
      <h2>O que você está sentindo?</h2>
      <Lead>Escolha a frase mais parecida com o seu caso.</Lead>

      <ul>
        {symptoms.map((item) => (
          <li key={item.title}>
            <a href={whatsappUrl(item.message)} target="_blank" rel="noopener">
              <span className="icon">
                <svg viewBox="0 0 90 90" aria-hidden="true">
                  <Tiles rows={item.icon} colors={{ "#": color.white, o: color.gum }} gap={1.4} />
                </svg>
              </span>
              <h3>{item.title}</h3>
              <p>
                <strong>{item.treatment}.</strong> {item.text}
              </p>
              <span className="action">Falar no WhatsApp</span>
            </a>
          </li>
        ))}
      </ul>
    </SymptomsSection>
  );
}
