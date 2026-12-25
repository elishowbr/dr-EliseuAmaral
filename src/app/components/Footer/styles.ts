import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

const { color, font, media, space } = defaultTheme;

export const Footer = styled.footer`
  display: grid;
  gap: ${space.md};
  /* Espaço para o botão fixo de WhatsApp */
  padding: ${space.lg} ${space.gutter} 6rem;
  background-color: ${color.ink};
  color: ${color.onDark};
  font-size: ${font.small};

  .quote {
    max-width: 24ch;
    color: ${color.white};
    font-family: var(--font-gabarito), system-ui, sans-serif;
    font-size: ${font.subtitle};
    font-weight: 700;
    line-height: 1.3;
  }

  ${media.desktop} {
    grid-template-columns: 1fr auto;
    align-items: end;
    padding-bottom: ${space.lg};
  }
`;
