import { defaultTheme } from "@/app/styles/theme/default";
import { css, styled } from "styled-components";

const { color, font, media, radius, space } = defaultTheme;

/** Faixa de página inteira, com a margem lateral e o respiro padrão. */
export const Section = styled.section<{ $tone?: "white" | "paper" | "honey" }>`
  padding: ${space.section} ${space.gutter};
  background-color: ${color.white};

  ${({ $tone }) => $tone === "paper" && css`
    background-color: ${color.paper};
  `}

  ${({ $tone }) => $tone === "honey" && css`
    background-color: ${color.honey};
  `}
`;

/** Título à esquerda e conteúdo à direita no computador; empilhado no celular. */
export const Split = styled(Section)`
  display: grid;
  gap: ${space.lg};

  ${media.desktop} {
    grid-template-columns: 1fr 2fr;
    gap: ${space.xl};
  }
`;

/** Botão de ação. */
export const ButtonLink = styled.a`
  display: inline-block;
  padding: 0.85rem 1.4rem;
  border-radius: ${radius.small};
  background-color: ${color.cobalt};
  color: ${color.white};
  font-weight: 700;
  line-height: 1.4;
  text-align: center;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${color.ink};
  }
`;

/** Link dentro de texto ou de pastilha. */
export const TextLink = styled.a`
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;

  &:hover {
    text-decoration-thickness: 3px;
  }
`;

export const Lead = styled.p`
  max-width: 44ch;
  font-size: ${font.lead};
`;
