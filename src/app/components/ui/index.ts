import { defaultTheme } from "@/app/styles/theme/default";
import { css, styled } from "styled-components";

const { color, font, media, radius, space } = defaultTheme;

/** Faixa de página inteira, com a margem lateral e o respiro padrão. */
export const Section = styled.section<{ $tone?: "white" | "mist" | "cobalt" }>`
  padding: ${space.section} ${space.gutter};
  background-color: ${color.white};

  ${({ $tone }) => $tone === "mist" && css`
    background-color: ${color.mist};
  `}

  ${({ $tone }) => $tone === "cobalt" && css`
    background-color: ${color.cobalt};
    color: ${color.white};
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

/** Botão de ação. "light" é a versão para fundo cobalt. */
export const ButtonLink = styled.a<{ $variant?: "primary" | "light" }>`
  display: inline-block;
  padding: 0.85rem 1.4rem;
  border-radius: ${radius};
  background-color: ${color.cobalt};
  color: ${color.white};
  font-weight: 700;
  line-height: 1.4;
  text-align: center;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${color.ink};
  }

  ${({ $variant }) => $variant === "light" && css`
    background-color: ${color.white};
    color: ${color.cobalt};

    &:hover {
      background-color: ${color.ice};
    }

    &:focus-visible {
      outline-color: ${color.white};
    }
  `}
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
