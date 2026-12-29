import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

const { color, font, media, space } = defaultTheme;

export const Footer = styled.footer`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.75rem 3.5rem;
  /* Espaço para o botão fixo de WhatsApp */
  padding: 3rem ${space.gutter} 6rem;
  background-color: ${color.ink};
  color: ${color.white};
  font-size: ${font.small};

  p {
    color: ${color.onDark};
    line-height: 1.6;
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;

    &:focus-visible {
      outline-color: ${color.white};
    }
  }

  ${media.desktop} {
    padding-bottom: 3rem;
  }
`;
