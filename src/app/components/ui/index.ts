import { defaultTheme } from "@/app/styles/theme/default";
import { css, keyframes, styled } from "styled-components";

const { color, ease, font, media, radius, space } = defaultTheme;

/** Entrada curta, para o que aparece ao abrir a página, o menu ou uma resposta. */
export const enter = keyframes`
  from { opacity: 0; transform: translateY(18px); }
`;

const onDarkFocus = css`
  :focus-visible {
    outline-color: ${color.white};
  }
`;

/** Faixa de página inteira, com a margem lateral e o respiro padrão. */
export const Section = styled.section<{ $tone?: "white" | "ice" | "cobalt" | "ink" }>`
  padding: ${space.section} ${space.gutter};
  background-color: ${({ $tone = "white" }) => color[$tone]};

  ${({ $tone }) => ($tone === "cobalt" || $tone === "ink") && css`
    color: ${color.white};
    ${onDarkFocus}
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

/** Botão de ação. "light" é a versão para fundo cobalt, com um reflexo que atravessa ao passar o mouse. */
export const ButtonLink = styled.a<{ $variant?: "primary" | "light" }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3.625rem;
  padding: 0.5rem 1.75rem;
  border-radius: ${radius};
  background-color: ${color.cobalt};
  color: ${color.white};
  font-size: 1.1875rem;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  transition: background-color 0.2s, transform 0.15s;

  &:hover {
    background-color: ${color.ink};
  }

  &:active {
    transform: scale(0.98);
  }

  ${({ $variant }) => $variant === "light" && css`
    background-color: ${color.white};
    position: relative;
    isolation: isolate;
    overflow: hidden;
    color: ${color.ink};

    &:hover {
      background-color: ${color.white};
    }

    &::after {
      content: "";
      position: absolute;
      inset: 0 auto 0 0;
      z-index: -1;
      width: 34%;
      background-color: ${color.sky};
      transform: translateX(-130%) skewX(-18deg);
    }

    @media (hover: hover) and (prefers-reduced-motion: no-preference) {
      &:hover::after, &:focus-visible::after {
        transform: translateX(330%) skewX(-18deg);
        transition: transform 0.7s ${ease.soft};
      }
    }

    @media (prefers-reduced-motion: reduce) {
      &:hover {
        background-color: ${color.sky};
      }
    }
  `}
`;

/** Link dentro de texto. */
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
  max-width: 56ch;
  font-size: ${font.lead};
`;
