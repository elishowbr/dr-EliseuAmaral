import { columnOf, move, useReveal } from "@/app/lib/motion";
import { defaultTheme } from "@/app/styles/theme/default";
import { FirstVisitSection } from "./styles";

const { ease } = defaultTheme;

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

/** O passo sobe e o número encaixa como uma pastilha. */
function revealStep(step: HTMLElement) {
  const delay = columnOf(step) * 90;

  return [
    move(step, [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }], { duration: 650, delay }),
    move(step, [{ transform: "scale(0) rotate(-18deg)" }, { transform: "none" }], {
      pseudoElement: "::before",
      duration: 520,
      delay: delay + 180,
      easing: ease.spring,
    }),
  ];
}

export function FirstVisit() {
  const list = useReveal<HTMLOListElement>("li", revealStep);

  return (
    <FirstVisitSection id="primeira-consulta" $tone="ice">
      <h2>Como vai ser a sua primeira consulta</h2>
      <ol ref={list}>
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
