import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Section } from "../ui";

const { color, media, space } = defaultTheme;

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

  .aboutText .signature {
    color: ${color.cobalt};
    font-size: 1.375rem;
    font-stretch: 115%;
    font-weight: 700;
    letter-spacing: -0.015em;
    line-height: 1.2;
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

  .milestones {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
    gap: ${space.xs} ${space.lg};

    li {
      padding-block: 1.25rem;
      border-top: 2px solid ${color.sky};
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
`;
