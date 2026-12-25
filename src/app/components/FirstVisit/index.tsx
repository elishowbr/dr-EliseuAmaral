import { FirstVisitSection } from "./styles";

const steps = [
  {
    title: "Você manda uma mensagem",
    text: "Conte o que está sentindo ou o que gostaria de resolver. Combinamos um horário que funcione para você.",
  },
  {
    title: "Conversamos e avaliamos",
    text: "Eu ouço a sua história, examino com calma e peço exames, se forem necessários.",
  },
  {
    title: "Você decide com tranquilidade",
    text: "Explico as opções, as etapas e os valores antes de começar. Pode perguntar tudo.",
  },
];

export function FirstVisit() {
  return (
    <FirstVisitSection id="primeira-consulta" $tone="paper">
      <h2>Como vai ser a sua primeira consulta</h2>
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
