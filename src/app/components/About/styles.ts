import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Section } from "../ui";

const { color, media, radius, space } = defaultTheme;

export const AboutMe = styled(Section)`
  display: grid;
  gap: ${space.lg};

  .aboutPhoto img {
    width: 100%;
    height: 15rem;
    border-radius: ${radius.large};
  }

  h2 {
    margin-bottom: ${space.sm};
  }

  .aboutText > p {
    max-width: 54ch;
    margin-bottom: ${space.sm};
  }

  details {
    margin-top: ${space.md};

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
    align-items: center;

    .aboutPhoto img {
      height: 30rem;
    }
  }
`;
