import { defaultTheme } from '@/app/styles/theme/default';
import { styled } from 'styled-components';

export const CardContainer = styled.section`
    display: flex;
    justify-content: center;
    padding-block: 4rem 2rem;
    background-color: ${defaultTheme.white_200};

    #cards {
        display: grid;
        grid-template-columns: repeat(3, minmax(0px, 1fr));
        gap: 2rem;

    .card {
        padding: 2rem;
        border-radius: 8px;
        border: 2px solid rgba(0,0,0,0.1);
        background-color: ${defaultTheme.white};
        color: ${defaultTheme.blue_600};
        transition: all 0.3s ease-in-out;


        &:hover {
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transform: translateY(-5px);
            border: 2px solid ${defaultTheme.blue_600};
        }

        h3 {
            font-size: 1.15rem;
        }

        p {
            text-align: justify;
        }
    }
}

@media (min-width: 375px) or (max-width: 375px) {

    #cards {
        grid-template-columns: repeat(1, minmax(0px, 1fr));
        width: 90vw;
    }

}

  /* Tablets e smartphones no modo paisagem */
@media (min-width: 768px) {
    padding-inline: 5vw;

    #cards {
        grid-template-columns: repeat(2, minmax(0px, 1fr));
    }

}

@media (min-width: 1024px) {

    #cards {
        grid-template-columns: repeat(3, minmax(0px, 1fr));
    }
}

@media (min-width: 1440px) {
    padding-inline: 15vw;


}

`;