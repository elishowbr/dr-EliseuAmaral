import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Split } from "../ui";

const { color, font, grout, media, space } = defaultTheme;

export const SpecialtiesSection = styled(Split)`
  ul {
    display: grid;
    gap: ${grout};
  }

  li {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${space.xs};
    padding: ${space.md};
    background-color: ${color.white};

    &:nth-child(1) {
      background-color: ${color.cobalt};
      color: ${color.white};

      a:focus-visible {
        outline-color: ${color.white};
      }
    }

    &:nth-child(4) {
      background-color: ${color.sky};
    }
  }

  .technical {
    margin-top: -0.4rem;
    font-size: ${font.small};
    font-weight: 500;
  }

  a {
    margin-top: auto;
    padding-top: ${space.xs};
  }

  ${media.tablet} {
    ul {
      grid-template-columns: 1fr 1fr;
    }

    li {
      min-height: 14rem;
    }
  }
`;
