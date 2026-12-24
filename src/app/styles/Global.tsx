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

  a{
    text-decoration: none;
    color: #000000;
  }

  h1{
    font-size: 2.5rem;
  }

  h2{
    font-size: 2.25rem;
    font-weight: bold;
  }

  p{
    font-size: 1rem;
  }

  ul{
    list-style: none;
  }

  :focus{
    outline: 0;
    border-radius: 2px;
    box-shadow: 0 0 0 2px  ${defaultTheme.blue_600};
  }

  footer {
    background-color: #D2DDE3;
  }

`;