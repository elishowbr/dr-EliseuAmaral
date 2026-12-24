import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

export const Main = styled.main`

  & h2 {
    font-size: 2.5rem;
    font-weight: bold;
    color: ${defaultTheme.blue_600};
    margin-bottom: 2rem;
    letter-spacing: 1px;
  }

  & .servicos {
    display: flex;
    justify-content: space-between;
  }

  & .card {
    background-color: ${defaultTheme.white};
    max-width: 38rem;
    height: 95%;
    align-self: center;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
    border-radius: 10px;

    & #imgCard {
      border-top-left-radius: 10px;
      border-top-right-radius: 10px;
      width: 100%;
    }

    & #textCard {
      padding-inline: 1rem;
      padding-block: 0.2rem 1rem;

      & #titleCard {
        font-size: 1.75rem;
        font-weight: bold;
        color: ${defaultTheme.blue_600};
        margin-bottom: 0.5rem;
      }

      & p {
        line-height: 1.4;
        text-align: justify;
      }
    }
  }

  & .specialtys {
    display: flex;
    flex-flow: column;
    justify-content: space-between;
    user-select: none;
    width: fit-content;

    & .specialtyitem {
      display: flex;
      align-items: center;
      width: 24rem;
      gap: 12px;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      background-color: ${defaultTheme.white};
      border: 1px solid ${defaultTheme.blue_600};
      color: ${defaultTheme.black};
      font-family: inherit;
      font-size: 1.17rem;
      font-weight: 500;
      text-align: start;
      transition: background-color 0.2s, color 0.2s, outline 0.05s ease-in-out;

      &:focus-visible {
        box-shadow: 0 0 0 4px ${defaultTheme.softblue};
      }

      &[aria-pressed="true"] {
        background-color: ${defaultTheme.blue_600};
        color: ${defaultTheme.white};

        & img {
          background-color: ${defaultTheme.white};
          border-radius: 6px;
        }
      }

      &:hover {
        outline: 2px solid ${defaultTheme.blue_600};
        cursor: pointer;
      }
    }
  }

  /* Smartphones médios e grandes */
  @media (min-width: 375px) or (max-width: 375px) {
    padding: 2rem 0;

    h2 {
      text-align: center;
      font-size: 2rem;
    }

    .servicos {
      flex-direction: column;
      gap: 1.5rem;
    }

    .specialtys {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      align-self: center;
      gap: 0.75rem;
      width: 90vw;
      max-width: 400px;

      img {
        width: 32px;
        height: auto;
      }


      .specialtyitem {
        width: 100%;
        height: 100%;
        gap: 8px;
        padding: 0.75rem 0.6rem;
        font-size: 0.9rem;
      }
    }

    .card {
      width: 90vw;
      max-width: 400px;
      margin-bottom: 1rem;
      height: 32rem;

      #imgCard{
        height: 40%;
      }

      h3, p {
        line-height: 1.2;
      }
    }
  }

  /* Tablets e smartphones no modo paisagem */
  @media (min-width: 768px) {

    .specialtys {
      max-width: 32rem;
      grid-template-columns: repeat(3, 1fr);
    }

    .card {
      max-width: 32rem;
      margin-bottom: 1rem;

      #imgCard {
        height: 60%;
      }
    }
  }

  @media (min-width: 1024px) {
    padding: 4rem 5vw;

    h2 {
      text-align: start;
      font-size: 2.25rem;
      padding-top: 3rem;
    }

    .servicos {
      flex-direction: row;
      gap: 2rem;
    }

    .specialtys {
      display: flex;
      width: fit-content;
      max-width: none;
      align-self: stretch;

      img {
        width: 3rem;
      }

      .specialtyitem {
        width: 24rem;
        height: auto;
        gap: 12px;
        padding: 0.75rem 0.5rem;
        font-size: 1.17rem;
      }
    }

    .card {
      max-width: 38rem;
      margin-bottom: 0;
      height: 33rem;

      h3, p{
        line-height: 1.2;
      }

    }
  }

  @media (min-width: 1440px) {

    padding-inline: 15vw;

    .card {
      width: 38rem;
      max-width: 38rem;

      h3, p{
        line-height: 1.6;
      }
    }
  }
`;
