import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

export const Head = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  user-select: none;
  position: sticky;
  top: 0;
  background-color: ${defaultTheme.white_200};
  box-shadow: 0px 3px 5px 0px rgba(0, 0, 0, 0.3);
  z-index: 1;

  & .logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    cursor: pointer;

    & a:first-of-type {
      box-shadow: none;
    }
    &:focus{
    box-shadow: none;
  }

    #logoIcon {
      width: 75px;
      height: 75px;
      transition: width 0.3s ease-in-out, height 0.3s ease-in-out;
    }

    & .logoInfo {

    & h1 {
      font-size: 2.5rem;
      transition: color 0.3s ease-in-out;
      color: ${defaultTheme.blue_600};

      &:hover {
        color: ${defaultTheme.lightblue};
      }
    }
    
    & p:first-of-type {
      line-height: 0;
      transition: color 0.3s ease-in-out;
    }

      & p:last-of-type {
        line-height: 0;
        transition: color 0.3s ease-in-out;

      &:hover {
        color: ${defaultTheme.lightblue};
      }
    }
  }
}

  & .headerInfo {
    display: flex;
    align-items: center;
    gap: 2rem;

    & nav {
      display: flex;
      gap: 1rem;

      &:focus {
        border-radius: 2px;
      }

      & a {
        font-size: 1.25rem;
        transition: color 0.3s ease-in-out, border 0.3s ease-in-out;
        padding: 0.3rem 0.5rem;
        border-radius: 8px;
        border: 1px solid ${defaultTheme.white_200};

        &:hover {
          color: ${defaultTheme.blue_600};
          border: 1px solid ${defaultTheme.blue_600};
        }
      }
    }
  }


/* Smartphones médios e grandes */
@media (min-width: 375px)  or (max-width: 375px) {

  & {
    padding-block: 0.5rem 1rem;
    padding-inline: 1rem;

    & img {
      display: none;
    }
  }

  & .logoInfo {

    h1 {
      line-height: 1.4;
    }

    & p:first-of-type {
      display: none;
    }

    & p:last-of-type {
      text-align: start;
    }
  }

  .headerInfo {
    & nav {
    display: none;
  }
  }
}

/* Tablets e smartphones no modo paisagem */
@media (min-width: 768px) {
  padding-block: 1rem;

  & .logoInfo {
    & p:first-of-type {
      display: block;
    }
  }

}

@media (min-width: 1024px) {

  & {
    padding: 0.5rem 5vw;

  .logo {
      margin: 0;

    & img {
      display: block;
    }

    & p:first-of-type {
      line-height: 1.1;
    }
  
    & p:last-of-type {
      line-height: 1.1;
      text-align: end;
    }
  }
  // Atualização para encolher o logo ao rolar a página
  .encolhe {
    #logoIcon {
      width: 50px;
      height: 50px;
    }

      & .logoInfo {
        & p:first-of-type {
          display: none;
        }

        & p:last-of-type {
          display: none;
        }
    }
  }
  }

    .headerInfo {
      margin: 0;

    & nav {
      display: flex;
      gap: 1rem;

        a {
          font-size: 1rem;
        }
      }

      #wppContact {
        font-size: 1.15rem;
        padding: 0.5rem 0.75rem;
      }
    }

  }

@media (min-width: 1440px) {
    padding-inline: 15vw;
}
`;
