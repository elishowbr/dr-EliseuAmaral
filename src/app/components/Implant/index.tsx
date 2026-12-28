import { useState } from "react";
import { useRestartWhenSeen } from "@/app/lib/motion";
import { Crown, Gleam, Jaw, Middle, Outline, SCENE, Screw, Tooth } from "./drawings";
import { ImplantSection } from "./styles";

const steps = [
  {
    title: "O espaço vazio",
    text: "Quando o dente se perde, vai junto a raiz que o prendia no osso.",
    label: "Fileira de dentes com um espaço vazio",
    scene: (
      <>
        <Jaw />
        <Middle><Outline part="tooth" /></Middle>
        <Middle className="lost"><Tooth /></Middle>
      </>
    ),
  },
  {
    title: "O implante",
    text: "Eu fixo o parafuso de titânio no osso, em cima ou embaixo da boca, e ele passa a ser a nova raiz.",
    label: "Implante de titânio no osso, no lugar da raiz",
    scene: (
      <>
        <Jaw />
        <Middle className="screw"><Screw id="implante" shines /></Middle>
      </>
    ),
  },
  {
    title: "A coroa",
    text: "Em cima do implante vai a coroa, feita para imitar o dente natural.",
    label: "Fileira completa, com a coroa sobre o implante",
    scene: (
      <>
        <Jaw />
        <Middle><Outline part="crown" /></Middle>
        <Middle><Screw id="coroa" /></Middle>
        <Middle className="crown"><Crown /></Middle>
        <Middle><Gleam /></Middle>
      </>
    ),
  },
];

export function Implant() {
  const [isPaused, setPaused] = useState(false);
  const section = useRestartWhenSeen<HTMLElement>();

  return (
    <ImplantSection ref={section} id="implante" $tone="ink" $paused={isPaused}>
      <h2>Como um implante devolve o dente</h2>
      <ol>
        {steps.map((step, index) => (
          <li key={step.title}>
            <svg viewBox={SCENE} role="img" aria-label={step.label}>
              {step.scene}
            </svg>
            <h3>{index + 1}. {step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => setPaused(!isPaused)}>
        {isPaused ? "Continuar animação" : "Pausar animação"}
      </button>
    </ImplantSection>
  );
}
