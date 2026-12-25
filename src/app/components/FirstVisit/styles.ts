import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Section } from "../ui";

const { color, media, space } = defaultTheme;

export const FirstVisitSection = styled(Section)`
  h2 {
    max-width: 18ch;
    margin-bottom: ${space.lg};
  }

  ol {
    display: grid;
    gap: ${space.lg};
    counter-reset: step;
  }

  li {
    counter-increment: step;

    &::before {
      content: counter(step);
      display: grid;
      place-items: center;
      width: 3rem;
      height: 3rem;
      margin-bottom: ${space.sm};
      background-color: ${color.cobalt};
      color: ${color.white};
      font-size: 1.5rem;
      font-weight: 800;
    }
  }

  h3 {
    margin-bottom: ${space.xs};
  }

  p {
    max-width: 40ch;
  }

  ${media.desktop} {
    ol {
      grid-template-columns: repeat(3, 1fr);
      gap: ${space.xl};
    }
  }
`;
