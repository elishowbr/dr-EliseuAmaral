import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Section, enter } from "../ui";

const { color, ease, font, media, space } = defaultTheme;

export const AboutMe = styled(Section)`
  display: grid;
  gap: 3rem ${space.xl};

  h2 {
    margin-bottom: 1.75rem;
  }

  p {
    color: ${color.text};
  }

  .aboutText > p {
    margin-bottom: 1.375rem;
  }

  .signature {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${space.sm};
    margin-block: 1.75rem ${space.sm};

    svg {
      width: auto;
      height: 48px;
    }

    /* Se não couber ao lado do casal, o texto desce inteiro */
    p {
      flex: 1 1 12.5rem;
      font-size: ${font.small};
      line-height: 1.4;
    }

    strong {
      display: block;
      margin-bottom: 0.125rem;
      color: ${color.cobalt};
      font-size: 1.375rem;
      font-stretch: 115%;
      letter-spacing: -0.015em;
      line-height: 1.2;
    }
  }

  details {
    h3 {
      margin-block: ${space.md} ${space.xs};
    }

    p {
      max-width: 65ch;
      margin-bottom: 0.75rem;
    }
  }

  summary {
    width: fit-content;
    padding-block: ${space.xs};
    color: ${color.cobalt};
    font-weight: 700;
    cursor: pointer;

    &:hover {
      text-decoration: underline;
      text-underline-offset: 4px;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    details[open] > :not(summary) {
      animation: ${enter} 0.4s ${ease.soft};
    }
  }

  .milestones {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
    gap: ${space.xs} ${space.lg};

    li {
      position: relative;
      padding-block: 2.125rem 1.25rem;

      /* Linha e pastilha de cada ano */
      &::before, &::after {
        content: "";
        position: absolute;
        left: 0;
      }

      &::before {
        top: 7px;
        right: 0;
        height: 2px;
        background-color: ${color.sky};
        transform-origin: left;
      }

      &::after {
        top: 0;
        width: 16px;
        height: 16px;
        border-radius: 2px;
        background-color: ${color.cobalt};
      }

      &:last-child::after {
        background-color: ${color.gum};
      }
    }

    h3 {
      margin-bottom: 0.625rem;
      color: ${color.cobalt};
    }
  }

  ${media.tablet} {
    grid-template-columns: 1fr 1fr;
    align-items: start;

    .milestones {
      grid-column: 1 / -1;
    }
  }

  ${media.desktop} {
    .signature svg {
      height: 64px;
    }
  }
`;
