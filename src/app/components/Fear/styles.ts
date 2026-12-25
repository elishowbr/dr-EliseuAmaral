import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Section } from "../ui";

const { media, space } = defaultTheme;

export const FearSection = styled(Section)`
  display: grid;
  gap: ${space.md};

  h2 {
    max-width: 16ch;
  }

  a {
    margin-top: ${space.md};
  }

  ${media.desktop} {
    grid-template-columns: 1fr 1fr;
    gap: ${space.xl};
    align-items: center;
  }
`;
