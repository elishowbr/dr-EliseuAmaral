import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Section } from "../ui";

const { color, font, media, space } = defaultTheme;

export const Hero = styled(Section)`
  display: grid;
  gap: 3rem;
  padding-block: ${space.lg} clamp(3rem, 6.4vw, 5rem);

  .heroText {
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

  ${media.tablet} {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: ${space.xl};
  }
`;
