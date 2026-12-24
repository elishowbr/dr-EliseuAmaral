import { FirstVisitSection } from "./styles";

const steps = [
  {
    title: "Você manda uma mensagem",
    text: "Conte o que está sentindo ou o que gostaria de resolver. Combinamos um horário que funcione para você.",
  },
  {
    title: "Conversamos e avaliamos",
    text: "O Dr. Eliseu ouve a sua história, examina com calma e pede exames, se forem necessários.",
  },
  {
    title: "Você decide com tranquilidade",
    text: "Você recebe a explicação das opções de tratamento, das etapas e dos valores antes de começar.",
  },
];

export function FirstVisit() {
  return (
    <FirstVisitSection id="primeira-consulta">
      <h2>Como funciona a primeira consulta</h2>
      <ol>
        {steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </FirstVisitSection>
  );
}
