import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Section } from "../ui";

const { color, media, space } = defaultTheme;

export const AboutMe = styled(Section)`
  display: grid;
  gap: ${space.lg};

  .aboutPhoto img {
    width: 100%;
    height: 15rem;
  }

  h2 {
    margin-bottom: ${space.sm};
  }

  dl {
    display: grid;
    gap: ${space.sm};
    margin-block: ${space.lg};

    div {
      display: grid;
      grid-template-columns: 5rem 1fr;
      gap: ${space.sm};
      align-items: baseline;
    }

    dt {
      color: ${color.cobalt};
      font-size: 1.6rem;
      font-weight: 800;
      letter-spacing: -0.02em;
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
    color: ${color.cobalt};
    font-weight: 700;
    cursor: pointer;

    &:hover {
      text-decoration: underline;
      text-underline-offset: 4px;
    }
  }

  ${media.tablet} {
    .aboutPhoto img {
      height: 22rem;
    }
  }

  ${media.desktop} {
    grid-template-columns: 1fr 1fr;
    gap: ${space.xl};
    align-items: start;

    .aboutPhoto img {
      height: 30rem;
    }
  }
`;
