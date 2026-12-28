import { keyframes, styled } from "styled-components";

const grow = keyframes`
  from { transform: scale(0); }
`;

const drop = keyframes`
  0% { transform: translateY(-44px) rotate(-18deg); opacity: 0; }
  18% { opacity: 1; }
  62% { transform: none; }
  78% { transform: translateY(-3px); }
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

  .tooth, .missing {
    transform-box: fill-box;
    transform-origin: center;
  }

  @media (prefers-reduced-motion: no-preference) {
    .tooth {
      animation: ${grow} 0.42s cubic-bezier(0.2, 0.9, 0.3, 1.25) backwards;
    }

    .missing {
      animation: ${drop} 0.85s cubic-bezier(0.4, 0, 0.6, 1) 1.35s backwards;
    }
  }
`;
