import { whatsappUrl } from "@/app/lib/contact";
import { Lead } from "../ui";
import { CanalIcon, GumIcon, ICON, ImplantIcon, ProsthesisIcon, RehabilitationIcon, SurgeryIcon } from "./icons";
import { SymptomsSection } from "./styles";

const symptoms = [
  {
    title: "Perdi um dente",
    treatment: "Implantodontia",
    Icon: ImplantIcon,
    text: "Um pequeno parafuso de titânio é fixado no osso e faz o papel da raiz. Sobre ele vai uma coroa que imita o dente natural.",
    message: "Olá! Perdi um dente e gostaria de agendar uma avaliação.",
  },
  {
    title: "Mastigar ou falar ficou difícil",
    treatment: "Reabilitação oral",
    Icon: RehabilitationIcon,
    text: "Um conjunto de procedimentos para perdas de vários dentes, desgastes severos e problemas na mordida.",
    message: "Olá! Mastigar ou falar ficou difícil e gostaria de agendar uma avaliação.",
  },
  {
    title: "Preciso de uma prótese",
    treatment: "Próteses",
    Icon: ProsthesisIcon,
    text: "Substituem os dentes perdidos e devolvem estética e função ao sorriso. Há um tipo indicado para cada caso.",
    message: "Olá! Preciso de uma prótese e gostaria de agendar uma avaliação.",
  },
  {
    title: "Meu dente dói por dentro",
    treatment: "Endodontia",
    Icon: CanalIcon,
    text: "O tratamento de canal cuida do nervo do dente, inflamado ou infeccionado por cárie profunda, trauma ou fratura.",
    message: "Olá! Meu dente dói por dentro e gostaria de agendar uma avaliação.",
  },
  {
    title: "Minha gengiva sangra",
    treatment: "Periodontia",
    Icon: GumIcon,
    text: "Trata a gengiva e o osso que sustenta os dentes. Sem cuidado, gengivite e periodontite podem levar à perda do dente.",
    message: "Olá! Minha gengiva sangra e gostaria de agendar uma avaliação.",
  },
  {
    title: "Preciso de uma cirurgia",
    treatment: "Cirurgias",
    Icon: SurgeryIcon,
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
                <svg viewBox={ICON} aria-hidden="true">
                  <item.Icon />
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
