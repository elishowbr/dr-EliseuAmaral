import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

export const Main = styled.main`
  padding: 3.5rem 5vw 2rem;

  h2 {
    margin-bottom: 2rem;
  }

  .servicos {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .specialtys {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }

  .specialtyitem {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    height: 100%;
    padding: 0.75rem 0.6rem;
    border: 1px solid ${defaultTheme.blue_600};
    border-radius: 8px;
    background-color: ${defaultTheme.white};
    color: ${defaultTheme.black};
    font-family: inherit;
    font-size: 0.9rem;
    font-weight: 500;
    text-align: start;
    cursor: pointer;
    transition: background-color 0.2s, color 0.2s;

    img {
      width: 32px;
      height: auto;
    }

    &:hover {
      background-color: ${defaultTheme.fundo};
    }

    &[aria-pressed="true"] {
      background-color: ${defaultTheme.blue_600};
      color: ${defaultTheme.white};

      img {
        background-color: ${defaultTheme.white};
        border-radius: 6px;
      }
    }
  }

  .card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 8px;
    background-color: ${defaultTheme.white};

    #imgCard {
      width: 100%;
      height: auto;
      aspect-ratio: 2 / 1;
      object-fit: cover;
    }

    #textCard {
      display: flex;
      flex: 1;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 1.25rem;
    }

    #titleCard {
      color: ${defaultTheme.blue_600};
      font-size: 1.5rem;
      font-weight: 600;
    }

    p {
      max-width: 65ch;
      line-height: 1.6;
    }

    a {
      margin-top: auto;
      padding: 0.75rem 1.25rem;
      border-radius: 8px;
      background-color: ${defaultTheme.blue_400};
      color: ${defaultTheme.white};
      font-weight: 500;
      transition: background-color 0.2s;

      &:hover {
        background-color: ${defaultTheme.blue_600};
      }
    }
  }

  @media (min-width: 768px) {
    .specialtys {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (min-width: 1024px) {
    padding-top: 5rem;

    .servicos {
      flex-direction: row;
      gap: 3rem;
    }

    .specialtys {
      flex: 0 0 20rem;
      grid-template-columns: 1fr;
    }

    .specialtyitem {
      gap: 12px;
      padding: 0.6rem 0.75rem;
      font-size: 1.1rem;

      img {
        width: 3rem;
      }
    }

    .card {
      flex: 1;
      min-height: 38rem;
    }
  }

  @media (min-width: 1440px) {
    padding-inline: 15vw;
  }
`;
