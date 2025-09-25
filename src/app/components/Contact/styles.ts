import { defaultTheme } from '@/app/styles/theme/default';
import { styled } from 'styled-components'

export const ContactSection = styled.section` 

  & h2 {
    color: ${defaultTheme.blue_600};
  }

  & #contact-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
    background-color: ${defaultTheme.blue_400};
    box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);

    & ul {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 0.75rem;

      & li {
        display: flex;
        gap: 0.75rem;

        & a {
          color: white;

          &:hover {
            text-decoration: underline;
            color: white;
          }
        }
      }
    }

    & .contact-map {
      border-radius: 8px;
      height: 25rem;
    }
  }

/* Smartphones médios e grandes */
@media (min-width: 375px) or (max-width: 375px) {
  padding-block: 4rem;

  #contact-container{
    display: flex;
    flex-direction: column;
    gap: 2rem;
    border-radius: 0;
  }

  ul {
      width: 90vw;
  }

  .contact-map{
      width: 90vw;
  }
}

/* Tablets e smartphones no modo paisagem */
@media (min-width: 768px) {
  padding-inline: 5vw;
  padding-bottom: 6rem;

  #contact-container { 
    border-radius: 8px;
  }

  ul {
    width: 40%;
  }

  .contact-map{
      width: 50%;
  }
}

@media (min-width: 1024px) {

  h2 {
  text-align: start;
  padding-top: 3rem;
  margin-bottom: 0;
  padding-bottom: 0;
  }

  #contact-container {
    flex-direction: row;
    border-radius: 8px;
    padding-inline: 1rem;
  }

}

  @media (min-width: 1440px) {
      padding-inline: 15vw;
      padding-bottom: 6rem;
      
      & h2 {
          padding-top: 2rem;
      }
  }
`;  