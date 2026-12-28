import { FirstVisitSection } from "./styles";

const steps = [
  {
    title: "Você manda uma mensagem",
    text: "Conte o que está sentindo ou o que quer resolver, e a gente combina um horário bom para você.",
  },
  {
    title: "Conversamos e avaliamos",
    text: "Eu ouço a sua história, olho a sua boca com calma e, se for preciso, peço exames.",
  },
  {
    title: "Você decide com tranquilidade",
    text: "Antes de começar, explico as opções, as etapas e os valores. Pode perguntar tudo.",
  },
];

export function FirstVisit() {
  return (
    <FirstVisitSection id="primeira-consulta" $tone="ice">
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
