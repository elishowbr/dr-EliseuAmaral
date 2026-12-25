import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Section } from "../ui";

const { color, media, radius, space } = defaultTheme;

export const ContactSection = styled(Section)`
  display: grid;
  gap: ${space.lg};

  dl {
    display: grid;
    gap: ${space.md};
    margin-block: ${space.lg};
  }

  dt {
    font-weight: 700;
  }

  dd {
    max-width: 44ch;
  }

  .contactActions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${space.md};
  }

  iframe {
    width: 100%;
    height: 22rem;
    border: 0;
    border-radius: ${radius.large};
    background-color: ${color.linen};
  }

  ${media.tablet} {
    dl {
      grid-template-columns: 1fr 1fr;
    }
  }

  ${media.desktop} {
    grid-template-columns: 1fr 1fr;
    gap: ${space.xl};

    iframe {
      height: 100%;
      min-height: 28rem;
    }
  }
`;
