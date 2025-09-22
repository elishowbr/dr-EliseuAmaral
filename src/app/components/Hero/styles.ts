import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

export const Hero = styled.section`
  display: flex;
  flex-flow: column;
  align-items: center;
  user-select: none;
  background-position: center;
  background-size: cover;
  background-image: url("images/foto.jpg");
  background-color: rgba(0, 0, 0, 0.3);
  background-blend-mode: multiply;
  text-align: center;

  & h1 {
    color: ${defaultTheme.white};
    font-weight: 700;

    &:focus {
      box-shadow: none;
    }
  }

  & h3 {
    color: ${defaultTheme.white_200};
    font-weight: 400;
    line-height: 1.5;
    background: linear-gradient(0deg,${defaultTheme.drkblue} 0%, ${defaultTheme.blue}  100%);
    border-radius: 6px;
    padding: 0.5rem 1rem;
  }

  & .hero-buttons {
    display: flex;
    justify-content: space-around;

    & .hero-button {
    color: ${defaultTheme.white};
    font-weight: 400;
    font-size: 1.15rem;
    border-radius: 6px;
    transition: background-color 0.3s, border 0.3s, color 0.3s;
    line-height: 1.20;

    &:focus {
      border: 1px solid ${defaultTheme.blue_500};
    }

    &:first-of-type {
      border: 2px solid ${defaultTheme.white_200};
      &:hover {
        border: 2px solid ${defaultTheme.softblue};
        color: ${defaultTheme.lightblue};
        background-color: ${defaultTheme.fundo};
      }
    }

    &:last-of-type {
      background-color: ${defaultTheme.blue_400};
      &:hover {
        background-color: ${defaultTheme.lightblue};
      }
    }
}
}

/* Smartphones médios e grandes */
@media (min-width: 375px) or (max-width: 375px) {
  & {
    gap: 1rem;

    & h1 {
      width: 85%;
      padding-top: 2rem;
      font-size: 2rem;
    }

    & h3 {
      width: 85%;
      font-size: 1rem;
      margin-bottom: 1rem;
    }

    & .hero-buttons{
      flex-direction: column;
      gap: 1rem;
      width: 90%;
      padding-bottom: 2rem;

      .hero-button{
        padding: 0.75rem 1rem;
      }
    }
  }
}

/* Tablets e smartphones no modo paisagem */
@media (min-width: 768px) {

  & {
    height: 60vh;
    padding-top: 6rem;
  }

  & h1 {
    font-size: 2.5rem;
  }

  & h3 {
    font-size: 1.15rem;
  }

    & .hero-buttons{
      flex-direction: row;
      
      .hero-button{
        padding: 0.75rem 2rem;
        font-size: 1.1rem;
      }
    }
}

@media (min-width: 1024px) {

  & {
    height: 80vh;
  }
}

@media (min-width: 1440px) {

  & h1 {
    font-size: 3.25rem;
    width: 650px;
  }

  & h3 {
    font-size: 1.25rem;
    width: 650px;
    margin-bottom: 2rem;
  }

  & .hero-buttons{
    width: 650px;
    gap: 2rem;

    .hero-button{
      padding: 0.75rem 2.5rem;
      font-size: 1.15rem;
    }
  }
}
`;