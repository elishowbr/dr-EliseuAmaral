import { defaultTheme } from "@/app/styles/theme/default";
import { keyframes, styled } from "styled-components";
import { Section } from "../ui";

const { color, font, media, space } = defaultTheme;

// As animações dividem o mesmo ciclo de 8s: o dente some, o parafuso desce e brilha,
// a coroa encaixa e, no fim, um reflexo passa pelo dente inteiro.
const fade = keyframes`
  0%, 6% { opacity: 1; }
  36%, 94% { opacity: 0; }
  100% { opacity: 1; }
`;

const lower = keyframes`
  0%, 36% { transform: translateY(-145px); opacity: 1; }
  52%, 94% { transform: none; opacity: 1; }
  100% { transform: none; opacity: 0; }
`;

const shine = keyframes`
  0%, 53% { transform: translateX(-22px); opacity: 0.9; }
  63% { transform: translateX(42px); opacity: 0.9; }
  64%, 100% { transform: translateX(42px); opacity: 0; }
`;

const fit = keyframes`
  0%, 60% { transform: translateY(-78px); opacity: 1; }
  70%, 94% { transform: none; opacity: 1; }
  100% { transform: none; opacity: 0; }
`;

const gleam = keyframes`
  0%, 71% { transform: translateX(-52px); opacity: 1; }
  87% { transform: translateX(58px); opacity: 1; }
  88%, 100% { transform: translateX(58px); opacity: 0; }
`;

export const ImplantSection = styled(Section)<{ $paused: boolean }>`
  ol {
    display: grid;
    gap: ${space.lg};
    margin-block: clamp(1.5rem, 3.4vw, 2.75rem);
  }

  ${media.tablet} {
    ol {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  svg {
    width: 100%;
    height: auto;
    overflow: hidden;
  }

  h3 {
    margin-block: 1.625rem 0.75rem;
  }

  p {
    color: ${color.onDark};
  }

  /* Sem animação, fica a cena final: espaço vazio, implante e coroa no lugar */
  .lost, .shine, .gleam {
    opacity: 0;
  }

  button {
    min-height: 44px;
    border: 0;
    background: none;
    color: ${color.onDark};
    font: inherit;
    font-size: ${font.small};
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
  }

  @media (prefers-reduced-motion: no-preference) {
    .lost, .screw, .shine, .crown, .gleam {
      animation: ${fade} 8s ease-in-out infinite;
      animation-play-state: ${({ $paused }) => ($paused ? "paused" : "running")};
    }

    .screw {
      animation-name: ${lower};
    }

    .shine {
      animation-name: ${shine};
      animation-timing-function: ease-out;
    }

    .gleam {
      animation-name: ${gleam};
      animation-timing-function: linear;
    }

    .crown {
      animation-name: ${fit};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    button {
      display: none;
    }
  }
`;
