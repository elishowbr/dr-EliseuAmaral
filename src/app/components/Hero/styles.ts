import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

export const Hero = styled.section`
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;
  user-select: none;
  background-position: center;
  background-size: cover;
  background-image: url("images/foto.jpg");
  background-color: rgba(0, 0, 0, 0.3);
  background-blend-mode: multiply;
  text-align: center;

  & h1 {
    color: ${defaultTheme.white};
    font-family: var(--font-lora);
    font-weight: 400;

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
      box-shadow: none;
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
    gap: 1rem;

    & h1 {
      width: 90vw;
      padding-top: 2rem;
      font-size: 2rem;
    }

    & h3 {
      width: 90vw;
      font-size: 1rem;
      margin-bottom: 1rem;
    }

    & .hero-buttons{
      flex-direction: column;
      gap: 1rem;
      width: 90vw;
      padding-bottom: 2rem;

      .hero-button{
        padding: 0.75rem 1rem;
      }
    }
}

/* Tablets e smartphones no modo paisagem */
@media (min-width: 768px) {

  height: 60vh;

  h1 {
    padding-top: 0;
    font-size: 3rem;
    width: 80vw;
  }

  h3 {
    font-size: 1.10rem;
    width: 70vw;
  }

    & .hero-buttons{
      flex-direction: row;
      width: 70vw;
      
      .hero-button{
        padding: 0.75rem 2rem;
        font-size: 1.1rem;
      }
    }
}

@media (min-width: 1024px) {
  height: 80vh;

  .hero-buttons {
    width: 40vw;
  }
}

@media (min-width: 1440px) {

  h1 {
    font-size: 4rem;
    width: 55vw;
  }

  h3 {
    font-size: 1.25rem;
    width: 40vw;
    margin-bottom: 2rem;
  }

  .hero-buttons{
    gap: 2rem;

    .hero-button{
      padding: 0.75rem 2.5rem;
      font-size: 1.15rem;
    }
  }
}
`;