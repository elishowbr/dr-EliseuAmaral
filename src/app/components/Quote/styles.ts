import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Section } from "../ui";

const { color } = defaultTheme;

export const QuoteSection = styled(Section)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2.25rem 3.5rem;

  svg {
    flex: none;
  }

  figure {
    flex: 1 1 300px;
  }

  blockquote {
    font-size: clamp(1.8125rem, 3.7vw, 2.875rem);
    font-stretch: 115%;
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1.1;
    text-wrap: balance;
  }

  /* O fundo de cor sólida, recortado pelas letras, é o que avança com a rolagem */
  blockquote span {
    background: linear-gradient(${color.ink}, ${color.ink}) 0 0 / 100% 100% no-repeat ${color.outline};
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (forced-colors: active) {
    blockquote span {
      background: none;
      -webkit-text-fill-color: currentColor;
    }
  }

  figcaption {
    max-width: 52ch;
    margin-top: 1.125rem;
    color: ${color.text};
    font-size: 1.1875rem;
  }
`;
