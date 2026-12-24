import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

export const FirstVisitSection = styled.section`
  padding: 3.5rem 5vw 2rem;

  h2 {
    margin-bottom: 2rem;
  }

  ol {
    display: grid;
    gap: 2rem;
    list-style: none;
    counter-reset: step;
  }

  li {
    position: relative;
    padding-left: 3.75rem;
    counter-increment: step;

    &::before {
      content: counter(step);
      position: absolute;
      left: 0;
      top: -0.35rem;
      color: ${defaultTheme.blue_400};
      font-family: var(--font-lora);
      font-size: 3rem;
      line-height: 1;
    }
  }

  h3 {
    margin-bottom: 0.4rem;
    color: ${defaultTheme.blue_600};
    font-size: 1.15rem;
    font-weight: 600;
  }

  p {
    max-width: 42ch;
    line-height: 1.6;
  }

  @media (min-width: 1024px) {
    padding-block: 5rem 2rem;

    ol {
      grid-template-columns: repeat(3, 1fr);
      gap: 3rem;
    }
  }

  @media (min-width: 1440px) {
    padding-inline: 15vw;
  }
`;
