import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from 'styled-components';

export const SloganSection = styled.section`
    display: flex;
    justify-content: space-between;
    max-height: 400px;
    padding: 3rem 14rem;
    background: ${defaultTheme.blue_600};

    & h2, p, h4 {
        color: ${defaultTheme.white};
    }

    div {
        max-height: 70%;
        gap: 8px;
        max-width: 24rem;
    }


    div:last-of-type {
        display: flex;
        flex-flow: column;
        max-width: 30rem;
        justify-content: end;
        max-height: 70%;
    }

    #wppContact {
            width: fit-content;
            align-self: end;
        }

    @media (min-width: 375px) or (max-width: 375px) {

    }










`