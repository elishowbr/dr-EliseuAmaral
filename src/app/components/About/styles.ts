import { defaultTheme } from '@/app/styles/theme/default';
import styled from 'styled-components'

export const AboutMe = styled.section`
  display: flex;
  padding-inline: 6rem;
  padding-block: 6rem;
  gap: 3rem;

  align-items: center;
  justify-content: space-between;

  & #imgProfile {
    height: 100%;
    width: 100%;
    border-radius: 8px;
    object-fit: cover;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  }

  & #containerAbout {
    max-width: 40rem;

    & h2 {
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


  /* Revisado! */
  /* Smartphones médios e grandes */
  @media (min-width: 375px) or (max-width: 375px) {
    padding-inline: 2rem;
    flex-direction: column;
    gap: 0;

    & #imgProfile {
      margin-bottom: 4rem;
    }

    & #containerAbout {
      text-align: center;
    }
  }

  /* Tablets e smartphones no modo paisagem */
  @media (min-width: 768px) {
    padding-inline: 2rem;

    & #imgProfile {
      width: 32rem;
    }
  }

  @media (min-width: 1024px) {
    flex-direction: row;
    padding: 6rem;

    #containerAbout {
      max-width: 38rem;
      text-align: start;
      margin-left: 2rem;
    }

    #imgProfile {
      margin-bottom: 0;
      width: 24rem;
    }
  }

  @media (min-width: 1440px) {
    padding: 6.5rem 14rem 3rem 14rem;
  }

`;