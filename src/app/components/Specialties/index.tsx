import { SpecialtiesSection } from "./styles";
import { TextLink } from "../ui";
import { whatsappUrl } from "@/app/lib/contact";

const specialties = [
  {
    name: "Implantodontia",
    text: "Repõe um ou mais dentes perdidos com parafusos de titânio fixados no osso e uma coroa que imita o dente natural.",
  },
  {
    name: "Reabilitação oral",
    text: "Restaura a função, a saúde e a estética do sorriso quando há perdas, desgastes ou problemas na mordida.",
  },
  {
    name: "Próteses",
    text: "Substituem dentes perdidos. Existem diferentes tipos, cada um indicado para um caso.",
  },
  {
    name: "Cirurgias",
    text: "Procedimentos corretivos, reparadores ou preventivos para a saúde da boca.",
  },
  {
    name: "Endodontia",
    text: "É o tratamento de canal, indicado quando a polpa do dente está inflamada ou infeccionada.",
  },
  {
    name: "Periodontia",
    text: "Trata as doenças da gengiva e do osso que sustenta os dentes, como gengivite e periodontite.",
  },
];

export function Specialties() {
  return (
    <SpecialtiesSection id="especialidades" $tone="mist">
      <h2>O que tratamos no consultório</h2>
      <ul>
        {specialties.map((item) => (
          <li key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
            <TextLink
              href={whatsappUrl(`Olá! Gostaria de saber mais sobre ${item.name}.`)}
              target="_blank"
              rel="noopener"
              aria-label={`Perguntar sobre ${item.name} pelo WhatsApp`}
            >
              Perguntar
            </TextLink>
          </li>
        ))}
      </ul>
    </SpecialtiesSection>
  );
}
