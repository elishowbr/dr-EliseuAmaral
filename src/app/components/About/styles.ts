import { defaultTheme } from '@/app/styles/theme/default';
import styled from 'styled-components'

export const AboutMe = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;

  & #imgProfile {
    border-radius: 8px;
    object-fit: cover;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  }

  & #containerAbout {

    h2 {
    color: ${defaultTheme.blue_600};
    letter-spacing: 1px;

    &:focus {
      box-shadow: none;
    }
  }

  & h3 {
      color: ${defaultTheme.blue_600};
      margin-top: 8px;
      font-size: 1.2rem;
      
      &:focus {
      box-shadow: none;
    }

      &:first-of-type {
        margin-top: 0;
      }
    }

    & p {
      line-height: 1.6;
      margin-bottom: 2px;
      font-size: 0.85rem;
      text-align: justify;

      &:focus {
      box-shadow: none;
    }
    }
  }

  /* Smartphones médios e grandes */
  @media (min-width: 375px) or (max-width: 375px) {
    padding-block: 3rem;
    padding-inline: 2rem;
    flex-direction: column;
    gap: 2rem;

    & #containerAbout {
      text-align: center;
      width: 90vw;
    }

    & #imgProfile {
      width: 90vw;
    }
  }

  /* Tablets e smartphones no modo paisagem */
  @media (min-width: 768px) {

    & #imgProfile {
      width: 32rem;
      height: 100%;
    }
  }

  @media (min-width: 1024px) {
    flex-direction: row;
    padding-inline: 5vw;
    padding-bottom: 3rem;
    gap: 2rem;

    h2 {
      padding-top: 3rem;
    }

    #containerAbout {
      text-align: start;
    }

    #imgProfile {
      margin-bottom: 0;
      width: 24rem;
    }
  }

  @media (min-width: 1440px) {
    padding: 8rem 15vw;
  }

`;