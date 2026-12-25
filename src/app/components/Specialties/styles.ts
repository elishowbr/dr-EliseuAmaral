import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Split } from "../ui";

const { color, font, media, space } = defaultTheme;

export const SpecialtiesSection = styled(Split)`
  ul {
    display: grid;
    gap: ${space.lg};
  }

  h3 {
    margin-bottom: ${space.xs};
  }

  .technical {
    margin-block: -0.4rem ${space.xs};
    color: ${color.cobalt};
    font-size: ${font.small};
  }

  a {
    display: inline-block;
    margin-top: ${space.xs};
    color: ${color.cobalt};
  }

  ${media.tablet} {
    ul {
      grid-template-columns: 1fr 1fr;
      column-gap: ${space.xl};
    }
  }
`;
