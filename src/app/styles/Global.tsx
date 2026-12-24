import { createGlobalStyle } from 'styled-components'
import { defaultTheme } from './theme/default';

export const GlobalStyle = createGlobalStyle`

  *{
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    -webkit-font-smoothing: antialiased;
    scroll-behavior: smooth;
  }

  html,body{
    background-color: ${defaultTheme.white_200};
    font-family: var(--font-poppins);
  }


  /* Evita que o cabeçalho fixo cubra o título ao usar os links do menu */
  @media (max-width: 1023px) {
    html{
      scroll-padding-top: 5rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *{
      scroll-behavior: auto;
    }
  }

  a{
    text-decoration: none;
    color: #000000;
  }

  h1{
    font-size: 2.5rem;
  }

  h2{
    color: ${defaultTheme.blue_600};
    font-family: var(--font-lora);
    font-size: clamp(1.85rem, 4vw, 2.5rem);
    font-weight: 400;
    line-height: 1.2;
    text-wrap: balance;
  }

  p{
    font-size: 1rem;
  }

  ul{
    list-style: none;
  }

  :focus-visible{
    outline: 3px solid ${defaultTheme.lightblue};
    outline-offset: 2px;
  }

  footer {
    background-color: #D2DDE3;
  }

`;