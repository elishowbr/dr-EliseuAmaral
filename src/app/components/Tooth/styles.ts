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
  /* No celular, arrastar de lado acende a parede e arrastar para cima rola a página */
  touch-action: pan-y;

  svg {
    width: 100%;
    height: auto;
    overflow: visible;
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
