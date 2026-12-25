import { SpecialtiesSection } from "./styles";
import { TextLink } from "../ui";
import { whatsappUrl } from "@/app/lib/contact";

const specialties = [
  {
    name: "Implante",
    technical: "Implantodontia",
    text: "Para quem perdeu um ou mais dentes. Um parafuso de titânio é fixado no osso e recebe uma coroa que imita o dente natural.",
  },
  {
    name: "Prótese",
    text: "Também substitui dentes perdidos. Existem diferentes tipos, cada um indicado para um caso.",
  },
  {
    name: "Tratamento de canal",
    technical: "Endodontia",
    text: "Indicado quando a parte de dentro do dente está inflamada ou infeccionada.",
  },
  {
    name: "Cuidado com a gengiva",
    technical: "Periodontia",
    text: "Trata as doenças da gengiva e do osso que sustenta os dentes, como gengivite e periodontite.",
  },
  {
    name: "Cirurgia",
    text: "Procedimentos corretivos, reparadores ou preventivos para a saúde da boca.",
  },
  {
    name: "Reabilitação oral",
    text: "Para quando há várias perdas, desgastes ou problemas na mordida e é preciso cuidar da boca como um todo.",
  },
];

export function Specialties() {
  return (
    <SpecialtiesSection id="especialidades" $tone="mist">
      <h2>No que posso ajudar</h2>
      <ul>
        {specialties.map((item) => (
          <li key={item.name}>
            <h3>{item.name}</h3>
            {item.technical && <p className="technical">{item.technical}</p>}
            <p>{item.text}</p>
            <TextLink
              href={whatsappUrl(`Olá! Gostaria de saber mais sobre ${item.name.toLowerCase()}.`)}
              target="_blank"
              rel="noopener"
              aria-label={`Perguntar sobre ${item.name.toLowerCase()} pelo WhatsApp`}
            >
              Perguntar
            </TextLink>
          </li>
        ))}
      </ul>
    </SpecialtiesSection>
  );
}
