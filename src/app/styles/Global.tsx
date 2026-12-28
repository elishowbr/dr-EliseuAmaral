import { createGlobalStyle } from "styled-components";
import { defaultTheme } from "./theme/default";

const { color, font, space } = defaultTheme;

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    min-width: 0;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    /* Altura do cabeçalho fixo, para ele não cobrir os títulos */
    scroll-padding-top: ${space.header};
  }

  body {
    overflow-x: clip;
    background-color: ${color.white};
    color: ${color.ink};
    font-family: var(--font-archivo), system-ui, sans-serif;
    font-size: ${font.body};
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3 {
    font-stretch: 115%;
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.04;
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  h2 {
    font-size: ${font.title};
  }

  h3 {
    font-size: ${font.subtitle};
    letter-spacing: -0.015em;
    line-height: 1.15;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  ul, ol {
    list-style: none;
  }

  img, svg {
    display: block;
  }

  img {
    object-fit: cover;
  }

  :focus-visible {
    outline: 3px solid ${color.cobalt};
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
  }
`;
