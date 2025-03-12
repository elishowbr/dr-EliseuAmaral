import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from 'styled-components';

export const SloganSection = styled.section`
    display: flex;
    max-height: 400px;
    padding: 3rem 14rem;
    justify-content: space-between;
    background: ${defaultTheme.blue_600};

    & h2, p, h4 {
        color: ${defaultTheme.white};
    }

    div {
        display: grid;
        grid-template-rows: 20% 80%;
        grid-row-gap: 2rem;
        max-height: 80%;
        width: 24rem;

        .container {
            height: 100%;
            grid-row-start: 2;
            display: flex;
            justify-content: space-between;
            flex-flow: column;

            & h4 {
                text-align: end;
                font-size: 1.1rem;
                font-style: italic;
                letter-spacing: 1px;
                font-weight: 300;
                text-shadow: 4px 4px 6px #000000;
            }
        }
    }

    & div:last-of-type {
        width: 38rem;
    }

    #wppContact {
            align-self: end;
            background-color: ${defaultTheme.white};
            color: ${defaultTheme.blue_600};

            &:hover {
                background: ${defaultTheme.blue_400};
                color: ${defaultTheme.white};
            }
        }

    @media (min-width: 375px) or (max-width: 375px) {

    }










`