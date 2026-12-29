import { keyframes, styled } from "styled-components";

const grow = keyframes`
  from { transform: scale(0); }
`;

/* Cai, afunda um pouco, espera o dente se formar em volta e some embaixo dele */
const visit = keyframes`
  0% { transform: translateY(-44px) rotate(-18deg); opacity: 0; animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1); }
  8% { opacity: 1; }
  26% { transform: none; }
  31% { transform: scale(0.84); }
  36%, 88% { transform: none; opacity: 1; }
  100% { opacity: 0; }
`;

const open = keyframes`
  from { transform: scaleY(0); }
`;

export const ToothButton = styled.button`
  display: block;
  width: 100%;
  border: 0;
  background: none;
  cursor: pointer;

  svg {
    width: 100%;
    height: auto;
    overflow: visible;
  }

  /* A parede passa do botão, mas só o dente recebe o clique */
  .around, .lights {
    pointer-events: none;
  }

  /* A impressão e o alto contraste ficam só com o dente */
  @media print, (forced-colors: active) {
    .around {
      display: none;
    }
  }

  .tooth, .pink, .eyes {
    transform-box: fill-box;
    transform-origin: center;
  }

  /* Só aparece durante a animação */
  .pink {
    opacity: 0;
  }

  @media (prefers-reduced-motion: no-preference) {
    .tooth {
      animation: ${grow} 0.42s cubic-bezier(0.2, 0.9, 0.3, 1.25) backwards;
    }

    .pink {
      animation: ${visit} 2s linear backwards;
    }

    .eyes {
      animation: ${open} 0.32s cubic-bezier(0.2, 0.9, 0.3, 1.4) backwards;
    }
  }
`;
