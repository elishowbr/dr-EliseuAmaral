import { defaultTheme } from "@/app/styles/theme/default";
import { keyframes, styled } from "styled-components";
import { Section, enter } from "../ui";

const { color, ease, font, media, space } = defaultTheme;

const climb = keyframes`
  from { transform: translateY(112%); }
`;

export const Hero = styled(Section)`
  display: grid;
  /* A parede do dente cobre a faixa inteira e é cortada aqui */
  overflow: hidden;
  /* No celular, arrastar de lado acende a parede. Rolar e ampliar continuam funcionando */
  touch-action: pan-y pinch-zoom;
  gap: 3rem;
  padding-block: calc(${space.header} + ${space.lg}) clamp(3rem, 6.4vw, 5rem);

  .heroText {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.875rem;
  }

  h1 {
    font-size: ${font.display};
    letter-spacing: -0.035em;
    line-height: 1;
  }

  /* Cada linha do título sobe de dentro da própria faixa. A folga embaixo é para o "g" não ser cortado. */
  .line {
    display: block;
    overflow: hidden;
    margin-bottom: -0.14em;
    padding-bottom: 0.14em;

    > span {
      display: block;
    }
  }

  p {
    max-width: 36ch;
    color: ${color.onDark};
  }

  .heroActions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem ${space.md};
  }

  .phone {
    display: inline-flex;
    align-items: center;
    min-height: 3rem;
    font-size: 1.1875rem;
    font-weight: 600;
  }

  @media (prefers-reduced-motion: no-preference) {
    .line > span {
      animation: ${climb} 0.85s ${ease.soft} backwards;
    }

    .line + .line > span {
      animation-delay: 0.09s;
    }

    p, .heroActions {
      animation: ${enter} 0.7s ${ease.soft} 0.28s backwards;
    }

    .heroActions {
      animation-delay: 0.38s;
    }
  }

  ${media.tablet} {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: ${space.xl};
  }
`;
